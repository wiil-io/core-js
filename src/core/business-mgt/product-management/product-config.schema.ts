import z from "zod";
import { BaseModelSchema } from "../../base.schema";
import { CreateDisplayOrderPlacementSchema } from "../../type-definitions/display-order";
import {
    BusinessIntegrationChannelMappingBaseSchema,
    CatalogItemDraftStatusSchema,
} from "../../type-definitions";
import { CreateProductVariantSchema } from "./product-variant.schema";
import { withoutUpdateDefaults } from "../../utils/update-schema.utils";

/**
 * @fileoverview Product configuration schema definitions for business management.
 * @module business-mgt/product-config
 *
 * Includes categories, products, attribute values, and channel mappings
 * for multi-platform product catalog management. SKU-level identifiers,
 * stock, and physical attributes live on product variants.
 */

// ============================================================================
// ENUMS
// ============================================================================

/**
 * Category location scope.
 * Determines whether category is inherited across locations or local.
 *
 * @enum {string}
 */
export enum CategoryLocationScope {
    /** Category is inherited from parent organization */
    INHERITED = "inherited",
    /** Category is local to specific location */
    LOCAL = "local",
}

/**
 * Barcode format types.
 * Supported barcode formats for product identifiers.
 *
 * @enum {string}
 */
export enum BarcodeFormat {
    UPC_A = "UPC_A",
    UPC_E = "UPC_E",
    EAN_13 = "EAN_13",
    EAN_8 = "EAN_8",
    CODE_128 = "CODE_128",
    CODE_39 = "CODE_39",
    ITF_14 = "ITF_14",
    QR = "QR",
}

// ============================================================================
// ATTRIBUTE BINDING AND VALUE SCHEMAS
// ============================================================================

/**
 * Category attribute binding schema.
 * Links categories to attribute definitions with category-specific settings.
 *
 * @typedef {Object} CategoryAttributeBinding
 * @property {string} attributeDefId - Reference to AttributeDef.id
 * @property {boolean} required - Whether attribute is required for products
 * @property {number} displayOrder - Display order for this attribute
 */
export const CategoryAttributeBindingSchema = z.object({
    attributeDefId: z.string().describe("Reference to AttributeDef.id. Links category to organization-level attribute definition."),
    required: z.boolean().default(false).describe("Whether this attribute is required for products in this category."),
    displayOrder: z.number().int().default(0).describe("Display order for this attribute in the category. Lower numbers appear first."),
}).describe("Category-to-attribute binding with category-specific settings");

/**
 * Product attribute value schema.
 * Stores actual attribute values for products.
 *
 * @typedef {Object} ProductAttributeValue
 * @property {string} attributeDefId - Reference to AttributeDef.id
 * @property {string|number|boolean} value - Attribute value
 */
export const ProductAttributeValueSchema = z.object({
    attributeDefId: z.string().describe("Reference to AttributeDef.id. Links value to attribute definition for validation."),
    value: z.union([z.string(), z.number(), z.boolean()]).describe("Attribute value. Type must match AttributeDef.type."),
}).describe("Product attribute value referencing a category attribute definition");

// ============================================================================
// CHANNEL MAPPING SCHEMAS
// ============================================================================

/**
 * Product category channel mapping schema.
 * Maps categories to external platform identifiers.
 *
 * @typedef {Object} ProductCategoryChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider
 * @property {string} externalCategoryId - External category ID
 */
export const ProductCategoryChannelMappingSchema = BusinessIntegrationChannelMappingBaseSchema.safeExtend({
    externalCategoryId: z.string().describe("External category ID for this specific channel. Used for synchronization."),
}).describe("Per-channel external category ID mapping");

/**
 * Product channel mapping schema.
 * Maps products to external platform identifiers.
 *
 * @typedef {Object} ProductChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider
 * @property {string} externalProductId - External product ID
 * @property {string} [externalCategoryId] - External category ID in channel
 */
export const ProductChannelMappingSchema = BusinessIntegrationChannelMappingBaseSchema.safeExtend({
    externalProductId: z.string().describe("External product ID for this specific channel. Used for order reconciliation."),
    externalCategoryId: z.string().nullable().optional().describe("External category ID in this channel, if needed for sync payloads."),
}).describe("Per-channel external product ID mapping");

// ============================================================================
// PRODUCT CATEGORY SCHEMA
// ============================================================================

