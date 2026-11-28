import { z } from "zod";
import { BaseModelSchema } from "../base.schema";
import { BusinessAddressSchema } from "../business-address.schema";
import {
    BusinessIntegrationChannelMappingBaseSchema,
    BusinessIntegrationProvider,
    WeeklyScheduleSchema,
} from "../type-definitions/business-definitions";
import { withoutUpdateDefaults } from "../utils/update-schema.utils";

/**
 * @fileoverview Business Location schema definitions.
 * @module business-mgt/business-location
 *
 * A Business Location is a physical or operational site belonging to an
 * organization. It carries contact details, operating hours, geographic
 * coordinates, active state, and optional per-location settings that replace
 * the organization's settings for that site.
 */

// ============================================================================
// CHANNEL MAPPING SCHEMA
// ============================================================================

/**
 * Per-integration external location ID mapping.
 * @typedef {Object} BusinessLocationChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID for this mapping
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider for this mapping
 * @property {string} externalLocationId - External location ID for this specific channel
 */
export const BusinessLocationChannelMappingSchema = BusinessIntegrationChannelMappingBaseSchema.safeExtend({
    externalLocationId: z.string().describe("External location ID for this specific channel"),
}).describe("Per-channel external location ID mapping");

// ============================================================================
// LOCATION SETTINGS BUILDING BLOCKS
// ============================================================================

/**
 * Rolling-window limit on new customer activities (appointments, orders).
 */
const LocationCustomerActivityCreationLimitSchema = z.object({
    maxCount: z.number().int().positive().describe("Maximum new activities admitted during the rolling window; retries do not count again"),
    windowMinutes: z.number().int().positive().describe("Rolling lookback in minutes, independent of calendar dates and business timezone"),
}).describe("Rolling-window limit on new customer activities");

/**
 * Customer activity policy.
 * A supplied policy is a complete replacement: both fields are required, with no defaults.
 * Cancellation releases outstanding allowance but does not erase creation history.
 */
const LocationCustomerActivityPolicySchema = z.object({
    creationLimits: z.array(LocationCustomerActivityCreationLimitSchema)
        .describe("All rolling creation limits apply; an empty array configures no creation limit. Only one limit per windowMinutes value.")
        .superRefine((limits, ctx) => {
            const windows = new Set<number>();
            limits.forEach((limit, index) => {
                if (windows.has(limit.windowMinutes)) {
                    ctx.addIssue({
                        code: "custom",
                        path: [index, "windowMinutes"],
                        message: "Only one creation limit may be configured for each rolling window",
                    });
                }
                windows.add(limit.windowMinutes);
            });
        }),
    maxOutstanding: z.number().int().positive().nullable().describe("Maximum simultaneous outstanding activities per customer; null configures no outstanding limit"),
}).describe("Per-customer creation and outstanding limits");

/**
 * Integration that masters a catalog for this location.
 * Read-only: assigned through the dedicated catalog external master request, never through location writes.
 */
const LocationCatalogExternalMasterSchema = z.object({
    provider: z.enum(BusinessIntegrationProvider).describe("Integration provider that masters the catalog"),
    integrationConfigId: z.string().min(1).describe("Business integration configuration of the master"),
    assignedAt: z.number().int().positive().describe("When the master was assigned"),
}).describe("Connected integration that masters the catalog");

const externalMasterField = (catalog: string) => LocationCatalogExternalMasterSchema.nullable().optional()
    .describe(`Integration that masters the ${catalog} catalog at this location; null or absent inherits the organization's master. Read-only.`);

const HH_MM_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/;

/**
 * Appointment settings for a location.
 * @typedef {Object} BusinessLocationAppointmentSettings
 * @property {Object} customerActivityPolicy - Customer booking limits
 * @property {number} minAdvanceMinutes - Minimum advance appointment time in minutes
 * @property {number} maxAdvanceDays - Maximum days in advance for appointment
 * @property {boolean} allowSameDayAppointment - Allow same-day appointments
 * @property {number} appointmentBuffer - Buffer time between appointments in minutes
 * @property {boolean} autoConfirmAppointments - Auto-confirm new appointments
 * @property {boolean} requireDeposit - Require deposit for appointment
 * @property {number} [depositPercentage] - Deposit percentage required
 * @property {Object|null} [externalMaster] - Integration that masters the service catalog (read-only)
 */
