import z from "zod";
/**
 * @fileoverview Product set schema definitions for bundled products.
 * @module business-mgt/product-set
 *
 * Product sets enable bundling products into packages with flexible pricing
 * and targeting strategies. Sets can use fixed pricing or sum of component prices.
 */
/**
 * Product set pricing mode.
 * Determines how the set price is calculated.
 *
 * @enum {string}
 * @property {string} FIXED - Set has a fixed price regardless of component prices
 * @property {string} SUM_OF_ITEMS - Set price is sum of included product prices
 */
export declare enum ProductSetPricingMode {
    /** Set has a fixed price regardless of component prices */
    FIXED = "FIXED",
    /** Set price is sum of included product prices */
    SUM_OF_ITEMS = "SUM_OF_ITEMS"
}
/**
 * Product set targeting mode.
 * Determines how products are selected for the set.
 *
 * @enum {string}
 * @property {string} EXPLICIT - Set includes explicitly listed products
 * @property {string} SELECTOR - Set includes products matching selector criteria
 */
export declare enum ProductSetTargetingMode {
    /** Set includes explicitly listed products */
    EXPLICIT = "EXPLICIT",
    /** Set includes products matching selector criteria */
    SELECTOR = "SELECTOR"
}
/**
 * Product set channel mapping schema.
 * Maps product sets to external platform identifiers.
 *
 * @typedef {Object} ProductSetChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider
 * @property {string} externalProductSetId - Set ID in external platform
 */
export declare const ProductSetChannelMappingSchema: z.ZodObject<{
    businessIntegrationConfigurationId: z.ZodString;
    businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
    externalProductSetId: z.ZodString;
}, z.core.$strip>;
/**
 * Product set item schema.
 * Represents a product included in a set with quantity and requirement specifications.
 *
 * @typedef {Object} ProductSetItem
 * @property {string} productId - Product ID included in set
 * @property {string} [productVariantId] - Specific variant ID if applicable
 * @property {number} quantity - Quantity of this product in set
 * @property {boolean} isRequired - Whether item is required in set
 * @property {number} [displayOrder] - Display order inside set
 */
export declare const ProductSetItemSchema: z.ZodObject<{
    productId: z.ZodString;
    productVariantId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    quantity: z.ZodNumber;
    isRequired: z.ZodDefault<z.ZodBoolean>;
    displayOrder: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
/**
 * Product set selector schema.
 * Defines criteria for dynamically selecting products to include in a set.
 *
 * @typedef {Object} ProductSetSelector
 * @property {Array} productIdsAny - Products where any match satisfies
 * @property {Array} productIdsAll - Products where all must match
 * @property {boolean} allProducts - Include all catalog products
 * @property {number} [quantityExact] - Exact quantity required
 * @property {number} [quantityMin] - Minimum quantity required
 * @property {number} [quantityMax] - Maximum quantity allowed
 */
export declare const ProductSetSelectorSchema: z.ZodObject<{
    productIdsAny: z.ZodDefault<z.ZodArray<z.ZodString>>;
    productIdsAll: z.ZodDefault<z.ZodArray<z.ZodString>>;
    allProducts: z.ZodDefault<z.ZodBoolean>;
    quantityExact: z.ZodOptional<z.ZodNumber>;
    quantityMin: z.ZodOptional<z.ZodNumber>;
    quantityMax: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
/**
 * Product set schema.
 * Represents a bundle or set of products with configurable pricing and targeting.
 *
 * @typedef {Object} ProductSet
 * @property {string} [code] - Stable internal code for integration matching
 * @property {string} name - Product set name
 * @property {string} [description] - Product set description
 * @property {Array} [channelMappings] - Per-channel external set ID mappings
 * @property {ProductSetTargetingMode} targetingMode - How set selects members
 * @property {ProductSetPricingMode} pricingMode - How pricing is calculated
 * @property {number} [fixedPrice] - Set price when pricingMode is FIXED
 * @property {Array} [items] - Explicit product members
 * @property {Object} [selector] - Selector definition for dynamic targeting
 * @property {boolean} isActive - Whether product set is active
 * @property {string} [imageUrl] - Public image URL for the set
 * @property {Array} [imageUrls] - Multiple image URLs
 * @property {number} [displayOrder] - Display order in catalog
 * @property {Object} [metadata] - Additional metadata
 * @property {Object} [draft] - Pending working-draft change, if any
 */
export declare const ProductSetSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalProductSetId: z.ZodString;
    }, z.core.$strip>>>>;
    targetingMode: z.ZodDefault<z.ZodEnum<typeof ProductSetTargetingMode>>;
    pricingMode: z.ZodDefault<z.ZodEnum<typeof ProductSetPricingMode>>;
    fixedPrice: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    items: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        productId: z.ZodString;
        productVariantId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        quantity: z.ZodNumber;
        isRequired: z.ZodDefault<z.ZodBoolean>;
        displayOrder: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>>>;
    selector: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        productIdsAny: z.ZodDefault<z.ZodArray<z.ZodString>>;
        productIdsAll: z.ZodDefault<z.ZodArray<z.ZodString>>;
        allProducts: z.ZodDefault<z.ZodBoolean>;
        quantityExact: z.ZodOptional<z.ZodNumber>;
        quantityMin: z.ZodOptional<z.ZodNumber>;
        quantityMax: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    imageUrl: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
    imageUrls: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodURL>>>;
    displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    draft: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        state: z.ZodEnum<typeof import("../../type-definitions").CatalogItemDraftState>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Schema for creating a new product set.
 * Omits auto-generated fields and draft status.
 */
export declare const CreateProductSetSchema: z.ZodObject<{
    code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    isActive: z.ZodDefault<z.ZodBoolean>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalProductSetId: z.ZodString;
    }, z.core.$strip>>>>;
    displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    imageUrl: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
    targetingMode: z.ZodDefault<z.ZodEnum<typeof ProductSetTargetingMode>>;
    pricingMode: z.ZodDefault<z.ZodEnum<typeof ProductSetPricingMode>>;
    fixedPrice: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    items: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        productId: z.ZodString;
        productVariantId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        quantity: z.ZodNumber;
        isRequired: z.ZodDefault<z.ZodBoolean>;
        displayOrder: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>>>;
    selector: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        productIdsAny: z.ZodDefault<z.ZodArray<z.ZodString>>;
        productIdsAll: z.ZodDefault<z.ZodArray<z.ZodString>>;
        allProducts: z.ZodDefault<z.ZodBoolean>;
        quantityExact: z.ZodOptional<z.ZodNumber>;
        quantityMin: z.ZodOptional<z.ZodNumber>;
        quantityMax: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>>;
    imageUrls: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodURL>>>;
}, z.core.$strip>;
/**
 * Schema for updating an existing product set.
 * All fields optional except id (required).
 */
