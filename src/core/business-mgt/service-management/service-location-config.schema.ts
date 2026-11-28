import z from "zod";
import { BaseModelSchema } from "../../base.schema";
import { CatalogItemDraftStatusSchema } from "../../type-definitions/business-definitions";
import { withoutUpdateDefaults } from "../../utils/update-schema.utils";
import { ServiceEventVenueSchema } from "./service-event-venue.schema";
import { ServiceSchedulingConfigurationSchema } from "./service-scheduling.schema";
import { LocalDateSchema } from "./service-slot-query.schema";

/**
 * @fileoverview Service Location Configuration schema definitions.
 * @module business-mgt/service-location-config
 *
 * A business service is organization-wide; a service location configuration makes it
 * available at one business location and holds that location's overrides (availability,
 * price, duration, staff, display order) and, for timetable and event services, the
 * location-owned schedule.
 */

// ============================================================================
// PUBLISHED SERVICE EVENTS
// ============================================================================

/**
 * One existing dated occurrence selected for customer-facing event discovery.
 * @typedef {Object} ServiceEventPublication
 * @property {string} occurrenceKey - Identity of the published occurrence
 * @property {string} localDate - Local date (YYYY-MM-DD) of the occurrence
 * @property {ServiceEventVenue|null} [venue] - Venue of the event, when it is not the business location
 */
export const ServiceEventPublicationSchema = z.object({
    occurrenceKey: z.string().trim().min(1).describe("Deterministic identity of the published occurrence"),
    localDate: LocalDateSchema.describe("Local calendar date of the occurrence"),
    venue: ServiceEventVenueSchema.nullable().optional().describe("Venue of the event; absent or null when it takes place at the business location"),
}).strict();

// ============================================================================
// SERVICE LOCATION CONFIG
// ============================================================================

/**
 * Service Location Configuration schema.
 * Location-specific availability and overrides for a business service.
 *
 * @typedef {Object} ServiceLocationConfig
 * @property {string} id - Unique identifier
 * @property {string} serviceId - Business service ID
 * @property {string} locationId - Business location ID
 * @property {boolean} isAvailable - Whether the service is available at this location
 * @property {boolean} isBookable - Whether the service can be booked online at this location
 * @property {number|null} priceOverride - Location-specific price (null = use base price)
 * @property {number|null} durationOverride - Location-specific duration in minutes (null = use the service duration)
 * @property {number|null} bufferTimeOverride - Location-specific buffer time in minutes (null = use the service buffer)
 * @property {string[]} assignedStaffIds - Staff IDs who can perform this service at this location
 * @property {string|null} primaryStaffId - Primary staff member for this service at this location
 * @property {number|null} displayOrderOverride - Location-specific display order
 * @property {number|null} availableFrom - Available from time (Unix timestamp)
 * @property {number|null} availableUntil - Available until time (Unix timestamp)
 * @property {ServiceSchedulingConfiguration|null} [schedulingConfiguration] - Location-owned timetable or event definitions
 * @property {ServiceEventPublication[]} [publishedServiceEvents] - Dated occurrences exposed in the customer event schedule (read-only)
 * @property {CatalogItemDraftStatus|null} [draft] - Pending working-draft change (read-only)
 * @property {number} [createdAt] - Creation timestamp
 * @property {number} [updatedAt] - Last update timestamp
 */
export const ServiceLocationConfigSchema = BaseModelSchema.safeExtend({
    serviceId: z.string().describe("Service ID"),
    locationId: z.string().describe("Business location ID"),

    // Availability
    isAvailable: z.boolean().default(true).describe("Whether service is available at this location"),
    isBookable: z.boolean().default(true).describe("Whether service can be booked online at this location"),

    // Price override
    priceOverride: z.number().nonnegative().nullable().default(null).describe("Location-specific price (null = use base price)"),

    // Duration overrides
    durationOverride: z.number().int().positive().nullable().default(null).describe("Location-specific duration in minutes"),
    bufferTimeOverride: z.number().int().nonnegative().nullable().default(null).describe("Location-specific buffer time"),

    // Staff assignment
    assignedStaffIds: z.array(z.string()).default([]).describe("Staff IDs who can perform this service at this location"),
    primaryStaffId: z.string().nullable().default(null).describe("Primary staff member for this service at this location"),

    // Display override
    displayOrderOverride: z.number().int().nullable().default(null).describe("Location-specific display order"),

    // Availability schedule
    availableFrom: z.number().nullable().default(null).describe("Available from time (Unix timestamp)"),
    availableUntil: z.number().nullable().default(null).describe("Available until time (Unix timestamp)"),
    schedulingConfiguration: ServiceSchedulingConfigurationSchema.nullable().optional()
        .describe("Location-owned timetable or event definitions for this service"),

    // Server-managed
    publishedServiceEvents: z.array(ServiceEventPublicationSchema)
        .max(500)
        .refine((events) => new Set(events.map((event) => event.occurrenceKey)).size === events.length,
            "Published service event occurrences must be unique")
        .optional()
        .describe("Selected dated occurrences exposed through the existing customer event schedule; omitted means none. Read-only."),
    draft: CatalogItemDraftStatusSchema.nullable().optional().describe("Pending change of the working draft; absent when the configuration has none. Read-only."),
});

// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================

/**
 * Schema for creating a new service location configuration.
 * Omits auto-generated and server-managed fields.
 */
export const CreateServiceLocationConfigSchema = ServiceLocationConfigSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    publishedServiceEvents: true,
    draft: true,
});

/**
 * Schema for updating an existing service location configuration.
 * All fields optional except id (required); omitted fields, including those with a default
 * on create, are left unchanged.
 */
export const UpdateServiceLocationConfigSchema = withoutUpdateDefaults(CreateServiceLocationConfigSchema.partial().safeExtend({
    id: z.string().describe("Unique identifier of the ServiceLocationConfig to update"),
}));

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type ServiceEventPublication = z.infer<typeof ServiceEventPublicationSchema>;
export type ServiceLocationConfig = z.infer<typeof ServiceLocationConfigSchema>;
export type CreateServiceLocationConfig = z.input<typeof CreateServiceLocationConfigSchema>;
export type UpdateServiceLocationConfig = z.input<typeof UpdateServiceLocationConfigSchema>;