export const BusinessLocationAppointmentSettingsSchema = z.object({
    customerActivityPolicy: LocationCustomerActivityPolicySchema.default(() => ({
        creationLimits: [{ maxCount: 2, windowMinutes: 60 }, { maxCount: 3, windowMinutes: 1440 }],
        maxOutstanding: 2,
    })).describe("Customer booking limits; omitted uses the creation defaults"),
    minAdvanceMinutes: z.number().int().nonnegative().default(0).describe("Minimum advance appointment time in minutes"),
    maxAdvanceDays: z.number().int().positive().default(30).describe("Maximum days in advance for appointment"),
    allowSameDayAppointment: z.boolean().default(true).describe("Allow same-day appointments"),
    appointmentBuffer: z.number().int().nonnegative().default(0).describe("Buffer time between appointments in minutes"),
    autoConfirmAppointments: z.boolean().default(false).describe("Auto-confirm new appointments"),
    requireDeposit: z.boolean().default(false).describe("Require deposit for appointment"),
    depositPercentage: z.number().min(0).max(100).optional().describe("Deposit percentage required"),
    externalMaster: externalMasterField("service"),
}).describe("Location appointment settings");

/**
 * Product order settings for a location.
 * @typedef {Object} BusinessLocationProductOrderSettings
 * @property {Object} customerActivityPolicy - Customer product order limits
 * @property {Object|null} [externalMaster] - Integration that masters the product catalog (read-only)
 */
export const BusinessLocationProductOrderSettingsSchema = z.object({
    customerActivityPolicy: LocationCustomerActivityPolicySchema.default(() => ({
        creationLimits: [{ maxCount: 2, windowMinutes: 60 }, { maxCount: 4, windowMinutes: 1440 }],
        maxOutstanding: 2,
    })).describe("Customer product order limits; omitted uses the creation defaults"),
    externalMaster: externalMasterField("product"),
}).describe("Location product order settings");

/**
 * In-dining order settings for a location.
 * Independent policy for customer-created dining orders; staff table tabs do not use this allowance.
 * @typedef {Object} BusinessLocationInDiningOrderSettings
 * @property {Object} customerActivityPolicy - Customer in-dining order limits
 */
export const BusinessLocationInDiningOrderSettingsSchema = z.object({
    customerActivityPolicy: LocationCustomerActivityPolicySchema.default(() => ({
        creationLimits: [{ maxCount: 2, windowMinutes: 60 }, { maxCount: 3, windowMinutes: 1440 }],
        maxOutstanding: 1,
    })).describe("Customer in-dining order limits; omitted uses the creation defaults"),
}).describe("Location in-dining order settings");

/**
 * Menu order settings for a location.
 * @typedef {Object} BusinessLocationMenuOrderSettings
 * @property {number|null} [lateAfterMinutes] - Fallback kitchen deadline in minutes; absent or null disables it
 * @property {Object} customerActivityPolicy - Customer menu order limits
 * @property {string} businessDayStartTime - Local time (HH:mm) at which the business day starts
 * @property {boolean} allowStaffOrdersWhenClosed - Whether staff may check out immediate orders outside opening hours
 * @property {Object|null} [externalMaster] - Integration that masters the menu catalog (read-only)
 */
export const BusinessLocationMenuOrderSettingsSchema = z.object({
    lateAfterMinutes: z.number().int().positive().nullable().optional()
        .describe("Fallback kitchen deadline in minutes after which an open order counts as late; absent or null disables the fallback"),
    customerActivityPolicy: LocationCustomerActivityPolicySchema.default(() => ({
        creationLimits: [{ maxCount: 2, windowMinutes: 60 }, { maxCount: 4, windowMinutes: 1440 }],
        maxOutstanding: 2,
    })).describe("Customer menu order limits; omitted uses the creation defaults"),
    businessDayStartTime: z.string().regex(HH_MM_REGEX, "Time must use 24-hour HH:mm format").default("00:00")
        .describe("Local time (HH:mm) at which the location's business day starts; daily menu stock returns to its par then"),
    allowStaffOrdersWhenClosed: z.boolean().default(false)
        .describe("Staff at a terminal may check out an immediate order outside opening hours; later-time orders and customer or agent orders are always checked against hours"),
    externalMaster: externalMasterField("menu"),
}).describe("Location menu order settings");

