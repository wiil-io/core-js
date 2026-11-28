import z from "zod";
import { BusinessProductSchema } from "./product-config.schema";
import { ProductVariantSchema } from "./product-variant.schema";
import { StockStatus } from "../../type-definitions";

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
export const ProductVariantDisplaySchema = ProductVariantSchema.safeExtend({
    stockStatus: z.enum(StockStatus).describe("Resolved stock status based on inventory tracking settings and current stock quantity. Used for UI indicators (in_stock, low_stock, out_of_stock, discontinued)."),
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
export const ProductDisplaySchema = BusinessProductSchema.safeExtend({
    variants: z.array(ProductVariantDisplaySchema).min(1, "Every product must have at least one variant").describe("Product variants with resolved stock status. Minimum one variant required per product."),
    priceRange: z.object({
        min: z.number().nonnegative().describe("Minimum price across all active variants"),
        max: z.number().nonnegative().describe("Maximum price across all active variants"),
    }).nullable().optional().describe("Computed min/max price range across all active variants. Null if no variants have pricing."),
    isVariantSelectable: z.boolean().default(true).describe("Whether this product requires variant selection in UI. False for single-variant products."),
}).describe("Product with variants and computed price range for catalog display");

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type ProductVariantDisplay = z.infer<typeof ProductVariantDisplaySchema>;
export type ProductDisplay = z.infer<typeof ProductDisplaySchema>;
