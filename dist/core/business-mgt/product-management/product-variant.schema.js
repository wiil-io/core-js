"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateProductVariantSchema = exports.CreateProductVariantSchema = exports.ProductVariantSchema = exports.ProductVariantDimensionsSchema = exports.ProductVariantChannelMappingSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const base_schema_1 = require("../../base.schema");
const type_definitions_1 = require("../../type-definitions");
const update_schema_utils_1 = require("../../utils/update-schema.utils");
/**
 * @fileoverview Product variant schema definitions for SKU-level variants.
 * @module business-mgt/product-variant
 *
 * Product variants represent individual SKU-level items with axis value selections
 * (e.g., size, color). Identifiers, inventory, and physical properties live on the
 * variant; pricing can override the parent product.
 */
// ============================================================================
// VARIANT CHANNEL MAPPING SCHEMA
// ============================================================================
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
exports.ProductVariantChannelMappingSchema = type_definitions_1.BusinessIntegrationChannelMappingBaseSchema.safeExtend({
    externalVariantId: zod_1.default.string().describe("External variant ID for this specific channel"),
    externalProductId: zod_1.default.string().nullable().optional().describe("Optional external parent product ID in this channel"),
    externalInventoryItemId: zod_1.default.string().nullable().optional().describe("Optional external inventory-item ID associated with this channel variant"),
}).describe("Per-channel external variant ID mapping");
// ============================================================================
// PRODUCT VARIANT SCHEMA
// Individual SKU-level variants with axis value selections
// ============================================================================
/**
 * Variant dimensions schema.
 * Physical length, width, and height for a product variant.
 */
exports.ProductVariantDimensionsSchema = zod_1.default.object({
    length: zod_1.default.number().positive().describe("Length dimension"),
    width: zod_1.default.number().positive().describe("Width dimension"),
    height: zod_1.default.number().positive().describe("Height dimension"),
    unit: zod_1.default.enum(['inches', 'cm']).default('inches').describe("Measurement unit"),
}).describe("Physical length, width, and height for a product variant");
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
exports.ProductVariantSchema = base_schema_1.BaseModelSchema.safeExtend({
    productId: zod_1.default.string().describe("Parent product ID"),
    // Axis value selections (e.g., { "axis_size": "value_large", "axis_color": "value_red" })
    axisValues: zod_1.default.record(zod_1.default.string(), zod_1.default.string()).describe("Map of axisId to selected valueId"),
    // Identifiers and pricing (null price = inherit from parent product)
    sku: zod_1.default.string().nullable().optional().describe("Stock Keeping Unit identifier"),
    barcode: zod_1.default.string().nullable().optional().describe("Product barcode (EAN-13, UPC-A, etc.)"),
    partNumber: zod_1.default.string().nullable().optional().describe("Manufacturer part number"),
    globalTradeItemNumber: zod_1.default.string().nullable().optional().describe("Global Trade Item Number (GTIN)"),
    price: zod_1.default.number().nonnegative().nullable().optional().describe("Variant price"),
    cost: zod_1.default.number().nonnegative().nullable().optional().describe("Variant cost"),
    compareAtPrice: zod_1.default.number().nonnegative().nullable().optional().describe("Variant compare-at price"),
    // Inventory (variant-level tracking)
    stockQuantity: zod_1.default.number().int().nonnegative().nullable().optional().describe("Variant stock quantity"),
    lowStockThreshold: zod_1.default.number().int().nonnegative().nullable().optional().describe("Variant low stock threshold"),
    unitDefinitionId: zod_1.default.string().nullable().optional().describe("Optional inventory unit definition snapshot pointer for this variant"),
    inventoryUnit: zod_1.default.enum(type_definitions_1.InventoryUnit).nullable().optional().describe("Inventory unit for this variant"),
    // Physical attributes
    weight: zod_1.default.number().positive().nullable().optional().describe("Variant weight for shipping calculations"),
    dimensions: exports.ProductVariantDimensionsSchema.nullable().optional().describe("Variant dimensions for shipping cost estimation"),
    // Media
    imageId: zod_1.default.string().nullable().optional().describe("Primary variant image ID"),
    imageIds: zod_1.default.array(zod_1.default.string()).nullable().optional().describe("Variant gallery image IDs"),
    channelMappings: zod_1.default.array(exports.ProductVariantChannelMappingSchema).nullable().optional().describe("Per-channel external variant ID mappings"),
    // Status
    isActive: zod_1.default.boolean().default(true).describe("Whether this variant is available for sale"),
    isDefault: zod_1.default.boolean().default(false).describe("Whether this is the default variant for the product"),
    // Ordering analytics
    orderCount: zod_1.default.number().int().nonnegative().nullable().optional().describe("Total orders for this variant (all time)"),
    recentOrderCount: zod_1.default.number().int().nonnegative().nullable().optional().describe("Orders for this variant in the last 30 days"),
    lastOrderedAt: zod_1.default.number().int().positive().nullable().optional().describe("Unix timestamp of the last order for this variant"),
    metadata: zod_1.default.record(zod_1.default.string(), zod_1.default.any()).nullable().optional().describe("Additional metadata for product variant-specific extensions and integrations"),
    draft: type_definitions_1.CatalogItemDraftStatusSchema.nullable().optional().describe("Pending change of the working draft; absent when the variant has none"),
});
// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================
/**
 * Schema for creating a new product variant.
 * Omits auto-generated fields, draft status, and analytics (read model only).
 */
exports.CreateProductVariantSchema = exports.ProductVariantSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    draft: true,
    // Omit analytics fields (read model only)
    orderCount: true,
    recentOrderCount: true,
    lastOrderedAt: true,
});
/**
 * Schema for updating an existing product variant.
 * All fields optional except id (required).
 */
exports.UpdateProductVariantSchema = (0, update_schema_utils_1.withoutUpdateDefaults)(exports.CreateProductVariantSchema.partial().safeExtend({
    id: zod_1.default.string().describe("Unique identifier of the ProductVariant to update"),
}));
