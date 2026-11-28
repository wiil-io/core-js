import z from "zod";
import { BaseModelSchema } from "../../base.schema";
import { withoutUpdateDefaults } from "../../utils/update-schema.utils";

/**
 * @fileoverview Service Provider join schema for service-to-provider assignments.
 * @module business-mgt/service-provider
 *
 * Many-to-many relationship between services and providers with per-provider overrides.
 */

// ============================================================================
// SERVICE PROVIDER SCHEMA
// ============================================================================

/**
 * Service Provider join schema.
 * Links services to providers with optional price/duration overrides.
 *
 * @typedef {Object} ServiceProvider
 * @property {string} serviceId - Service ID being assigned
 * @property {string} providerId - Provider ID (typically ServicePerson ID)
 * @property {number|null} priceOverride - Provider-specific price override (default null: use service price)
 * @property {number|null} durationOverride - Provider-specific duration override in minutes (default null: use service duration)
 * @property {boolean} active - Whether this assignment is active
 */
export const ServiceProviderSchema = BaseModelSchema.safeExtend({
    serviceId: z.string().describe("Service ID being assigned to the provider"),
    providerId: z.string().describe("Provider ID (typically ServicePerson ID)"),
    priceOverride: z.number().nonnegative().nullable().default(null).describe("Provider-specific price override. Null means use service default price."),
    durationOverride: z.number().int().positive().nullable().default(null).describe("Provider-specific duration override in minutes. Null means use service default duration."),
    active: z.boolean().default(true).describe("Whether this provider assignment is active"),
});

// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================

/**
 * Schema for creating a new service provider assignment.
 * Omits auto-generated fields.
 */
export const CreateServiceProviderSchema = ServiceProviderSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
});

/**
 * Schema for updating an existing service provider assignment.
 * All fields optional except id (required).
 */
export const UpdateServiceProviderSchema = withoutUpdateDefaults(CreateServiceProviderSchema.partial().safeExtend({
    id: z.string().describe("Unique identifier of the ServiceProvider to update"),
}));

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type ServiceProvider = z.infer<typeof ServiceProviderSchema>;
export type CreateServiceProvider = z.input<typeof CreateServiceProviderSchema>;
export type UpdateServiceProvider = z.input<typeof UpdateServiceProviderSchema>;

// ============================================================================
// QUERY OPTIONS
// ============================================================================