/**
 * Property catalog settings for a location.
 * @typedef {Object} BusinessLocationPropertySettings
 * @property {Object|null} [externalMaster] - Integration that masters the property catalog (read-only)
 */
export const BusinessLocationPropertySettingsSchema = z.object({
    externalMaster: externalMasterField("property"),
}).describe("Location property catalog settings");

/**
 * Class check-in settings for a location.
 * Self check-in from the customer portal is accepted only from a device within
 * `selfCheckInRadiusMeters` of the location's `coordinates`; a location without
 * coordinates never offers it.
 * @typedef {Object} BusinessLocationCheckInSettings
 * @property {boolean} selfCheckInEnabled - Whether members may check in to classes from the customer portal (default: false)
 * @property {number} selfCheckInRadiusMeters - Accepted distance from the location's coordinates in meters, 25-2000 (default: 150)
 */
export const BusinessLocationCheckInSettingsSchema = z.object({
    selfCheckInEnabled: z.boolean().default(false)
        .describe("Members may check in to classes from the customer portal, at the location"),
    selfCheckInRadiusMeters: z.number().int().min(25).max(2000).default(150)
        .describe("How far from the location's coordinates a self check-in is accepted, in meters"),
}).describe("Location class check-in settings");

// Request variants: the external master is never written through location requests.

const CreateLocationAppointmentSettingsSchema = BusinessLocationAppointmentSettingsSchema.omit({ externalMaster: true });
const CreateLocationProductOrderSettingsSchema = BusinessLocationProductOrderSettingsSchema.omit({ externalMaster: true });
const CreateLocationMenuOrderSettingsSchema = BusinessLocationMenuOrderSettingsSchema.omit({ externalMaster: true });
const CreateLocationPropertySettingsSchema = BusinessLocationPropertySettingsSchema.omit({ externalMaster: true });

/** Supplied fields merge into the location's appointment settings; omitted fields are preserved. */
const UpdateLocationAppointmentSettingsSchema = withoutUpdateDefaults(CreateLocationAppointmentSettingsSchema.partial().safeExtend({
    customerActivityPolicy: LocationCustomerActivityPolicySchema.optional()
        .describe("Omitted preserves the current policy; supplied replaces the complete policy"),
}));

/** Replaces the location's product order settings; a complete policy is required. */
const UpdateLocationProductOrderSettingsSchema = CreateLocationProductOrderSettingsSchema.safeExtend({
    customerActivityPolicy: LocationCustomerActivityPolicySchema.describe("Complete replacement customer product order limits"),
});

/** Replaces the location's in-dining order settings; a complete policy is required. */
const UpdateLocationInDiningOrderSettingsSchema = BusinessLocationInDiningOrderSettingsSchema.safeExtend({
    customerActivityPolicy: LocationCustomerActivityPolicySchema.describe("Complete replacement customer in-dining order limits"),
});

/** Replaces the location's menu order settings; a complete policy is required. */
const UpdateLocationMenuOrderSettingsSchema = CreateLocationMenuOrderSettingsSchema.safeExtend({
    customerActivityPolicy: LocationCustomerActivityPolicySchema.describe("Complete replacement customer menu order limits"),
});

/** Replaces the location's check-in settings; the request carries only the supplied fields, never their defaults. */
const UpdateLocationCheckInSettingsSchema = withoutUpdateDefaults(BusinessLocationCheckInSettingsSchema);

// ============================================================================
// BUSINESS LOCATION SCHEMA
// ============================================================================

/**
 * Zod schema for geographic coordinates.
 *
 * Represents a single point on the Earth's surface in decimal degrees, used to
 * place a business location on a map and to support proximity and bounding-box
 * queries.
 *
 * @typedef {Object} GeoCoordinates
 * @property {number} latitude - Latitude in decimal degrees, constrained to [-90, 90]
 * @property {number} longitude - Longitude in decimal degrees, constrained to [-180, 180]
 *
 * @example
 * ```typescript
 * const coordinates: GeoCoordinates = {
 *   latitude: 39.7817,
 *   longitude: -89.6501,
 * };
 * ```
 */
