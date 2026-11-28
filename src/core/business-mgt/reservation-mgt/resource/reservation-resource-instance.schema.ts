import { z } from "zod";
import { BaseModelSchema } from "../../../base.schema";
import { BusinessIntegrationChannelMappingBaseSchema } from "../../../type-definitions";
import { withoutUpdateDefaults } from "../../../utils/update-schema.utils";

/**
 * @fileoverview Reservation resource instance schema definitions.
 * @module business-mgt/reservation-mgt/resource-instance
 */

// ============================================================================
// ENUMS
// ============================================================================

/**
 * Operational status of a physical resource instance.
 *
 * @enum {string}
 */
export enum ResourceInstanceStatus {
    AVAILABLE = "available",
    RESERVED = "reserved",
    OCCUPIED = "occupied",
    MAINTENANCE = "maintenance",
    CLEANING = "cleaning",
    OUT_OF_SERVICE = "out_of_service",
}

// ============================================================================
// RESOURCE INSTANCE SCHEMAS
// ============================================================================

/**
 * Resource instance attribute schema.
 * Stores flexible key/value attributes on physical reservation inventory.
 *
 * @typedef {Object} ResourceInstanceAttribute
 * @property {string} key - Attribute key
 * @property {string} value - Attribute value
 */
export const ResourceInstanceAttributeSchema = z.object({
    key: z.string().describe("Attribute key used by operations or integrations."),
    value: z.string().describe("Attribute value for the instance-specific key."),
});

/**
 * Resource instance channel mapping schema.
 * Maps a physical resource instance to its ID in a connected business integration.
 *
 * @typedef {Object} ResourceInstanceChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider
 * @property {string} externalResourceInstanceId - Physical resource ID in the external system
 */
export const ResourceInstanceChannelMappingSchema = BusinessIntegrationChannelMappingBaseSchema.safeExtend({
    externalResourceInstanceId: z.string().min(1).describe("External physical-resource ID for this integration."),
}).describe("Per-integration external physical-resource ID mapping");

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
export const ResourceInstanceSchema = BaseModelSchema.safeExtend({
    locationId: z.string().nullable().optional().describe("Business location ID where this resource instance is located. Null applies when the instance is not location-specific."),
    resourceId: z.string().describe("Parent resource ID that defines this physical instance."),
    name: z.string().nullable().optional().describe("Instance name/label"),
    code: z.string().nullable().optional().describe("Optional instance code/number"),
    status: z.enum(ResourceInstanceStatus).default(ResourceInstanceStatus.AVAILABLE).describe("Current operational status"),
    isAvailable: z.boolean().default(true).describe("Quick availability toggle for assignment. Must be false when status is not available."),
    attributes: z.array(ResourceInstanceAttributeSchema).nullable().optional().describe("Instance-level attributes"),
    channelMappings: z.array(ResourceInstanceChannelMappingSchema).optional().describe("Per-integration external physical-resource mappings."),
    metadata: z.record(z.string(), z.any()).nullable().optional().describe("Additional structured metadata for the resource instance."),
}).superRefine((data, ctx) => {
    if (data.status !== ResourceInstanceStatus.AVAILABLE && data.isAvailable) {
        ctx.addIssue({
            code: "custom",
            path: ["isAvailable"],
            message: "isAvailable should be false when status is not available",
        });
    }
});

// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================

/**
 * Schema for creating a new resource instance.
 * Omits auto-generated fields.
 */
export const CreateResourceInstanceSchema = ResourceInstanceSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
});

/**
 * Schema for updating an existing resource instance.
 * All fields optional except id; omitted fields are left unchanged.
 */
export const UpdateResourceInstanceSchema = withoutUpdateDefaults(CreateResourceInstanceSchema.partial().safeExtend({
    id: z.string().describe("Unique identifier of the resource instance to update."),
}));

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type ResourceInstanceAttribute = z.infer<typeof ResourceInstanceAttributeSchema>;
export type ResourceInstanceChannelMapping = z.infer<typeof ResourceInstanceChannelMappingSchema>;
export type ResourceInstance = z.infer<typeof ResourceInstanceSchema>;
export type CreateResourceInstance = z.input<typeof CreateResourceInstanceSchema>;
export type UpdateResourceInstance = z.input<typeof UpdateResourceInstanceSchema>;

// ============================================================================
// QUERY OPTIONS
// ============================================================================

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
