import z from "zod";
import { InventoryUnit } from "../../type-definitions";
/**
 * @fileoverview Product variant schema definitions for SKU-level variants.
 * @module business-mgt/product-variant
 *
 * Product variants represent individual SKU-level items with axis value selections
 * (e.g., size, color). Identifiers, inventory, and physical properties live on the
 * variant; pricing can override the parent product.
 */
/**
 * Product variant channel mapping schema.
 * Maps variants to external platform identifiers for multi-channel synchronization.
 *
 * @typedef {Object} ProductVariantChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider
 * @property {string} externalVariantId - Variant ID in external platform
 * @property {string} [externalProductId] - Parent product ID in external platform
 * @property {string} [externalInventoryItemId] - Inventory item ID in external platform
 */
export declare const ProductVariantChannelMappingSchema: z.ZodObject<{
    businessIntegrationConfigurationId: z.ZodString;
    businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
    externalVariantId: z.ZodString;
    externalProductId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    externalInventoryItemId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
/**
 * Variant dimensions schema.
 * Physical length, width, and height for a product variant.
 */
export declare const ProductVariantDimensionsSchema: z.ZodObject<{
    length: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    unit: z.ZodDefault<z.ZodEnum<{
        cm: "cm";
        inches: "inches";
    }>>;
}, z.core.$strip>;
/**
 * Product variant schema.
 * Represents an individual SKU-level variant with axis value selections.
 *
 * @typedef {Object} ProductVariant
 * @property {string} productId - Parent product ID
 * @property {Object} axisValues - Map of axisId to selected valueId
 * @property {string} [sku] - Stock Keeping Unit identifier
 * @property {string} [barcode] - Product barcode
 * @property {string} [partNumber] - Manufacturer part number
 * @property {string} [globalTradeItemNumber] - GTIN identifier
 * @property {number} [price] - Variant price (overrides parent)
 * @property {number} [cost] - Variant cost
 * @property {number} [compareAtPrice] - Compare-at price for sale displays
 * @property {number} [stockQuantity] - Variant stock quantity
 * @property {number} [lowStockThreshold] - Low stock alert threshold
 * @property {string} [unitDefinitionId] - Inventory unit definition reference
 * @property {string} [inventoryUnit] - Inventory unit type
 * @property {number} [weight] - Variant weight
 * @property {Object} [dimensions] - Variant dimensions
 * @property {string} [imageId] - Primary variant image ID
 * @property {Array} [imageIds] - Variant gallery image IDs
 * @property {Array} [channelMappings] - Per-channel external variant ID mappings
 * @property {boolean} isActive - Whether variant is available for sale
 * @property {boolean} isDefault - Whether this is the default variant
 * @property {number} [orderCount] - Total orders for this variant (all time)
 * @property {number} [recentOrderCount] - Orders in last 30 days
 * @property {number} [lastOrderedAt] - Unix timestamp of last order
 * @property {Object} [metadata] - Additional metadata
 * @property {Object} [draft] - Pending working-draft change, if any
 */
export declare const ProductVariantSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    productId: z.ZodString;
    axisValues: z.ZodRecord<z.ZodString, z.ZodString>;
    sku: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    barcode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    partNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    globalTradeItemNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    price: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    cost: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    compareAtPrice: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    stockQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    lowStockThreshold: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    unitDefinitionId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    inventoryUnit: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof InventoryUnit>>>;
    weight: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    dimensions: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        length: z.ZodNumber;
        width: z.ZodNumber;
        height: z.ZodNumber;
        unit: z.ZodDefault<z.ZodEnum<{
            cm: "cm";
            inches: "inches";
        }>>;
    }, z.core.$strip>>>;
    imageId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    imageIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalVariantId: z.ZodString;
        externalProductId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        externalInventoryItemId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    isDefault: z.ZodDefault<z.ZodBoolean>;
    orderCount: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    recentOrderCount: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    lastOrderedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    draft: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        state: z.ZodEnum<typeof import("../../type-definitions").CatalogItemDraftState>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Schema for creating a new product variant.
 * Omits auto-generated fields, draft status, and analytics (read model only).
 */
export declare const CreateProductVariantSchema: z.ZodObject<{
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    isDefault: z.ZodDefault<z.ZodBoolean>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalVariantId: z.ZodString;
        externalProductId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        externalInventoryItemId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>>;
    productId: z.ZodString;
    price: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    axisValues: z.ZodRecord<z.ZodString, z.ZodString>;
    sku: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    barcode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    partNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    globalTradeItemNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    cost: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    compareAtPrice: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    stockQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    lowStockThreshold: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    unitDefinitionId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    inventoryUnit: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof InventoryUnit>>>;
    weight: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    dimensions: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        length: z.ZodNumber;
        width: z.ZodNumber;
        height: z.ZodNumber;
        unit: z.ZodDefault<z.ZodEnum<{
            cm: "cm";
            inches: "inches";
        }>>;
    }, z.core.$strip>>>;
    imageId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    imageIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
}, z.core.$strip>;
/**
 * Schema for updating an existing product variant.
 * All fields optional except id (required).
 */
export declare const UpdateProductVariantSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    metadata: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>>;
    isDefault: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    isActive: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    channelMappings: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalVariantId: z.ZodString;
        externalProductId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        externalInventoryItemId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>>>;
    productId: z.ZodOptional<z.ZodString>;
    price: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    axisValues: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    sku: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    barcode: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    partNumber: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    globalTradeItemNumber: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    cost: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    compareAtPrice: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    stockQuantity: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    lowStockThreshold: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    unitDefinitionId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    inventoryUnit: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof InventoryUnit>>>>;
    weight: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    dimensions: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodObject<{
        length: z.ZodNumber;
        width: z.ZodNumber;
        height: z.ZodNumber;
        unit: z.ZodDefault<z.ZodEnum<{
            cm: "cm";
            inches: "inches";
        }>>;
    }, z.core.$strip>>>>;
    imageId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    imageIds: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>>;
    id: z.ZodString;
}>, z.core.$strip>;
export type ProductVariantChannelMapping = z.infer<typeof ProductVariantChannelMappingSchema>;
export type ProductVariantDimensions = z.infer<typeof ProductVariantDimensionsSchema>;
export type ProductVariant = z.infer<typeof ProductVariantSchema>;
export type CreateProductVariant = z.input<typeof CreateProductVariantSchema>;
export type UpdateProductVariant = z.input<typeof UpdateProductVariantSchema>;