export const GeoCoordinatesSchema = z.object({
    latitude: z.number().min(-90).max(90).describe("Latitude coordinate in decimal degrees."),
    longitude: z.number().min(-180).max(180).describe("Longitude coordinate in decimal degrees."),
}).describe("Geographic coordinates of the location.");

/**
 * Zod schema for Business Location validation.
 *
 * A Business Location is a physical or operational site belonging to an organization.
 * It captures the operating context for that site â€” contact details, weekly operating
 * hours, address, geographic coordinates, active state, and per-location settings.
 *
 * @remarks
 * **Architecture Context:**
 * - **Extends**: {@link BaseModelSchema} (inherits `id`, `createdAt`, `updatedAt`)
 * - **Composes**: {@link BusinessAddressSchema} (address with country-based postal code policy),
 *   {@link WeeklyScheduleSchema} (operating hours), {@link GeoCoordinatesSchema} (map placement)
 *
 * **Field Notes:**
 * - `businessHours` is required â€” every location must declare a weekly schedule
 * - `isActive` is the location's operational state
 * - `isVerified`, `verifiedAt`, `verificationProvider`, `verificationReferenceId`, and `verificationExpiresAt` are set by the platform's physical-location verification (read-only)
 * - Each settings section, when set, replaces the organization's section for this location; null or absent inherits it
 *
 * @typedef {Object} BusinessLocationProperties
 * @property {string} id - Unique identifier for the location (inherited from base model)
 * @property {number} [createdAt] - Unix timestamp (milliseconds) when created (inherited)
 * @property {number} [updatedAt] - Unix timestamp (milliseconds) when last updated (inherited)
 * @property {string} name - Human-readable location name (e.g., 'Downtown Branch')
 * @property {string} [code] - Short internal code used to reference the location
 * @property {string|null} [externalLocationId] - Identifier in an external system, if synced or imported
 * @property {boolean} isPrimary - Whether this is the organization's primary location (default: false)
 * @property {boolean} isActive - Whether the location is operational (default: true)
 * @property {boolean} isVerified - Whether the physical location has been verified (read-only, default: false)
 * @property {number|null} [verifiedAt] - When the location was verified (read-only)
 * @property {string|null} [verificationProvider] - Provider that verified the location (read-only)
 * @property {string|null} [verificationReferenceId] - Provider's reference for the verification (read-only)
 * @property {number|null} [verificationExpiresAt] - When the verification expires (read-only)
 * @property {string} [timezone] - IANA timezone identifier (e.g., 'America/New_York')
 * @property {WeeklySchedule} businessHours - Weekly operating hours for the location
 * @property {string} [phoneNumber] - Primary contact phone number
 * @property {string} [email] - Primary contact email
 * @property {BusinessAddress} [address] - Physical address
 * @property {GeoCoordinates|null} [coordinates] - Geographic coordinates of the location
 * @property {Record<string, any>} [metadata] - Additional metadata for organization, tagging, and filtering
 * @property {BusinessLocationChannelMapping[]|null} [channelMappings] - Per-integration external location ID mappings
 * @property {BusinessLocationAppointmentSettings|null} [appointmentSettings] - Location appointment settings
 * @property {BusinessLocationProductOrderSettings|null} [productOrderSettings] - Location product order settings
 * @property {BusinessLocationInDiningOrderSettings|null} [inDiningOrderSettings] - Location in-dining order settings
 * @property {BusinessLocationMenuOrderSettings|null} [menuOrderSettings] - Location menu order settings
 * @property {BusinessLocationPropertySettings|null} [propertySettings] - Location property catalog settings
 * @property {BusinessLocationCheckInSettings|null} [checkInSettings] - Location class check-in settings
 *
 * @example
 * ```typescript
 * const location: BusinessLocation = {
 *   id: 'loc_downtown',
 *   name: 'Downtown Branch',
 *   code: 'DTWN',
 *   isPrimary: true,
 *   isActive: true,
 *   isVerified: false,
 *   timezone: 'America/New_York',
 *   businessHours: {
 *     '1': { isOpen: true, startTime: '09:00', endTime: '17:00' },
 *   },
 *   phoneNumber: '+15551234567',
 *   email: 'downtown@example.com',
 *   coordinates: { latitude: 39.7817, longitude: -89.6501 },
 *   createdAt: Date.now(),
 *   updatedAt: Date.now(),
 * };
 * ```
 */
