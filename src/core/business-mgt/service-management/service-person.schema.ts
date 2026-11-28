import z from "zod";
import { BaseModelSchema } from "../../base.schema";
import { BusinessIntegrationChannelMappingBaseSchema, WeeklyScheduleSchema } from "../../type-definitions/business-definitions";
import { withoutUpdateDefaults } from "../../utils/update-schema.utils";

/**
 * @fileoverview Service Person schema definitions for service providers/staff.
 * @module business-mgt/service-person
 *
 * Service persons represent staff members who can be assigned to perform services.
 */

/**
 * Per-integration external service person ID mapping.
 * @typedef {Object} ServicePersonChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID for this mapping
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider for this mapping
 * @property {string} externalServicePersonId - External service person ID for this specific channel
 */
export const ServicePersonChannelMappingSchema = BusinessIntegrationChannelMappingBaseSchema.safeExtend({
    externalServicePersonId: z.string().describe("External service person ID for this specific channel"),
}).describe("Per-channel external service person ID mapping");

// ============================================================================
// SERVICE PERSON SCHEMA
// ============================================================================

/**
 * Service Person schema.
 * Represents a staff member or provider who can perform services.
 *
 * @typedef {Object} ServicePerson
 * @property {string} [locationId] - Location this provider is assigned to
 * @property {string} [userAccountId] - Linked user account ID
 * @property {string} name - Display name for this provider
 * @property {string} [avatar] - Provider avatar URL
 * @property {string} [description] - Provider description/bio
 * @property {Array} [skills] - Skill IDs this provider can perform
 * @property {number} [commissionPercent] - Provider commission percentage (0-100)
 * @property {string} [scheduleId] - Schedule ID for provider availability
 * @property {WeeklySchedule|null} [workingHours] - Provider working hours in the booking location's timezone; null adds no restriction
 * @property {boolean} bookableOnline - Whether customers can book online
 * @property {boolean} bookableByStaff - Whether staff can assign internally
 * @property {boolean} isActive - Whether this provider is active
 * @property {boolean|null} [showInCatalog] - Whether to show this provider in service catalog listings
 * @property {ServicePersonChannelMapping[]|null} [channelMappings] - Per-integration external service person ID mappings
 */
export const ServicePersonSchema = BaseModelSchema.safeExtend({
    locationId: z.string().nullable().optional().describe("Location this provider is assigned to. Null for providers available at all locations."),
    userAccountId: z.string().nullable().optional().describe("Linked user account ID for staff login and calendar sync."),
    name: z.string().describe("Display name for this provider shown to customers during booking."),
    avatar: z.url().nullable().optional().describe("Provider avatar URL for visual identification."),
    description: z.string().nullable().optional().describe("Provider description or bio displayed during booking."),
    skills: z.array(z.string()).nullable().optional().describe("Skill IDs this provider can perform. Used to filter available providers per service."),
    commissionPercent: z.number().min(0).max(100).nullable().optional().describe("Provider commission percentage (0-100). Used for payroll calculations."),
    scheduleId: z.string().nullable().optional().describe("Schedule ID for provider availability. Links to scheduling system."),
    workingHours: WeeklyScheduleSchema.nullable().optional().describe("Provider working hours in the booking location's timezone. Missing/null adds no restriction; an empty schedule means no working days. Updates replace the complete schedule"),
    bookableOnline: z.boolean().default(true).describe("Whether customers can book this provider online."),
    bookableByStaff: z.boolean().default(true).describe("Whether staff can assign this provider internally."),
    isActive: z.boolean().default(true).describe("Whether this provider is active and available for booking."),
    showInCatalog: z.boolean().nullable().optional().describe("Whether to show this provider in service catalog listings."),
    channelMappings: z.array(ServicePersonChannelMappingSchema).nullable().optional().describe("External service person ID mappings per integration channel."),
});

// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================

/**
 * Schema for creating a new service person.
 * Omits auto-generated fields.
 */
export const CreateServicePersonSchema = ServicePersonSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
});

/**
 * Schema for updating an existing service person.
 * All fields optional except id (required).
 */
export const UpdateServicePersonSchema = withoutUpdateDefaults(CreateServicePersonSchema.partial().safeExtend({
    id: z.string().describe("Unique identifier of the ServicePerson to update"),
}));

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type ServicePerson = z.infer<typeof ServicePersonSchema>;
export type ServicePersonChannelMapping = z.infer<typeof ServicePersonChannelMappingSchema>;
export type CreateServicePerson = z.input<typeof CreateServicePersonSchema>;
export type UpdateServicePerson = z.input<typeof UpdateServicePersonSchema>;

// ============================================================================
// QUERY OPTIONS
// ============================================================================