/**
 * Product category schema.
 *
 * @typedef {Object} ProductCategory
 * @property {string} [parentId] - Parent category ID for nested hierarchy
 * @property {string} name - Category name
 * @property {string} [slug] - URL-friendly slug
 * @property {string} [description] - Category description
 * @property {Array} [channelMappings] - Per-channel category ID mappings
 * @property {string} [iconId] - Icon image ID
 * @property {string} [heroImageId] - Hero/banner image ID
 * @property {number} [displayOrder] - Display order in catalog
 * @property {boolean} isDefault - Whether this is the default category
 * @property {Array} [attributeBindings] - Attribute bindings for products
 * @property {Array} [defaultAxisIds] - Default variant axis IDs
 * @property {Array} [defaultChannelIds] - Default channel IDs
 * @property {string} [taxClassId] - Tax class ID
 * @property {number} [targetMargin] - Target profit margin (0-1)
 * @property {boolean} [ageRestricted] - Whether products are age-restricted
 * @property {boolean} [requireImage] - Whether products must have an image
 * @property {CategoryLocationScope} [locationScope] - Location inheritance scope
 * @property {Object} [metadata] - Additional metadata
 * @property {Object} [draft] - Pending working-draft change, if any
 */
export const ProductCategorySchema = BaseModelSchema.safeExtend({
    parentId: z.string().nullable().optional().describe("Parent category ID for nested hierarchy. Null for root categories."),
    name: z.string().trim().min(1, "Category name is required").describe("Category name for product organization (e.g., Electronics, Clothing). Used by AI Powered Services when presenting product options."),
    slug: z.string().min(1).nullable().optional().describe("URL-friendly slug for the category. Used for SEO and deep linking."),
    description: z.string().nullable().optional().describe("Category description providing context about products included. Helps customers navigate the catalog."),
    channelMappings: z.array(ProductCategoryChannelMappingSchema).nullable().optional().describe("Per-channel category ID mappings for external platform synchronization."),

    // Media
    iconId: z.string().nullable().optional().describe("Icon image ID for category. Used in navigation menus and category lists."),
    heroImageId: z.string().nullable().optional().describe("Hero/banner image ID for category. Used on category landing pages."),

    // Display
    displayOrder: z.number().int().nullable().optional().describe("Numeric order for category display in catalog. Lower numbers appear first."),
    isDefault: z.boolean().default(false).describe("Whether this is the default category for uncategorized products."),

    // Attribute Bindings
    attributeBindings: z.array(CategoryAttributeBindingSchema).nullable().optional().describe("Attribute bindings defining which attributes apply to products in this category."),

    // Default Axes
    defaultAxisIds: z.array(z.string()).nullable().optional().describe("Default variant axis IDs for products in this category (e.g., Size, Color)."),

    // Distribution
    defaultChannelIds: z.array(z.string()).nullable().optional().describe("Default channel IDs for products in this category. Products inherit these channels."),

    // Tax & Margin
    taxClassId: z.string().nullable().optional().describe("Tax class ID for products in this category. Determines tax calculation rules."),
    targetMargin: z.number().min(0).max(1).nullable().optional().describe("Target profit margin (0-1) for products in this category. Used for pricing guidance."),

    // Business Rules
    ageRestricted: z.boolean().nullable().optional().describe("Whether products in this category are age-restricted. Triggers age verification."),
    requireImage: z.boolean().nullable().optional().describe("Whether products in this category must have an image before publishing."),

    // Location Scope
    locationScope: z.enum(CategoryLocationScope).nullable().optional().describe("Whether category is inherited across locations or local to specific location."),

    metadata: z.record(z.string(), z.any()).nullable().optional().describe("Additional metadata for product category-specific extensions and integrations."),
    draft: CatalogItemDraftStatusSchema.nullable().optional().describe("Pending change of the working draft; absent when the category has none."),
});

// ============================================================================
// BUSINESS PRODUCT SCHEMA
// ============================================================================

/**
 * Business product schema.
 *
 * @typedef {Object} BusinessProduct
 * @property {Array} [channelMappings] - Per-channel product ID mappings
 * @property {string} name - Product name
 * @property {string} [description] - Product description
 * @property {string} [imageUrl] - Public image URL
 * @property {Array} [imageUrls] - Product gallery image URLs
 * @property {Array} [tags] - Product tags for search and filtering
 * @property {number} price - Product price
 * @property {number} [cost] - Cost of goods
 * @property {number} [compareAtPrice] - Original price for sale display
 * @property {string} [skuPattern] - SKU template for variant generation
 * @property {BarcodeFormat} [barcodeFormat] - Barcode format
 * @property {boolean} [isAlcoholic] - Whether product is alcoholic
 * @property {boolean} requiresAmount - Whether the amount is entered at the time of sale
 * @property {string} categoryId - Category ID
 * @property {Object} [category] - Resolved product category
 * @property {string} [brand] - Product brand name
 * @property {string} [brandId] - Product brand ID
 * @property {boolean} trackInventory - Whether to track inventory
 * @property {number} [stockedAt] - Unix timestamp when stock was last updated
 * @property {number} [reorderPoint] - Inventory threshold for replenishment
 * @property {number} [leadTime] - Supplier lead time in days
 * @property {string} [supplierId] - Preferred supplier ID
 * @property {string} [shippingClassId] - Shipping class ID
 * @property {string} [HSCode] - Harmonized System Code
 * @property {Array} [attributes] - Product attribute values
 * @property {Array} [taxRuleIds] - Tax rule IDs
 * @property {boolean} isActive - Whether product is available for sale
 * @property {number} [displayOrder] - Display order in category
 * @property {Object} [metadata] - Additional metadata
 * @property {Object} [draft] - Pending working-draft change, if any
 */
