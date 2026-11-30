import z from "zod";
/**
 * @fileoverview Product configuration schema definitions for business management.
 * @module business-mgt/product-config
 *
 * Includes categories, products, attribute values, and channel mappings
 * for multi-platform product catalog management. SKU-level identifiers,
 * stock, and physical attributes live on product variants.
 */
/**
 * Category location scope.
 * Determines whether category is inherited across locations or local.
 *
 * @enum {string}
 */
export declare enum CategoryLocationScope {
    /** Category is inherited from parent organization */
    INHERITED = "inherited",
    /** Category is local to specific location */
    LOCAL = "local"
}
/**
 * Barcode format types.
 * Supported barcode formats for product identifiers.
 *
 * @enum {string}
 */
export declare enum BarcodeFormat {
    UPC_A = "UPC_A",
    UPC_E = "UPC_E",
    EAN_13 = "EAN_13",
    EAN_8 = "EAN_8",
    CODE_128 = "CODE_128",
    CODE_39 = "CODE_39",
    ITF_14 = "ITF_14",
    QR = "QR"
}
/**
 * Category attribute binding schema.
 * Links categories to attribute definitions with category-specific settings.
 *
 * @typedef {Object} CategoryAttributeBinding
 * @property {string} attributeDefId - Reference to AttributeDef.id
 * @property {boolean} required - Whether attribute is required for products
 * @property {number} displayOrder - Display order for this attribute
 */
export declare const CategoryAttributeBindingSchema: z.ZodObject<{
    attributeDefId: z.ZodString;
    required: z.ZodDefault<z.ZodBoolean>;
    displayOrder: z.ZodDefault<z.ZodNumber>;
}, z.core.$strip>;
/**
 * Product attribute value schema.
 * Stores actual attribute values for products.
 *
 * @typedef {Object} ProductAttributeValue
 * @property {string} attributeDefId - Reference to AttributeDef.id
 * @property {string|number|boolean} value - Attribute value
 */
export declare const ProductAttributeValueSchema: z.ZodObject<{
    attributeDefId: z.ZodString;
    value: z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>;
}, z.core.$strip>;
/**
 * Product category channel mapping schema.
 * Maps categories to external platform identifiers.
 *
 * @typedef {Object} ProductCategoryChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider
 * @property {string} externalCategoryId - External category ID
 */
export declare const ProductCategoryChannelMappingSchema: z.ZodObject<{
    businessIntegrationConfigurationId: z.ZodString;
    businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
    externalCategoryId: z.ZodString;
}, z.core.$strip>;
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
export declare const ProductChannelMappingSchema: z.ZodObject<{
    businessIntegrationConfigurationId: z.ZodString;
    businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
    externalProductId: z.ZodString;
    externalCategoryId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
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
export declare const ProductCategorySchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    parentId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    slug: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalCategoryId: z.ZodString;
    }, z.core.$strip>>>>;
    iconId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    heroImageId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    isDefault: z.ZodDefault<z.ZodBoolean>;
    attributeBindings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        attributeDefId: z.ZodString;
        required: z.ZodDefault<z.ZodBoolean>;
        displayOrder: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>>>;
    defaultAxisIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    defaultChannelIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    taxClassId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    targetMargin: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    ageRestricted: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    requireImage: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    locationScope: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof CategoryLocationScope>>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    draft: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        state: z.ZodEnum<typeof import("../../type-definitions").CatalogItemDraftState>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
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
export declare const BusinessProductSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalProductId: z.ZodString;
        externalCategoryId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>>;
    name: z.ZodString;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    imageUrl: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
    imageUrls: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodURL>>>;
    tags: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    price: z.ZodNumber;
    cost: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    compareAtPrice: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    skuPattern: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    barcodeFormat: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof BarcodeFormat>>>;
    isAlcoholic: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodBoolean>>>;
    requiresAmount: z.ZodDefault<z.ZodBoolean>;
    categoryId: z.ZodString;
    category: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        id: z.ZodString;
        createdAt: z.ZodOptional<z.ZodNumber>;
        updatedAt: z.ZodOptional<z.ZodNumber>;
        parentId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        name: z.ZodString;
        slug: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            businessIntegrationConfigurationId: z.ZodString;
            businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
            externalCategoryId: z.ZodString;
        }, z.core.$strip>>>>;
        iconId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        heroImageId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        isDefault: z.ZodDefault<z.ZodBoolean>;
        attributeBindings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            attributeDefId: z.ZodString;
            required: z.ZodDefault<z.ZodBoolean>;
            displayOrder: z.ZodDefault<z.ZodNumber>;
        }, z.core.$strip>>>>;
        defaultAxisIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
        defaultChannelIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
        taxClassId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        targetMargin: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        ageRestricted: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        requireImage: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        locationScope: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof CategoryLocationScope>>>;
        metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
        draft: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            state: z.ZodEnum<typeof import("../../type-definitions").CatalogItemDraftState>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>;
    brand: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    brandId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    trackInventory: z.ZodDefault<z.ZodBoolean>;
    stockedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    reorderPoint: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    leadTime: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    supplierId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    shippingClassId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    HSCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    attributes: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        attributeDefId: z.ZodString;
        value: z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>;
    }, z.core.$strip>>>>;
    taxRuleIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    orderCount: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    recentOrderCount: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    lastOrderedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    draft: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        state: z.ZodEnum<typeof import("../../type-definitions").CatalogItemDraftState>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Product axis binding input schema.
 * Binds a product being created to an organization-level variant axis.
 *
 * @typedef {Object} ProductAxisBindingInput
 * @property {string} axisId - Reference to VariantAxis.id
 * @property {number} displayOrder - Display order for this axis on the product
 */