export const BusinessLocationSchema = BaseModelSchema.safeExtend({
    name: z.string().min(1).describe("Human-readable location name (e.g., 'Downtown Branch')."),
    code: z.string().optional().describe("Short internal code used to reference the location."),
    externalLocationId: z.string().nullable().optional().describe("Identifier for this location in an external system, if synced or imported."),
    isPrimary: z.boolean().default(false).describe("Whether this is the organization's primary location."),
    isActive: z.boolean().default(true).describe("Whether the location is operational."),
    isVerified: z.boolean().default(false).describe("Whether this physical business location has been verified. Read-only."),
    verifiedAt: z.number().int().nonnegative().nullable().optional().describe("Timestamp when the location was verified. Read-only."),
    verificationProvider: z.string().trim().min(1).nullable().optional().describe("Provider that verified the physical location. Read-only."),
    verificationReferenceId: z.string().trim().min(1).nullable().optional().describe("Provider's reference for the location verification. Read-only."),
    verificationExpiresAt: z.number().int().nonnegative().nullable().optional().describe("Timestamp when the location verification expires. Read-only."),
    timezone: z.string().optional().describe("IANA timezone identifier for the location (e.g., 'America/New_York')."),
    businessHours: WeeklyScheduleSchema.describe("Weekly operating hours for the location."),
    phoneNumber: z.string().optional().describe("Primary contact phone number for the location."),
    email: z.email().optional().describe("Primary contact email for the location."),
    address: BusinessAddressSchema.optional().describe("Physical address of the location. Country is an ISO 3166-1 alpha-2 code; postal code requirement depends on the country."),
    coordinates: GeoCoordinatesSchema.nullable().optional().describe("Geographic coordinates of the location."),
    metadata: z.record(z.string(), z.any()).optional().describe("Additional metadata for organization, tagging, and filtering."),
    channelMappings: z.array(BusinessLocationChannelMappingSchema).nullable().optional().describe("External location ID mappings per integration channel."),

    // Location settings. Each section, when set, replaces the organization's section for this
    // location; null or absent inherits the organization section.
    appointmentSettings: BusinessLocationAppointmentSettingsSchema.nullable().optional().describe("Location appointment settings; null inherits the organization settings."),
    productOrderSettings: BusinessLocationProductOrderSettingsSchema.nullable().optional().describe("Location product order settings; null inherits the organization settings."),
    inDiningOrderSettings: BusinessLocationInDiningOrderSettingsSchema.nullable().optional().describe("Location in-dining order settings; null inherits the organization settings."),
    menuOrderSettings: BusinessLocationMenuOrderSettingsSchema.nullable().optional().describe("Location menu order settings; null inherits the organization settings."),
    propertySettings: BusinessLocationPropertySettingsSchema.nullable().optional().describe("Location property catalog settings; null inherits the organization settings."),
    checkInSettings: BusinessLocationCheckInSettingsSchema.nullable().optional().describe("Location class check-in settings, replaced whole when set; null or absent uses the defaults (self check-in off)."),
});

// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================

/**
 * Zod schema for creating a new business location.
 *
 * Omits the system-managed fields (`id`, `createdAt`, `updatedAt`) and the
 * platform-managed verification state (`isVerified`, `verifiedAt`, `verificationProvider`,
 * `verificationReferenceId`, `verificationExpiresAt`). Settings sections never carry an
 * `externalMaster`; masters are assigned through the catalog external master request.
 *
 * @example
 * ```typescript
 * const newLocation: CreateBusinessLocation = {
 *   name: 'Airport Kiosk',
 *   isPrimary: false,
 *   isActive: true,
 *   timezone: 'America/Chicago',
 *   businessHours: {
 *     '1': { isOpen: true, startTime: '06:00', endTime: '22:00' },
 *   },
 * };
 * ```
 */
