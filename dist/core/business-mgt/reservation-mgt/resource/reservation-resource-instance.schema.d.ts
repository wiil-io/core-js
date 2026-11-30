import { z } from "zod";
/**
 * @fileoverview Reservation resource instance schema definitions.
 * @module business-mgt/reservation-mgt/resource-instance
 */
/**
 * Operational status of a physical resource instance.
 *
 * @enum {string}
 */
export declare enum ResourceInstanceStatus {
    AVAILABLE = "available",
    RESERVED = "reserved",
    OCCUPIED = "occupied",
    MAINTENANCE = "maintenance",
    CLEANING = "cleaning",
    OUT_OF_SERVICE = "out_of_service"
}
/**
 * Resource instance attribute schema.
 * Stores flexible key/value attributes on physical reservation inventory.
 *
 * @typedef {Object} ResourceInstanceAttribute
 * @property {string} key - Attribute key
 * @property {string} value - Attribute value
 */
export declare const ResourceInstanceAttributeSchema: z.ZodObject<{
    key: z.ZodString;
    value: z.ZodString;
}, z.core.$strip>;
/**
 * Resource instance channel mapping schema.
 * Maps a physical resource instance to its ID in a connected business integration.
 *
 * @typedef {Object} ResourceInstanceChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider
 * @property {string} externalResourceInstanceId - Physical resource ID in the external system
 */
export declare const ResourceInstanceChannelMappingSchema: z.ZodObject<{
    businessIntegrationConfigurationId: z.ZodString;
    businessIntegrationProvider: z.ZodEnum<typeof import("../../../type-definitions").BusinessIntegrationProvider>;
    externalResourceInstanceId: z.ZodString;
}, z.core.$strip>;
/**
 * Resource instance schema.
 * Represents a physical table, room, rental unit, or other reservable unit.
 *
 * @typedef {Object} ResourceInstance
 * @property {string} [locationId] - Business location where the instance is located
 * @property {string} resourceId - Parent resource ID
 * @property {string} [name] - Instance display name
 * @property {string} [code] - Instance code or number
 * @property {ResourceInstanceStatus} status - Current operational status
 * @property {boolean} isAvailable - Whether the instance can be assigned
 * @property {ResourceInstanceAttribute[]} [attributes] - Instance-level attributes
 * @property {ResourceInstanceChannelMapping[]} [channelMappings] - Per-integration physical-resource mappings
 * @property {Object} [metadata] - Additional instance metadata
 */
export declare const ResourceInstanceSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    resourceId: z.ZodString;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    status: z.ZodDefault<z.ZodEnum<typeof ResourceInstanceStatus>>;
    isAvailable: z.ZodDefault<z.ZodBoolean>;
    attributes: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        key: z.ZodString;
        value: z.ZodString;
    }, z.core.$strip>>>>;
    channelMappings: z.ZodOptional<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../../type-definitions").BusinessIntegrationProvider>;
        externalResourceInstanceId: z.ZodString;
    }, z.core.$strip>>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
}, z.core.$strip>;
/**
 * Schema for creating a new resource instance.
 * Omits auto-generated fields.
 */
export declare const CreateResourceInstanceSchema: z.ZodObject<{
    code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    status: z.ZodDefault<z.ZodEnum<typeof ResourceInstanceStatus>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    channelMappings: z.ZodOptional<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../../type-definitions").BusinessIntegrationProvider>;
        externalResourceInstanceId: z.ZodString;
    }, z.core.$strip>>>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    resourceId: z.ZodString;
    isAvailable: z.ZodDefault<z.ZodBoolean>;
    attributes: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        key: z.ZodString;
        value: z.ZodString;
    }, z.core.$strip>>>>;
}, z.core.$strip>;
/**
 * Schema for updating an existing resource instance.
 * All fields optional except id; omitted fields are left unchanged.
 */
export declare const UpdateResourceInstanceSchema: z.ZodObject<import("../../../utils/update-schema.utils").WithoutUpdateDefaults<{
    code: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    status: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof ResourceInstanceStatus>>>;
    metadata: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>>;
    name: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    channelMappings: z.ZodOptional<z.ZodOptional<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../../type-definitions").BusinessIntegrationProvider>;
        externalResourceInstanceId: z.ZodString;
    }, z.core.$strip>>>>;
    locationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    resourceId: z.ZodOptional<z.ZodString>;
    isAvailable: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    attributes: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        key: z.ZodString;
        value: z.ZodString;
    }, z.core.$strip>>>>>;
    id: z.ZodString;
}>, z.core.$strip>;
export type ResourceInstanceAttribute = z.infer<typeof ResourceInstanceAttributeSchema>;
export type ResourceInstanceChannelMapping = z.infer<typeof ResourceInstanceChannelMappingSchema>;
export type ResourceInstance = z.infer<typeof ResourceInstanceSchema>;
export type CreateResourceInstance = z.input<typeof CreateResourceInstanceSchema>;
export type UpdateResourceInstance = z.input<typeof UpdateResourceInstanceSchema>;
/**
 * Resource instance filter options.
 * @interface ResourceInstanceFilters
 */
export interface ResourceInstanceFilters {
    /** Filter by parent resource ID */
    resourceId?: string;
    /** Filter by business location ID */
    locationId?: string;
    /** Filter by operational statuses */
    status?: ResourceInstanceStatus[];
    /** Filter by assignment availability */
    isAvailable?: boolean;
}