export declare const ProductAxisBindingInputSchema: z.ZodObject<{
    axisId: z.ZodString;
    displayOrder: z.ZodDefault<z.ZodNumber>;
}, z.core.$strip>;
/**
 * Schema for creating a new product category.
 * Omits auto-generated fields and draft status.
 */
export declare const CreateProductCategorySchema: z.ZodObject<{
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    isDefault: z.ZodDefault<z.ZodBoolean>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalCategoryId: z.ZodString;
    }, z.core.$strip>>>>;
    displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    parentId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    slug: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    iconId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    heroImageId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    attributeBindings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        attributeDefId: z.ZodString;
        required: z.ZodDefault<z.ZodBoolean>;
        displayOrder: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>>>;
    defaultAxisIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    defaultChannelIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    taxClassId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    targetMargin: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    ageRestricted: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    requireImage: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    locationScope: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof CategoryLocationScope>>>;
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
 * Schema for updating an existing product category.
 * All fields optional except id (required).
 */
export declare const UpdateProductCategorySchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    metadata: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>>;
    description: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    name: z.ZodOptional<z.ZodString>;
    isDefault: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    channelMappings: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalCategoryId: z.ZodString;
    }, z.core.$strip>>>>>;
    displayOrder: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    parentId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    slug: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    iconId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    heroImageId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    attributeBindings: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        attributeDefId: z.ZodString;
        required: z.ZodDefault<z.ZodBoolean>;
        displayOrder: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>>>>;
    defaultAxisIds: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>>;
    defaultChannelIds: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>>;
    taxClassId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    targetMargin: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    ageRestricted: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodBoolean>>>;
    requireImage: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodBoolean>>>;
    locationScope: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof CategoryLocationScope>>>>;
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
export declare const CreateBusinessProductSchema: z.ZodObject<{
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    isActive: z.ZodDefault<z.ZodBoolean>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalProductId: z.ZodString;
        externalCategoryId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>>;
    tags: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    price: z.ZodNumber;
    displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    imageUrl: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
    taxRuleIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    categoryId: z.ZodString;
    isAlcoholic: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodBoolean>>>;
    requiresAmount: z.ZodDefault<z.ZodBoolean>;
    imageUrls: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodURL>>>;
    cost: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    compareAtPrice: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    skuPattern: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    barcodeFormat: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof BarcodeFormat>>>;
    brand: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    brandId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    trackInventory: z.ZodDefault<z.ZodBoolean>;
    stockedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    reorderPoint: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    leadTime: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    supplierId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    shippingClassId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    HSCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    attributes: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        attributeDefId: z.ZodString;
        value: z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>;
    }, z.core.$strip>>>>;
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
    axisBindings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        axisId: z.ZodString;
        displayOrder: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>>>;
    variants: z.ZodArray<z.ZodObject<{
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
        inventoryUnit: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof import("../../type-definitions").InventoryUnit>>>;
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
    }, z.core.$strip>>;
}, z.core.$strip>;
/**
 * Schema for updating an existing business product.
 * All fields optional except id (required). Variants and axis bindings are
 * accepted only at creation, not through a product update.
 */
export declare const UpdateBusinessProductSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    metadata: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>>;
    description: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    name: z.ZodOptional<z.ZodString>;
    isActive: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    channelMappings: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalProductId: z.ZodString;
        externalCategoryId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>>>;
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
    tags: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>>;
    price: z.ZodOptional<z.ZodNumber>;
    displayOrder: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    imageUrl: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodURL>>>;
    taxRuleIds: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>>;
    categoryId: z.ZodOptional<z.ZodString>;
    isAlcoholic: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodBoolean>>>>;
    requiresAmount: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    imageUrls: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodURL>>>>;
    cost: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    compareAtPrice: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    skuPattern: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    barcodeFormat: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof BarcodeFormat>>>>;
    brand: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    brandId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    trackInventory: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    stockedAt: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    reorderPoint: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    leadTime: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    supplierId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    shippingClassId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    HSCode: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    attributes: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        attributeDefId: z.ZodString;
        value: z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>;
    }, z.core.$strip>>>>>;
    id: z.ZodString;
}>, z.core.$strip>;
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
