"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductDisplaySchema = exports.ProductVariantDisplaySchema = void 0;
const zod_1 = __importDefault(require("zod"));
const product_config_schema_1 = require("./product-config.schema");
const product_variant_schema_1 = require("./product-variant.schema");
const type_definitions_1 = require("../../type-definitions");
/**
 * @fileoverview Product display schema definitions for catalog rendering.
 * @module business-mgt/product-display
 *
 * These schemas are read-optimized and denormalized for efficient UI rendering.
 * They include resolved data like stock status and computed price ranges, and
 * are the public projection of the upstream product view.
 */
// ============================================================================
// PRODUCT VARIANT DISPLAY SCHEMA
// Extended variant with resolved stock status for catalog display
// ============================================================================
/**
 * Product variant display schema.
 * Extends base variant with computed stock status for UI rendering.
 *
 * @typedef {Object} ProductVariantDisplay
 * @property {string} stockStatus - Resolved stock status (in_stock, low_stock, out_of_stock, discontinued)
 */
exports.ProductVariantDisplaySchema = product_variant_schema_1.ProductVariantSchema.safeExtend({
    stockStatus: zod_1.default.enum(type_definitions_1.StockStatus).describe("Resolved stock status based on inventory tracking settings and current stock quantity. Used for UI indicators (in_stock, low_stock, out_of_stock, discontinued)."),
}).describe("Product variant with resolved stock status for catalog display");
// ============================================================================
// PRODUCT DISPLAY SCHEMA
// Extended product with variants and computed price range
// ============================================================================
/**
 * Product display schema.
 * Extends base product with variants array and computed price range.
 *
 * @typedef {Object} ProductDisplay
 * @property {Array} variants - Product variants with stock status
 * @property {Object} [priceRange] - Min/max price across all variants
 * @property {boolean} isVariantSelectable - Whether product uses variant selection
 */
exports.ProductDisplaySchema = product_config_schema_1.BusinessProductSchema.safeExtend({
    variants: zod_1.default.array(exports.ProductVariantDisplaySchema).min(1, "Every product must have at least one variant").describe("Product variants with resolved stock status. Minimum one variant required per product."),
    priceRange: zod_1.default.object({
        min: zod_1.default.number().nonnegative().describe("Minimum price across all active variants"),
        max: zod_1.default.number().nonnegative().describe("Maximum price across all active variants"),
    }).nullable().optional().describe("Computed min/max price range across all active variants. Null if no variants have pricing."),
    isVariantSelectable: zod_1.default.boolean().default(true).describe("Whether this product requires variant selection in UI. False for single-variant products."),
}).describe("Product with variants and computed price range for catalog display");