export const CreateBusinessLocationSchema = BusinessLocationSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    isVerified: true,
    verifiedAt: true,
    verificationProvider: true,
    verificationReferenceId: true,
    verificationExpiresAt: true,
}).safeExtend({
    appointmentSettings: CreateLocationAppointmentSettingsSchema.nullable().optional().describe("Location appointment settings; null inherits the organization settings."),
    productOrderSettings: CreateLocationProductOrderSettingsSchema.nullable().optional().describe("Location product order settings; null inherits the organization settings."),
    menuOrderSettings: CreateLocationMenuOrderSettingsSchema.nullable().optional().describe("Location menu order settings; null inherits the organization settings."),
    propertySettings: CreateLocationPropertySettingsSchema.nullable().optional().describe("Location property catalog settings; null inherits the organization settings."),
});

/**
 * Zod schema for updating an existing business location.
 *
 * All fields from {@link CreateBusinessLocationSchema} are made optional (partial),
 * with `id` required to identify the record to update. Only the provided fields
 * are modified. `appointmentSettings` merges the supplied fields; the other settings
 * sections are replaced as a whole (product, menu, and in-dining sections require a
 * complete `customerActivityPolicy`); `null` returns a section to the organization settings.
 *
 * @example
 * ```typescript
 * const updatePayload: UpdateBusinessLocation = {
 *   id: 'loc_downtown',
 *   isActive: false,
 * };
 * ```
 */
export const UpdateBusinessLocationSchema = withoutUpdateDefaults(CreateBusinessLocationSchema.partial().extend({
    id: z.string().describe("Unique identifier of the business location to update."),
    appointmentSettings: UpdateLocationAppointmentSettingsSchema.nullable().optional()
        .describe("Supplied fields merge into the location's appointment settings; null inherits the organization settings."),
    productOrderSettings: UpdateLocationProductOrderSettingsSchema.nullable().optional()
        .describe("Replaces the location's product order settings; null inherits the organization settings."),
    inDiningOrderSettings: UpdateLocationInDiningOrderSettingsSchema.nullable().optional()
        .describe("Replaces the location's in-dining order settings; null inherits the organization settings."),
    menuOrderSettings: UpdateLocationMenuOrderSettingsSchema.nullable().optional()
        .describe("Replaces the location's menu order settings; null inherits the organization settings."),
    propertySettings: CreateLocationPropertySettingsSchema.nullable().optional()
        .describe("Replaces the location's property catalog settings; null inherits the organization settings."),
    checkInSettings: UpdateLocationCheckInSettingsSchema.nullable().optional()
        .describe("Replaces the location's check-in settings; omitted fields take their defaults; null uses the defaults (self check-in off)."),
}));

// ============================================================================
// TYPE EXPORTS
// ============================================================================

/**
 * Geographic coordinates inferred from {@link GeoCoordinatesSchema}.
 */
export type GeoCoordinates = z.infer<typeof GeoCoordinatesSchema>;

/**
 * Per-integration external location ID mapping inferred from {@link BusinessLocationChannelMappingSchema}.
 */
export type BusinessLocationChannelMapping = z.infer<typeof BusinessLocationChannelMappingSchema>;

export type BusinessLocationAppointmentSettings = z.infer<typeof BusinessLocationAppointmentSettingsSchema>;
export type BusinessLocationProductOrderSettings = z.infer<typeof BusinessLocationProductOrderSettingsSchema>;
export type BusinessLocationInDiningOrderSettings = z.infer<typeof BusinessLocationInDiningOrderSettingsSchema>;
export type BusinessLocationMenuOrderSettings = z.infer<typeof BusinessLocationMenuOrderSettingsSchema>;
export type BusinessLocationPropertySettings = z.infer<typeof BusinessLocationPropertySettingsSchema>;
export type BusinessLocationCheckInSettings = z.infer<typeof BusinessLocationCheckInSettingsSchema>;

/**
 * Complete business location record inferred from {@link BusinessLocationSchema}.
 */
export type BusinessLocation = z.infer<typeof BusinessLocationSchema>;

/**
 * Payload for creating a business location, inferred from {@link CreateBusinessLocationSchema}.
 */
export type CreateBusinessLocation = z.input<typeof CreateBusinessLocationSchema>;

/**
 * Partial update payload (with required `id`) inferred from {@link UpdateBusinessLocationSchema}.
 */
export type UpdateBusinessLocation = z.input<typeof UpdateBusinessLocationSchema>;
