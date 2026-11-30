import { z } from "zod";
import { BusinessIntegrationProvider } from "../type-definitions/business-definitions";
/**
 * @fileoverview Business Location schema definitions.
 * @module business-mgt/business-location
 *
 * A Business Location is a physical or operational site belonging to an
 * organization. It carries contact details, operating hours, geographic
 * coordinates, active state, and optional per-location settings that replace
 * the organization's settings for that site.
 */
/**
 * Per-integration external location ID mapping.
 * @typedef {Object} BusinessLocationChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID for this mapping
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider for this mapping
 * @property {string} externalLocationId - External location ID for this specific channel
 */
export declare const BusinessLocationChannelMappingSchema: z.ZodObject<{
    businessIntegrationConfigurationId: z.ZodString;
    businessIntegrationProvider: z.ZodEnum<typeof BusinessIntegrationProvider>;
    externalLocationId: z.ZodString;
}, z.core.$strip>;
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
export declare const BusinessLocationAppointmentSettingsSchema: z.ZodObject<{
    customerActivityPolicy: z.ZodDefault<z.ZodObject<{
        creationLimits: z.ZodArray<z.ZodObject<{
            maxCount: z.ZodNumber;
            windowMinutes: z.ZodNumber;
        }, z.core.$strip>>;
        maxOutstanding: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strip>>;
    minAdvanceMinutes: z.ZodDefault<z.ZodNumber>;
    maxAdvanceDays: z.ZodDefault<z.ZodNumber>;
    allowSameDayAppointment: z.ZodDefault<z.ZodBoolean>;
    appointmentBuffer: z.ZodDefault<z.ZodNumber>;
    autoConfirmAppointments: z.ZodDefault<z.ZodBoolean>;
    requireDeposit: z.ZodDefault<z.ZodBoolean>;
    depositPercentage: z.ZodOptional<z.ZodNumber>;
    externalMaster: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        provider: z.ZodEnum<typeof BusinessIntegrationProvider>;
        integrationConfigId: z.ZodString;
        assignedAt: z.ZodNumber;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Product order settings for a location.
 * @typedef {Object} BusinessLocationProductOrderSettings
 * @property {Object} customerActivityPolicy - Customer product order limits
 * @property {Object|null} [externalMaster] - Integration that masters the product catalog (read-only)
 */
export declare const BusinessLocationProductOrderSettingsSchema: z.ZodObject<{
    customerActivityPolicy: z.ZodDefault<z.ZodObject<{
        creationLimits: z.ZodArray<z.ZodObject<{
            maxCount: z.ZodNumber;
            windowMinutes: z.ZodNumber;
        }, z.core.$strip>>;
        maxOutstanding: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strip>>;
    externalMaster: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        provider: z.ZodEnum<typeof BusinessIntegrationProvider>;
        integrationConfigId: z.ZodString;
        assignedAt: z.ZodNumber;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * In-dining order settings for a location.
 * Independent policy for customer-created dining orders; staff table tabs do not use this allowance.
 * @typedef {Object} BusinessLocationInDiningOrderSettings
 * @property {Object} customerActivityPolicy - Customer in-dining order limits
 */
export declare const BusinessLocationInDiningOrderSettingsSchema: z.ZodObject<{
    customerActivityPolicy: z.ZodDefault<z.ZodObject<{
        creationLimits: z.ZodArray<z.ZodObject<{
            maxCount: z.ZodNumber;
            windowMinutes: z.ZodNumber;
        }, z.core.$strip>>;
        maxOutstanding: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strip>>;
}, z.core.$strip>;
/**
 * Menu order settings for a location.
 * @typedef {Object} BusinessLocationMenuOrderSettings
 * @property {number|null} [lateAfterMinutes] - Fallback kitchen deadline in minutes; absent or null disables it
 * @property {Object} customerActivityPolicy - Customer menu order limits
 * @property {string} businessDayStartTime - Local time (HH:mm) at which the business day starts
 * @property {boolean} allowStaffOrdersWhenClosed - Whether staff may check out immediate orders outside opening hours
 * @property {Object|null} [externalMaster] - Integration that masters the menu catalog (read-only)
 */
export declare const BusinessLocationMenuOrderSettingsSchema: z.ZodObject<{
    lateAfterMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    customerActivityPolicy: z.ZodDefault<z.ZodObject<{
        creationLimits: z.ZodArray<z.ZodObject<{
            maxCount: z.ZodNumber;
            windowMinutes: z.ZodNumber;
        }, z.core.$strip>>;
        maxOutstanding: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strip>>;
    businessDayStartTime: z.ZodDefault<z.ZodString>;
    allowStaffOrdersWhenClosed: z.ZodDefault<z.ZodBoolean>;
    externalMaster: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        provider: z.ZodEnum<typeof BusinessIntegrationProvider>;
        integrationConfigId: z.ZodString;
        assignedAt: z.ZodNumber;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Property catalog settings for a location.
 * @typedef {Object} BusinessLocationPropertySettings
 * @property {Object|null} [externalMaster] - Integration that masters the property catalog (read-only)
 */
export declare const BusinessLocationPropertySettingsSchema: z.ZodObject<{
    externalMaster: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        provider: z.ZodEnum<typeof BusinessIntegrationProvider>;
        integrationConfigId: z.ZodString;
        assignedAt: z.ZodNumber;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Class check-in settings for a location.
 * Self check-in from the customer portal is accepted only from a device within
 * `selfCheckInRadiusMeters` of the location's `coordinates`; a location without
 * coordinates never offers it.
 * @typedef {Object} BusinessLocationCheckInSettings
 * @property {boolean} selfCheckInEnabled - Whether members may check in to classes from the customer portal (default: false)
 * @property {number} selfCheckInRadiusMeters - Accepted distance from the location's coordinates in meters, 25-2000 (default: 150)
 */
export declare const BusinessLocationCheckInSettingsSchema: z.ZodObject<{
    selfCheckInEnabled: z.ZodDefault<z.ZodBoolean>;
    selfCheckInRadiusMeters: z.ZodDefault<z.ZodNumber>;
}, z.core.$strip>;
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
export declare const GeoCoordinatesSchema: z.ZodObject<{
    latitude: z.ZodNumber;
    longitude: z.ZodNumber;
}, z.core.$strip>;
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
export declare const BusinessLocationSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    name: z.ZodString;
    code: z.ZodOptional<z.ZodString>;
    externalLocationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    isPrimary: z.ZodDefault<z.ZodBoolean>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    isVerified: z.ZodDefault<z.ZodBoolean>;
    verifiedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    verificationProvider: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    verificationReferenceId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    verificationExpiresAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    timezone: z.ZodOptional<z.ZodString>;
    businessHours: z.ZodRecord<z.ZodString, z.ZodObject<{
        isOpen: z.ZodBoolean;
        startTime: z.ZodString;
        endTime: z.ZodString;
        breakTimes: z.ZodOptional<z.ZodArray<z.ZodObject<{
            start: z.ZodString;
            end: z.ZodString;
        }, z.core.$strip>>>;
    }, z.core.$strip>>;
    phoneNumber: z.ZodOptional<z.ZodString>;
    email: z.ZodOptional<z.ZodEmail>;
    address: z.ZodOptional<z.ZodObject<{
        street: z.ZodString;
        street2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        city: z.ZodString;
        state: z.ZodString;
        country: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
        postalCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>;
    coordinates: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        latitude: z.ZodNumber;
        longitude: z.ZodNumber;
    }, z.core.$strip>>>;
    metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof BusinessIntegrationProvider>;
        externalLocationId: z.ZodString;
    }, z.core.$strip>>>>;
    appointmentSettings: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        customerActivityPolicy: z.ZodDefault<z.ZodObject<{
            creationLimits: z.ZodArray<z.ZodObject<{
                maxCount: z.ZodNumber;
                windowMinutes: z.ZodNumber;
            }, z.core.$strip>>;
            maxOutstanding: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strip>>;
        minAdvanceMinutes: z.ZodDefault<z.ZodNumber>;
        maxAdvanceDays: z.ZodDefault<z.ZodNumber>;
        allowSameDayAppointment: z.ZodDefault<z.ZodBoolean>;
        appointmentBuffer: z.ZodDefault<z.ZodNumber>;
        autoConfirmAppointments: z.ZodDefault<z.ZodBoolean>;
        requireDeposit: z.ZodDefault<z.ZodBoolean>;
        depositPercentage: z.ZodOptional<z.ZodNumber>;
        externalMaster: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            provider: z.ZodEnum<typeof BusinessIntegrationProvider>;
            integrationConfigId: z.ZodString;
            assignedAt: z.ZodNumber;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>;
    productOrderSettings: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        customerActivityPolicy: z.ZodDefault<z.ZodObject<{
            creationLimits: z.ZodArray<z.ZodObject<{
                maxCount: z.ZodNumber;
                windowMinutes: z.ZodNumber;
            }, z.core.$strip>>;
            maxOutstanding: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strip>>;
        externalMaster: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            provider: z.ZodEnum<typeof BusinessIntegrationProvider>;
            integrationConfigId: z.ZodString;
            assignedAt: z.ZodNumber;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>;
    inDiningOrderSettings: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        customerActivityPolicy: z.ZodDefault<z.ZodObject<{
            creationLimits: z.ZodArray<z.ZodObject<{
                maxCount: z.ZodNumber;
                windowMinutes: z.ZodNumber;
            }, z.core.$strip>>;
            maxOutstanding: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strip>>;
    }, z.core.$strip>>>;
    menuOrderSettings: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        lateAfterMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        customerActivityPolicy: z.ZodDefault<z.ZodObject<{
            creationLimits: z.ZodArray<z.ZodObject<{
                maxCount: z.ZodNumber;
                windowMinutes: z.ZodNumber;
            }, z.core.$strip>>;
            maxOutstanding: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strip>>;
        businessDayStartTime: z.ZodDefault<z.ZodString>;
        allowStaffOrdersWhenClosed: z.ZodDefault<z.ZodBoolean>;
        externalMaster: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            provider: z.ZodEnum<typeof BusinessIntegrationProvider>;
            integrationConfigId: z.ZodString;
            assignedAt: z.ZodNumber;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>;
    propertySettings: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        externalMaster: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            provider: z.ZodEnum<typeof BusinessIntegrationProvider>;
            integrationConfigId: z.ZodString;
            assignedAt: z.ZodNumber;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>;
    checkInSettings: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        selfCheckInEnabled: z.ZodDefault<z.ZodBoolean>;
        selfCheckInRadiusMeters: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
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
export declare const CreateBusinessLocationSchema: z.ZodObject<{
    code: z.ZodOptional<z.ZodString>;
    email: z.ZodOptional<z.ZodEmail>;
    address: z.ZodOptional<z.ZodObject<{
        street: z.ZodString;
        street2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        city: z.ZodString;
        state: z.ZodString;
        country: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
        postalCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>;
    metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    name: z.ZodString;
    externalLocationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    isPrimary: z.ZodDefault<z.ZodBoolean>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    timezone: z.ZodOptional<z.ZodString>;
    businessHours: z.ZodRecord<z.ZodString, z.ZodObject<{
        isOpen: z.ZodBoolean;
        startTime: z.ZodString;
        endTime: z.ZodString;
        breakTimes: z.ZodOptional<z.ZodArray<z.ZodObject<{
            start: z.ZodString;
            end: z.ZodString;
        }, z.core.$strip>>>;
    }, z.core.$strip>>;
    phoneNumber: z.ZodOptional<z.ZodString>;
    coordinates: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        latitude: z.ZodNumber;
        longitude: z.ZodNumber;
    }, z.core.$strip>>>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof BusinessIntegrationProvider>;
        externalLocationId: z.ZodString;
    }, z.core.$strip>>>>;
    inDiningOrderSettings: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        customerActivityPolicy: z.ZodDefault<z.ZodObject<{
            creationLimits: z.ZodArray<z.ZodObject<{
                maxCount: z.ZodNumber;
                windowMinutes: z.ZodNumber;
            }, z.core.$strip>>;
            maxOutstanding: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strip>>;
    }, z.core.$strip>>>;
    checkInSettings: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        selfCheckInEnabled: z.ZodDefault<z.ZodBoolean>;
        selfCheckInRadiusMeters: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>>;
    appointmentSettings: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        customerActivityPolicy: z.ZodDefault<z.ZodObject<{
            creationLimits: z.ZodArray<z.ZodObject<{
                maxCount: z.ZodNumber;
                windowMinutes: z.ZodNumber;
            }, z.core.$strip>>;
            maxOutstanding: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strip>>;
        minAdvanceMinutes: z.ZodDefault<z.ZodNumber>;
        maxAdvanceDays: z.ZodDefault<z.ZodNumber>;
        allowSameDayAppointment: z.ZodDefault<z.ZodBoolean>;
        appointmentBuffer: z.ZodDefault<z.ZodNumber>;
        autoConfirmAppointments: z.ZodDefault<z.ZodBoolean>;
        requireDeposit: z.ZodDefault<z.ZodBoolean>;
        depositPercentage: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>>;
    productOrderSettings: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        customerActivityPolicy: z.ZodDefault<z.ZodObject<{
            creationLimits: z.ZodArray<z.ZodObject<{
                maxCount: z.ZodNumber;
                windowMinutes: z.ZodNumber;
            }, z.core.$strip>>;
            maxOutstanding: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strip>>;
    }, z.core.$strip>>>;
    menuOrderSettings: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        customerActivityPolicy: z.ZodDefault<z.ZodObject<{
            creationLimits: z.ZodArray<z.ZodObject<{
                maxCount: z.ZodNumber;
                windowMinutes: z.ZodNumber;
            }, z.core.$strip>>;
            maxOutstanding: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strip>>;
        lateAfterMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        businessDayStartTime: z.ZodDefault<z.ZodString>;
        allowStaffOrdersWhenClosed: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>>;
    propertySettings: z.ZodOptional<z.ZodNullable<z.ZodObject<{}, z.core.$strip>>>;
}, z.core.$strip>;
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
export declare const UpdateBusinessLocationSchema: z.ZodObject<import("../utils/update-schema.utils").WithoutUpdateDefaults<{
    code: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    email: z.ZodOptional<z.ZodOptional<z.ZodEmail>>;
    address: z.ZodOptional<z.ZodOptional<z.ZodObject<{
        street: z.ZodString;
        street2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        city: z.ZodString;
        state: z.ZodString;
        country: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
        postalCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>;
    metadata: z.ZodOptional<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    name: z.ZodOptional<z.ZodString>;
    externalLocationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    isPrimary: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    isActive: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    timezone: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    businessHours: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        isOpen: z.ZodBoolean;
        startTime: z.ZodString;
        endTime: z.ZodString;
        breakTimes: z.ZodOptional<z.ZodArray<z.ZodObject<{
            start: z.ZodString;
            end: z.ZodString;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>;
    phoneNumber: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    coordinates: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodObject<{
        latitude: z.ZodNumber;
        longitude: z.ZodNumber;
    }, z.core.$strip>>>>;
    channelMappings: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof BusinessIntegrationProvider>;
        externalLocationId: z.ZodString;
    }, z.core.$strip>>>>>;
    id: z.ZodString;
    appointmentSettings: z.ZodOptional<z.ZodNullable<z.ZodObject<import("../utils/update-schema.utils").WithoutUpdateDefaults<{
        minAdvanceMinutes: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
        maxAdvanceDays: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
        allowSameDayAppointment: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
        appointmentBuffer: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
        autoConfirmAppointments: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
        requireDeposit: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
        depositPercentage: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
        customerActivityPolicy: z.ZodOptional<z.ZodObject<{
            creationLimits: z.ZodArray<z.ZodObject<{
                maxCount: z.ZodNumber;
                windowMinutes: z.ZodNumber;
            }, z.core.$strip>>;
            maxOutstanding: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strip>>;
    }>, z.core.$strip>>>;
    productOrderSettings: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        customerActivityPolicy: z.ZodObject<{
            creationLimits: z.ZodArray<z.ZodObject<{
                maxCount: z.ZodNumber;
                windowMinutes: z.ZodNumber;
            }, z.core.$strip>>;
            maxOutstanding: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strip>;
    }, z.core.$strip>>>;
    inDiningOrderSettings: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        customerActivityPolicy: z.ZodObject<{
            creationLimits: z.ZodArray<z.ZodObject<{
                maxCount: z.ZodNumber;
                windowMinutes: z.ZodNumber;
            }, z.core.$strip>>;
            maxOutstanding: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strip>;
    }, z.core.$strip>>>;
    menuOrderSettings: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        lateAfterMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        businessDayStartTime: z.ZodDefault<z.ZodString>;
        allowStaffOrdersWhenClosed: z.ZodDefault<z.ZodBoolean>;
        customerActivityPolicy: z.ZodObject<{
            creationLimits: z.ZodArray<z.ZodObject<{
                maxCount: z.ZodNumber;
                windowMinutes: z.ZodNumber;
            }, z.core.$strip>>;
            maxOutstanding: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strip>;
    }, z.core.$strip>>>;
    propertySettings: z.ZodOptional<z.ZodNullable<z.ZodObject<{}, z.core.$strip>>>;
    checkInSettings: z.ZodOptional<z.ZodNullable<z.ZodObject<import("../utils/update-schema.utils").WithoutUpdateDefaults<{
        selfCheckInEnabled: z.ZodDefault<z.ZodBoolean>;
        selfCheckInRadiusMeters: z.ZodDefault<z.ZodNumber>;
    }>, z.core.$strip>>>;
}>, z.core.$strip>;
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
