import z from "zod";
import { VariantAxisType } from "../../type-definitions";
/**
 * @fileoverview Variant axis schema definitions for product variant configuration.
 * @module business-mgt/product-variant-axis
 *
 * Variant axes define the dimensions along which products can vary (e.g., Size, Color).
 * Each axis contains a set of values that can be selected when creating product variants.
 */
/**
 * Variant axis value schema.
 * Represents a single selectable value within a variant axis.
 *
 * @typedef {Object} VariantAxisValue
 * @property {string} id - Unique axis value ID
 * @property {string} label - Display label for the value
 * @property {string} [swatchColor] - Hex color code for swatch type
 * @property {string} [imageId] - Image ID for image type
 * @property {number} [numericValue] - Numeric value for numeric type
 * @property {number} sortOrder - Display order within axis
 */
export declare const VariantAxisValueSchema: z.ZodObject<{
    id: z.ZodString;
    label: z.ZodString;
    swatchColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    imageId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    numericValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    sortOrder: z.ZodDefault<z.ZodNumber>;
}, z.core.$strip>;
/**
 * Variant axis channel mapping schema.
 * Maps variant axes to external platform identifiers.
 *
 * @typedef {Object} VariantAxisChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider
 * @property {string} externalAxisId - Axis ID in external platform
 */
export declare const VariantAxisChannelMappingSchema: z.ZodObject<{
    businessIntegrationConfigurationId: z.ZodString;
    businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
    externalAxisId: z.ZodString;
}, z.core.$strip>;
/**
 * Variant axis schema.
 * Defines a dimension along which products can vary (e.g., Size, Color, Material).
 *
 * @typedef {Object} VariantAxis
 * @property {string} name - Axis name (e.g., 'Size', 'Color')
 * @property {VariantAxisType} type - Axis rendering type
 * @property {Array} values - Available values for this axis
 * @property {boolean} isActive - Whether axis is active
 * @property {Array} [channelMappings] - Per-channel external axis ID mappings
 * @property {Object} [draft] - Pending working-draft change, if any
 */
export declare const VariantAxisSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    name: z.ZodString;
    type: z.ZodEnum<typeof VariantAxisType>;
    values: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        swatchColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        imageId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        numericValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        sortOrder: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalAxisId: z.ZodString;
    }, z.core.$strip>>>>;
    draft: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        state: z.ZodEnum<typeof import("../../type-definitions").CatalogItemDraftState>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Schema for creating a new variant axis.
 * Omits auto-generated fields and draft status.
 */
export declare const CreateVariantAxisSchema: z.ZodObject<{
    type: z.ZodEnum<typeof VariantAxisType>;
    values: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        swatchColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        imageId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        numericValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        sortOrder: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>;
    name: z.ZodString;
    isActive: z.ZodDefault<z.ZodBoolean>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalAxisId: z.ZodString;
    }, z.core.$strip>>>>;
}, z.core.$strip>;
/**
 * Schema for updating an existing variant axis.
 * All fields optional except id (required).
 */
export declare const UpdateVariantAxisSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    type: z.ZodOptional<z.ZodEnum<typeof VariantAxisType>>;
    values: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        swatchColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        imageId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        numericValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        sortOrder: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>>;
    name: z.ZodOptional<z.ZodString>;
    isActive: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    channelMappings: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalAxisId: z.ZodString;
    }, z.core.$strip>>>>>;
    id: z.ZodString;
}>, z.core.$strip>;
export type VariantAxisValue = z.infer<typeof VariantAxisValueSchema>;
export type VariantAxisChannelMapping = z.infer<typeof VariantAxisChannelMappingSchema>;
export type VariantAxis = z.infer<typeof VariantAxisSchema>;
export type CreateVariantAxis = z.input<typeof CreateVariantAxisSchema>;
export type UpdateVariantAxis = z.input<typeof UpdateVariantAxisSchema>;
/**
 * Variant axis filter options.
 * @interface VariantAxisFilters
 */
export interface VariantAxisFilters {
    /** Text search across axis name */
    search?: string;
    /** Filter by axis type */
    type?: VariantAxisType;
    /** Filter by active status */
    isActive?: boolean;
}
