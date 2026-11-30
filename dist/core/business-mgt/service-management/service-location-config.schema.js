"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateServiceLocationConfigSchema = exports.CreateServiceLocationConfigSchema = exports.ServiceLocationConfigSchema = exports.ServiceEventPublicationSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const base_schema_1 = require("../../base.schema");
const business_definitions_1 = require("../../type-definitions/business-definitions");
const update_schema_utils_1 = require("../../utils/update-schema.utils");
const service_event_venue_schema_1 = require("./service-event-venue.schema");
const service_scheduling_schema_1 = require("./service-scheduling.schema");
const service_slot_query_schema_1 = require("./service-slot-query.schema");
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
exports.ServiceEventPublicationSchema = zod_1.default.object({
    occurrenceKey: zod_1.default.string().trim().min(1).describe("Deterministic identity of the published occurrence"),
    localDate: service_slot_query_schema_1.LocalDateSchema.describe("Local calendar date of the occurrence"),
    venue: service_event_venue_schema_1.ServiceEventVenueSchema.nullable().optional().describe("Venue of the event; absent or null when it takes place at the business location"),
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
exports.ServiceLocationConfigSchema = base_schema_1.BaseModelSchema.safeExtend({
    serviceId: zod_1.default.string().describe("Service ID"),
    locationId: zod_1.default.string().describe("Business location ID"),
    // Availability
    isAvailable: zod_1.default.boolean().default(true).describe("Whether service is available at this location"),
    isBookable: zod_1.default.boolean().default(true).describe("Whether service can be booked online at this location"),
    // Price override
    priceOverride: zod_1.default.number().nonnegative().nullable().default(null).describe("Location-specific price (null = use base price)"),
    // Duration overrides
    durationOverride: zod_1.default.number().int().positive().nullable().default(null).describe("Location-specific duration in minutes"),
    bufferTimeOverride: zod_1.default.number().int().nonnegative().nullable().default(null).describe("Location-specific buffer time"),
    // Staff assignment
    assignedStaffIds: zod_1.default.array(zod_1.default.string()).default([]).describe("Staff IDs who can perform this service at this location"),
    primaryStaffId: zod_1.default.string().nullable().default(null).describe("Primary staff member for this service at this location"),
    // Display override
    displayOrderOverride: zod_1.default.number().int().nullable().default(null).describe("Location-specific display order"),
    // Availability schedule
    availableFrom: zod_1.default.number().nullable().default(null).describe("Available from time (Unix timestamp)"),
    availableUntil: zod_1.default.number().nullable().default(null).describe("Available until time (Unix timestamp)"),
    schedulingConfiguration: service_scheduling_schema_1.ServiceSchedulingConfigurationSchema.nullable().optional()
        .describe("Location-owned timetable or event definitions for this service"),
    // Server-managed
    publishedServiceEvents: zod_1.default.array(exports.ServiceEventPublicationSchema)
        .max(500)
        .refine((events) => new Set(events.map((event) => event.occurrenceKey)).size === events.length, "Published service event occurrences must be unique")
        .optional()
        .describe("Selected dated occurrences exposed through the existing customer event schedule; omitted means none. Read-only."),
    draft: business_definitions_1.CatalogItemDraftStatusSchema.nullable().optional().describe("Pending change of the working draft; absent when the configuration has none. Read-only."),
});
// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================
/**
 * Schema for creating a new service location configuration.
 * Omits auto-generated and server-managed fields.
 */
exports.CreateServiceLocationConfigSchema = exports.ServiceLocationConfigSchema.omit({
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
exports.UpdateServiceLocationConfigSchema = (0, update_schema_utils_1.withoutUpdateDefaults)(exports.CreateServiceLocationConfigSchema.partial().safeExtend({
    id: zod_1.default.string().describe("Unique identifier of the ServiceLocationConfig to update"),
}));