export declare const UpdateProductSetSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    code: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    metadata: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>>;
    description: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    name: z.ZodOptional<z.ZodString>;
    isActive: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    channelMappings: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalProductSetId: z.ZodString;
    }, z.core.$strip>>>>>;
    displayOrder: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    imageUrl: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodURL>>>;
    targetingMode: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof ProductSetTargetingMode>>>;
    pricingMode: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof ProductSetPricingMode>>>;
    fixedPrice: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    items: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        productId: z.ZodString;
        productVariantId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        quantity: z.ZodNumber;
        isRequired: z.ZodDefault<z.ZodBoolean>;
        displayOrder: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>>>>;
    selector: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodObject<{
        productIdsAny: z.ZodDefault<z.ZodArray<z.ZodString>>;
        productIdsAll: z.ZodDefault<z.ZodArray<z.ZodString>>;
        allProducts: z.ZodDefault<z.ZodBoolean>;
        quantityExact: z.ZodOptional<z.ZodNumber>;
        quantityMin: z.ZodOptional<z.ZodNumber>;
        quantityMax: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>>>;
    imageUrls: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodURL>>>>;
    id: z.ZodString;
}>, z.core.$strip>;
export type ProductSetItem = z.infer<typeof ProductSetItemSchema>;
export type ProductSetChannelMapping = z.infer<typeof ProductSetChannelMappingSchema>;
export type ProductSetSelector = z.infer<typeof ProductSetSelectorSchema>;
export type ProductSet = z.infer<typeof ProductSetSchema>;
export type CreateProductSet = z.input<typeof CreateProductSetSchema>;
export type UpdateProductSet = z.input<typeof UpdateProductSetSchema>;
/**
 * Product set filter options.
 * @interface ProductSetFilters
 */
export interface ProductSetFilters {
    /** Text search across name/description */
    search?: string;
    /** Filter by location ID */
    locationId?: string;
    /** Filter by internal code */
    code?: string;
    /** Filter by targeting mode */
    targetingMode?: ProductSetTargetingMode;
    /** Filter by active status */
    isActive?: boolean;
    /** Filter by pricing mode */
    pricingMode?: ProductSetPricingMode;
}
