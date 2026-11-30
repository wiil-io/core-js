import z from "zod";
/**
 * @fileoverview Service Provider join schema for service-to-provider assignments.
 * @module business-mgt/service-provider
 *
 * Many-to-many relationship between services and providers with per-provider overrides.
 */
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
export declare const ServiceProviderSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    serviceId: z.ZodString;
    providerId: z.ZodString;
    priceOverride: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    durationOverride: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    active: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>;
/**
 * Schema for creating a new service provider assignment.
 * Omits auto-generated fields.
 */
export declare const CreateServiceProviderSchema: z.ZodObject<{
    active: z.ZodDefault<z.ZodBoolean>;
    providerId: z.ZodString;
    serviceId: z.ZodString;
    priceOverride: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    durationOverride: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
}, z.core.$strip>;
/**
 * Schema for updating an existing service provider assignment.
 * All fields optional except id (required).
 */
export declare const UpdateServiceProviderSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    active: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    providerId: z.ZodOptional<z.ZodString>;
    serviceId: z.ZodOptional<z.ZodString>;
    priceOverride: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodNumber>>>;
    durationOverride: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodNumber>>>;
    id: z.ZodString;
}>, z.core.$strip>;
export type ServiceProvider = z.infer<typeof ServiceProviderSchema>;
export type CreateServiceProvider = z.input<typeof CreateServiceProviderSchema>;
export type UpdateServiceProvider = z.input<typeof UpdateServiceProviderSchema>;