export const BusinessProductSchema = BaseModelSchema.safeExtend({
    channelMappings: z.array(ProductChannelMappingSchema).nullable().optional().describe("Per-channel product ID mappings for external platform synchronization."),
    name: z.string().min(1, "Product name is required").describe("Display name of the product shown to customers. Used by AI Powered Services in order conversations."),
    description: z.string().nullable().optional().describe("Detailed product description including features and benefits. Enables AI-powered recommendations."),
    imageUrl: z.url().nullable().optional().describe("Public image URL for the product. Primary image shown in catalog and search results."),
    imageUrls: z.array(z.url()).nullable().optional().describe("Public image URLs for the product gallery. Additional images for product detail page."),
    tags: z.array(z.string()).nullable().optional().describe("List of product tags for search and filtering. Enables faceted navigation."),

    // Pricing
    price: z.number().nonnegative().describe("Base price for this product in the account's currency. Variants without their own price inherit it."),
    cost: z.number().nonnegative().nullable().optional().describe("Cost of goods for margin calculation. Used for profitability reporting."),
    compareAtPrice: z.number().nonnegative().nullable().optional().describe("Original price for sale/strikethrough display. Shows discount to customers."),

    // Identifiers (SKU and barcode values live on each variant)
    skuPattern: z.string().nullable().optional().describe("SKU template/pattern for generating variant SKUs (e.g., 'PROD-{size}-{color}')."),
    barcodeFormat: z.enum(BarcodeFormat).nullable().optional().describe("Barcode format used for variant barcodes (UPC-A, EAN-13, etc.)."),

    // Classification
    isAlcoholic: z.boolean().nullable().optional().default(false).describe("Whether this product is alcoholic. Triggers age verification requirements."),
    requiresAmount: z.boolean().default(false).describe("Whether the amount is entered at the time of sale: price stays 0 and the merchant confirms the amount on each order. Defaults to false."),
    categoryId: z.string().describe("References ProductCategory this product belongs to. Used for organization and browsing."),
    category: ProductCategorySchema.nullable().optional().describe("Resolved ProductCategory snapshot. Read-only."),
    brand: z.string().nullable().optional().describe("Product brand or manufacturer name for brand-based filtering."),
    brandId: z.string().nullable().optional().describe("Product brand ID for linking to brand entity."),

    // Inventory (stock quantities live on each variant)
    trackInventory: z.boolean().default(false).describe("Whether inventory tracking is enabled. When true, variant stock quantities are enforced."),
    stockedAt: z.number().int().nullable().optional().describe("Unix timestamp in seconds when stock was last received or updated."),
    reorderPoint: z.number().int().nonnegative().nullable().optional().describe("Inventory threshold that should trigger replenishment order."),
    leadTime: z.number().int().nonnegative().nullable().optional().describe("Supplier lead time in days. Used for reorder timing."),
    supplierId: z.string().nullable().optional().describe("Preferred supplier ID for this product."),

    // Shipping
    shippingClassId: z.string().nullable().optional().describe("Shipping class ID for the product. Determines shipping rates and methods."),
    HSCode: z.string().nullable().optional().describe("Harmonized System Code for international shipping and customs."),

    // Attributes
    attributes: z.array(ProductAttributeValueSchema).nullable().optional().describe("Product attribute values referencing category attribute definitions."),

    // Tax
    taxRuleIds: z.array(z.string()).nullable().optional().describe("Tax rule IDs applicable to this product. Overrides category tax settings."),

    // Business Management
    isActive: z.boolean().default(true).describe("Whether product is active and available for sale. Inactive products are hidden."),
    displayOrder: z.number().int().nullable().optional().describe("Numeric order for product display within its category."),

    // Ordering Analytics (Read Model only)
    orderCount: z.number().int().nonnegative().nullable().optional().describe("Total orders for this product (all time). Computed server-side."),
    recentOrderCount: z.number().int().nonnegative().nullable().optional().describe("Orders for this product in the last 30 days. Computed server-side."),
    lastOrderedAt: z.number().int().positive().nullable().optional().describe("Unix timestamp of the last order for this product. Computed server-side."),

    metadata: z.record(z.string(), z.any()).nullable().optional().describe("Additional metadata for product-specific extensions and integrations."),
    draft: CatalogItemDraftStatusSchema.nullable().optional().describe("Pending change of the working draft; absent when the product has none."),
});

