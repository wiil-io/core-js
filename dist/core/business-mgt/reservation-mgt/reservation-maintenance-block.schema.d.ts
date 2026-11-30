import { z } from "zod";
/**
 * @fileoverview Reservation maintenance block schema definitions.
 * @module business-mgt/reservation-mgt/maintenance-block
 */
/**
 * Maintenance block channel mapping schema.
 * Maps a maintenance block to its resource-block ID in a connected business integration.
 *
 * @typedef {Object} MaintenanceBlockChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider
 * @property {string} externalMaintenanceBlockId - Maintenance or resource-block ID in the external system
 */
export declare const MaintenanceBlockChannelMappingSchema: z.ZodObject<{
    businessIntegrationConfigurationId: z.ZodString;
    businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
    externalMaintenanceBlockId: z.ZodString;
}, z.core.$strip>;
/**
 * Maintenance block schema.
 * Represents a time period when a reservable resource instance is unavailable.
 *
 * @typedef {Object} MaintenanceBlock
 * @property {string} [locationId] - Business location where maintenance applies
 * @property {string} resourceInstanceId - Physical resource instance under maintenance
 * @property {number} startDate - Maintenance block start as Unix epoch seconds
 * @property {number} endDate - Maintenance block end as Unix epoch seconds
 * @property {string} [reason] - Operational reason for the maintenance block
 * @property {MaintenanceBlockChannelMapping[]} [channelMappings] - Per-integration resource-block mappings
 */
export declare const MaintenanceBlockSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    resourceInstanceId: z.ZodString;
    startDate: z.ZodNumber;
    endDate: z.ZodNumber;
    reason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    channelMappings: z.ZodOptional<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalMaintenanceBlockId: z.ZodString;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Schema for creating a new maintenance block.
 * Omits auto-generated fields.
 */
export declare const CreateMaintenanceBlockSchema: z.ZodObject<{
    reason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    channelMappings: z.ZodOptional<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalMaintenanceBlockId: z.ZodString;
    }, z.core.$strip>>>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    resourceInstanceId: z.ZodString;
    startDate: z.ZodNumber;
    endDate: z.ZodNumber;
}, z.core.$strip>;
/**
 * Schema for updating an existing maintenance block.
 * All fields optional except id.
 */
export declare const UpdateMaintenanceBlockSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    reason: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    channelMappings: z.ZodOptional<z.ZodOptional<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalMaintenanceBlockId: z.ZodString;
    }, z.core.$strip>>>>;
    locationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    resourceInstanceId: z.ZodOptional<z.ZodString>;
    startDate: z.ZodOptional<z.ZodNumber>;
    endDate: z.ZodOptional<z.ZodNumber>;
    id: z.ZodString;
}>, z.core.$strip>;
export type MaintenanceBlockChannelMapping = z.infer<typeof MaintenanceBlockChannelMappingSchema>;
export type MaintenanceBlock = z.infer<typeof MaintenanceBlockSchema>;
export type CreateMaintenanceBlock = z.input<typeof CreateMaintenanceBlockSchema>;
export type UpdateMaintenanceBlock = z.input<typeof UpdateMaintenanceBlockSchema>;
