import { z } from "zod";
import { BaseModelSchema } from "../../../base.schema";
import { CreateDisplayOrderPlacementSchema } from "../../../type-definitions/display-order";
import {
    BusinessIntegrationChannelMappingBaseSchema,
    CatalogItemDraftStatusSchema,
    ResourceType,
} from "../../../type-definitions";
import { withoutUpdateDefaults } from "../../../utils/update-schema.utils";

/**
 * @fileoverview Reservation resource category schema definitions.
 * @module business-mgt/reservation-mgt/resource-category
 */

// ============================================================================
// CHANNEL MAPPING SCHEMAS
// ============================================================================

/**
 * Resource category channel mapping schema.
 * Maps a reservation resource category to its ID in a connected business integration.
 *
 * @typedef {Object} ResourceCategoryChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider
 * @property {string} externalCategoryId - Category ID in the external system
 */
export const ResourceCategoryChannelMappingSchema = BusinessIntegrationChannelMappingBaseSchema.safeExtend({
    externalCategoryId: z.string().describe("External category ID for this specific integration."),
}).describe("Per-integration external resource category ID mapping");

// ============================================================================
// RESOURCE CATEGORY SCHEMA
// ============================================================================

/**
 * Resource category fields shared by the read model and the create/update payloads.
 */
const ResourceCategoryFieldsSchema = BaseModelSchema.safeExtend({
    locationId: z.string().nullable().optional().describe("Business location ID where this resource category applies. Null applies across locations."),
    name: z.string().min(1, "Category name is required").describe("Display name for the reservation resource category."),
    description: z.string().nullable().optional().describe("Customer or staff-facing description of this resource category."),
    channelMappings: z.array(ResourceCategoryChannelMappingSchema).nullable().optional().describe("Per-integration resource category ID mappings."),
    resourceType: z.enum(ResourceType).nullable().optional().describe("Optional resource type scope for this category."),
    displayOrder: z.number().int().nullable().optional().describe("Numeric display order for category lists. Lower numbers appear first."),
    isActive: z.boolean().default(true).describe("Whether this resource category is active and available for assignment."),
    metadata: z.record(z.string(), z.any()).nullable().optional().describe("Additional structured metadata for resource category integrations."),
});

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
export const ResourceCategorySchema = ResourceCategoryFieldsSchema.safeExtend({
    draft: CatalogItemDraftStatusSchema.nullable().optional().describe("Pending change of the working catalog draft; absent when the category has none."),
});

// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================

/**
 * Schema for creating a new resource category.
 * Omits auto-generated fields.
 */
export const CreateResourceCategorySchema = ResourceCategoryFieldsSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
}).safeExtend({
    placement: CreateDisplayOrderPlacementSchema.optional().describe("Optional placement for display ordering."),
});

/**
 * Schema for updating an existing resource category.
 * All fields optional except id.
 */
export const UpdateResourceCategorySchema = withoutUpdateDefaults(CreateResourceCategorySchema.partial().safeExtend({
    id: z.string().describe("Unique identifier of the resource category to update."),
}));

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type ResourceCategoryChannelMapping = z.infer<typeof ResourceCategoryChannelMappingSchema>;
export type ResourceCategory = z.infer<typeof ResourceCategorySchema>;
export type CreateResourceCategory = z.input<typeof CreateResourceCategorySchema>;
export type UpdateResourceCategory = z.input<typeof UpdateResourceCategorySchema>;

// ============================================================================
// QUERY OPTIONS
// ============================================================================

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