// ============================================================================
// PRODUCT AXIS BINDING INPUT SCHEMA
// ============================================================================

/**
 * Product axis binding input schema.
 * Binds a product being created to an organization-level variant axis.
 *
 * @typedef {Object} ProductAxisBindingInput
 * @property {string} axisId - Reference to VariantAxis.id
 * @property {number} displayOrder - Display order for this axis on the product
 */
export const ProductAxisBindingInputSchema = z.object({
    axisId: z.string().describe("Reference to VariantAxis.id. The variant axis (e.g., Size, Color) that applies to this product."),
    displayOrder: z.number().int().default(0).describe("Display order for this axis on the product. Lower numbers appear first. Defaults to 0."),
}).describe("Product axis binding input");

// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================

/**
 * Schema for creating a new product category.
 * Omits auto-generated fields and draft status.
 */
export const CreateProductCategorySchema = ProductCategorySchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    draft: true,
}).safeExtend({
    placement: CreateDisplayOrderPlacementSchema.optional().describe("Optional placement for display ordering"),
});

/**
 * Schema for updating an existing product category.
 * All fields optional except id (required).
 */
export const UpdateProductCategorySchema = withoutUpdateDefaults(CreateProductCategorySchema.partial().safeExtend({
    id: z.string().describe("Unique identifier of the ProductCategory to update"),
}));

/**
 * Schema for creating a new business product together with its variants.
 * Omits auto-generated fields, the resolved category, draft status, and analytics.
 *
 * @remarks
 * A product must be created with at least one variant. Nested variants use the
 * product variant create schema with `productId` omitted; the parent link is
 * assigned by the server once the product is created. SKU, barcode, stock, and
 * physical attributes are set per variant. `axisBindings` names the variant axes
 * that apply to the product; it is accepted only at creation.
 */
export const CreateBusinessProductSchema = BusinessProductSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    category: true,
    draft: true,
    orderCount: true,
    recentOrderCount: true,
    lastOrderedAt: true,
}).safeExtend({
    placement: CreateDisplayOrderPlacementSchema.optional().describe("Optional placement for display ordering"),
    axisBindings: z.array(ProductAxisBindingInputSchema).nullable().optional().describe("Variant axis bindings for this product. Each names an organization-level variant axis and its display order on the product."),
    variants: z.array(CreateProductVariantSchema.omit({ productId: true })).min(1, "A product must have at least one variant").describe("Variants to create with this product. At least one is required; the parent product ID is assigned by the server."),
});

/**
 * Schema for updating an existing business product.
 * All fields optional except id (required). Variants and axis bindings are
 * accepted only at creation, not through a product update.
 */
export const UpdateBusinessProductSchema = withoutUpdateDefaults(CreateBusinessProductSchema.omit({
    variants: true,
    axisBindings: true,
}).partial().safeExtend({
    id: z.string().describe("Unique identifier of the BusinessProduct to update"),
}));

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type CategoryAttributeBinding = z.infer<typeof CategoryAttributeBindingSchema>;
export type ProductAttributeValue = z.infer<typeof ProductAttributeValueSchema>;
export type ProductCategoryChannelMapping = z.infer<typeof ProductCategoryChannelMappingSchema>;
export type ProductChannelMapping = z.infer<typeof ProductChannelMappingSchema>;
export type ProductAxisBindingInput = z.infer<typeof ProductAxisBindingInputSchema>;
export type ProductCategory = z.infer<typeof ProductCategorySchema>;
export type CreateProductCategory = z.input<typeof CreateProductCategorySchema>;
export type UpdateProductCategory = z.input<typeof UpdateProductCategorySchema>;
export type BusinessProduct = z.infer<typeof BusinessProductSchema>;
export type CreateBusinessProduct = z.input<typeof CreateBusinessProductSchema>;
export type UpdateBusinessProduct = z.input<typeof UpdateBusinessProductSchema>;

// ============================================================================
// QUERY OPTIONS
// ============================================================================

/**
 * Product category filter options.
 * @interface ProductCategoryFilters
 */
export interface ProductCategoryFilters {
    /** Text search across name/description */
    search?: string;
    /** Filter by parent category ID (null = root categories only) */
    parentId?: string | null;
    /** Whether to include descendant categories in search */
    includeDescendants?: boolean;
    /** Filter by location scope */
    locationScope?: CategoryLocationScope;
    /** Filter by age-restricted status */
    ageRestricted?: boolean;
}
