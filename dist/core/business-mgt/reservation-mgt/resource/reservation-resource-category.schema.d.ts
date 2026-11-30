import { z } from "zod";
import { ResourceType } from "../../../type-definitions";
/**
 * @fileoverview Reservation resource category schema definitions.
 * @module business-mgt/reservation-mgt/resource-category
 */
/**
 * Resource category channel mapping schema.
 * Maps a reservation resource category to its ID in a connected business integration.
 *
 * @typedef {Object} ResourceCategoryChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider
 * @property {string} externalCategoryId - Category ID in the external system
 */
export declare const ResourceCategoryChannelMappingSchema: z.ZodObject<{
    businessIntegrationConfigurationId: z.ZodString;
    businessIntegrationProvider: z.ZodEnum<typeof import("../../../type-definitions").BusinessIntegrationProvider>;
    externalCategoryId: z.ZodString;
}, z.core.$strip>;
/**
 * Resource category schema.
 * Groups reservation resources by type, location, channel mapping, and display order.
 *
 * @typedef {Object} ResourceCategory
 * @property {string} [locationId] - Business location where the category applies
 * @property {string} name - Category display name
 * @property {string} [description] - Category description
 * @property {ResourceCategoryChannelMapping[]} [channelMappings] - Per-integration category mappings
 * @property {ResourceType} [resourceType] - Optional resource type scope
 * @property {number} [displayOrder] - Display order in category lists
 * @property {boolean} isActive - Whether the category is active
 * @property {Object} [metadata] - Additional category metadata
 * @property {CatalogItemDraftStatus} [draft] - Pending catalog draft change, when one exists
 */
export declare const ResourceCategorySchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../../type-definitions").BusinessIntegrationProvider>;
        externalCategoryId: z.ZodString;
    }, z.core.$strip>>>>;
    resourceType: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof ResourceType>>>;
    displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    draft: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        state: z.ZodEnum<typeof import("../../../type-definitions").CatalogItemDraftState>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Schema for creating a new resource category.
 * Omits auto-generated fields.
 */
export declare const CreateResourceCategorySchema: z.ZodObject<{
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    isActive: z.ZodDefault<z.ZodBoolean>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../../type-definitions").BusinessIntegrationProvider>;
        externalCategoryId: z.ZodString;
    }, z.core.$strip>>>>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    resourceType: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof ResourceType>>>;
    placement: z.ZodOptional<z.ZodObject<{
        placementIntent: z.ZodObject<{
            mode: z.ZodEnum<{
                BEGINNING: "BEGINNING";
                END: "END";
                KEEP_CURRENT: "KEEP_CURRENT";
                BEFORE_ITEM: "BEFORE_ITEM";
                AFTER_ITEM: "AFTER_ITEM";
                ABSOLUTE_INDEX: "ABSOLUTE_INDEX";
            }>;
        }, z.core.$strip>;
        anchorItemId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        absoluteIndex: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
/**
 * Schema for updating an existing resource category.
 * All fields optional except id.
 */
export declare const UpdateResourceCategorySchema: z.ZodObject<import("../../../utils/update-schema.utils").WithoutUpdateDefaults<{
    metadata: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>>;
    description: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    name: z.ZodOptional<z.ZodString>;
    isActive: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    channelMappings: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../../type-definitions").BusinessIntegrationProvider>;
        externalCategoryId: z.ZodString;
    }, z.core.$strip>>>>>;
    locationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    displayOrder: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    resourceType: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof ResourceType>>>>;
    placement: z.ZodOptional<z.ZodOptional<z.ZodObject<{
        placementIntent: z.ZodObject<{
            mode: z.ZodEnum<{
                BEGINNING: "BEGINNING";
                END: "END";
                KEEP_CURRENT: "KEEP_CURRENT";
                BEFORE_ITEM: "BEFORE_ITEM";
                AFTER_ITEM: "AFTER_ITEM";
                ABSOLUTE_INDEX: "ABSOLUTE_INDEX";
            }>;
        }, z.core.$strip>;
        anchorItemId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        absoluteIndex: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>;
    id: z.ZodString;
}>, z.core.$strip>;
export type ResourceCategoryChannelMapping = z.infer<typeof ResourceCategoryChannelMappingSchema>;
export type ResourceCategory = z.infer<typeof ResourceCategorySchema>;
export type CreateResourceCategory = z.input<typeof CreateResourceCategorySchema>;
export type UpdateResourceCategory = z.input<typeof UpdateResourceCategorySchema>;
/**
 * Resource category filter options.
 * @interface ResourceCategoryFilters
 */
export interface ResourceCategoryFilters {
    /** Text search across category name and description */
    search?: string;
    /** Filter by business location ID */
    locationId?: string;
    /** Filter by resource types */
    resourceType?: ResourceType[];
    /** Filter by active status */
    isActive?: boolean;
}
