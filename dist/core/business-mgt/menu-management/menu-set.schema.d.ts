import z from "zod";
/**
 * @fileoverview Menu set schema definitions for bundled menu items.
 * @module business-mgt/menu-set
 *
 * Includes menu sets (bundles/combos), pricing modes, targeting modes,
 * and selectors for dynamic set membership.
 */
/**
 * Menu set pricing mode.
 * Determines how set pricing is calculated.
 *
 * @enum {string}
 */
export declare enum MenuSetPricingMode {
    FIXED = "FIXED",
    SUM_OF_ITEMS = "SUM_OF_ITEMS"
}
/**
 * Menu set targeting mode.
 * Determines how set members are selected.
 *
 * @enum {string}
 */
export declare enum MenuSetTargetingMode {
    EXPLICIT = "EXPLICIT",
    SELECTOR = "SELECTOR"
}
/**
 * Menu set channel mapping schema.
 * Maps a menu set to its ID on an external platform integration.
 *
 * @typedef {Object} MenuSetChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider
 * @property {string} externalMenuSetId - External menu set ID for synchronization
 */
export declare const MenuSetChannelMappingSchema: z.ZodObject<{
    businessIntegrationConfigurationId: z.ZodString;
    businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
    externalMenuSetId: z.ZodString;
}, z.core.$strip>;
/**
 * Menu set item schema.
 * Individual item within a menu set.
 *
 * @typedef {Object} MenuSetItem
 * @property {string} menuItemId - Menu item ID included in the set
 * @property {string} menuItemVariantId - Menu item variant ID included in the set
 * @property {number} quantity - Quantity of this menu item in the set
 * @property {boolean} isRequired - Whether this item is required in the set
 * @property {number} [displayOrder] - Display order inside the set
 */
export declare const MenuSetItemSchema: z.ZodObject<{
    menuItemId: z.ZodString;
    menuItemVariantId: z.ZodString;
    quantity: z.ZodNumber;
    isRequired: z.ZodDefault<z.ZodBoolean>;
    displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, z.core.$strip>;
/**
 * Menu set selector schema.
 * Defines dynamic rules for set membership.
 *
 * @typedef {Object} MenuSetSelector
 * @property {string[]} menuItemIdsAny - Any matching catalog menu item IDs
 * @property {string[]} menuItemIdsAll - All required catalog menu item IDs
 * @property {boolean} allMenuItems - Includes all catalog menu items
 * @property {number} [quantityExact] - Requires exact matched quantity
 * @property {number} [quantityMin] - Requires minimum matched quantity
 * @property {number} [quantityMax] - Caps maximum matched quantity
 */
export declare const MenuSetSelectorSchema: z.ZodObject<{
    menuItemIdsAny: z.ZodDefault<z.ZodArray<z.ZodString>>;
    menuItemIdsAll: z.ZodDefault<z.ZodArray<z.ZodString>>;
    allMenuItems: z.ZodDefault<z.ZodBoolean>;
    quantityExact: z.ZodOptional<z.ZodNumber>;
    quantityMin: z.ZodOptional<z.ZodNumber>;
    quantityMax: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
/**
 * Menu set schema.
 * Bundled menu items (combos, deals, meal sets).
 *
 * @typedef {Object} MenuSet
 * @property {string} [code] - Stable internal code for integration matching
 * @property {string} name - Menu set name
 * @property {string} [description] - Menu set description
 * @property {MenuSetChannelMapping[]} [channelMappings] - Per-channel mappings
 * @property {MenuSetTargetingMode} targetingMode - How this set selects its members
 * @property {MenuSetPricingMode} pricingMode - How set pricing is resolved
 * @property {number} [fixedPrice] - Set price when pricing mode is FIXED
 * @property {MenuSetItem[]} [items] - Explicit menu members for EXPLICIT targeting
 * @property {MenuSetSelector} [selector] - Selector definition for SELECTOR targeting
 * @property {boolean} isActive - Whether this menu set is active
 * @property {string} [imageUrl] - Public image URL for the menu set
 * @property {string[]} [imageUrls] - Public image URLs for the menu set
 * @property {number} [displayOrder] - Display order in catalog
 * @property {Object} [metadata] - Additional menu set-specific metadata
 * @property {CatalogItemDraftStatus} [draft] - Pending change of the working draft (read-only)
 */
export declare const MenuSetSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalMenuSetId: z.ZodString;
    }, z.core.$strip>>>>;
    targetingMode: z.ZodDefault<z.ZodEnum<typeof MenuSetTargetingMode>>;
    pricingMode: z.ZodDefault<z.ZodEnum<typeof MenuSetPricingMode>>;
    fixedPrice: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    items: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        menuItemId: z.ZodString;
        menuItemVariantId: z.ZodString;
        quantity: z.ZodNumber;
        isRequired: z.ZodDefault<z.ZodBoolean>;
        displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>>;
    selector: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        menuItemIdsAny: z.ZodDefault<z.ZodArray<z.ZodString>>;
        menuItemIdsAll: z.ZodDefault<z.ZodArray<z.ZodString>>;
        allMenuItems: z.ZodDefault<z.ZodBoolean>;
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
 * Schema for creating a new menu set.
 * Omits auto-generated and read-only fields.
 */
export declare const CreateMenuSetSchema: z.ZodObject<{
    code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    isActive: z.ZodDefault<z.ZodBoolean>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalMenuSetId: z.ZodString;
    }, z.core.$strip>>>>;
    displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    imageUrl: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
    targetingMode: z.ZodDefault<z.ZodEnum<typeof MenuSetTargetingMode>>;
    pricingMode: z.ZodDefault<z.ZodEnum<typeof MenuSetPricingMode>>;
    fixedPrice: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    items: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        menuItemId: z.ZodString;
        menuItemVariantId: z.ZodString;
        quantity: z.ZodNumber;
        isRequired: z.ZodDefault<z.ZodBoolean>;
        displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>>;
    selector: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        menuItemIdsAny: z.ZodDefault<z.ZodArray<z.ZodString>>;
        menuItemIdsAll: z.ZodDefault<z.ZodArray<z.ZodString>>;
        allMenuItems: z.ZodDefault<z.ZodBoolean>;
        quantityExact: z.ZodOptional<z.ZodNumber>;
        quantityMin: z.ZodOptional<z.ZodNumber>;
        quantityMax: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>>;
    imageUrls: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodURL>>>;
}, z.core.$strip>;
/**
 * Schema for updating an existing menu set.
 * All fields optional except id; omitted fields are left unchanged.
 */
export declare const UpdateMenuSetSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    code: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    metadata: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>>;
    description: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    name: z.ZodOptional<z.ZodString>;
    isActive: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    channelMappings: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalMenuSetId: z.ZodString;
    }, z.core.$strip>>>>>;
    displayOrder: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    imageUrl: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodURL>>>;
    targetingMode: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof MenuSetTargetingMode>>>;
    pricingMode: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof MenuSetPricingMode>>>;
    fixedPrice: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    items: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        menuItemId: z.ZodString;
        menuItemVariantId: z.ZodString;
        quantity: z.ZodNumber;
        isRequired: z.ZodDefault<z.ZodBoolean>;
        displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>>>;
    selector: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodObject<{
        menuItemIdsAny: z.ZodDefault<z.ZodArray<z.ZodString>>;
        menuItemIdsAll: z.ZodDefault<z.ZodArray<z.ZodString>>;
        allMenuItems: z.ZodDefault<z.ZodBoolean>;
        quantityExact: z.ZodOptional<z.ZodNumber>;
        quantityMin: z.ZodOptional<z.ZodNumber>;
        quantityMax: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>>>;
    imageUrls: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodURL>>>>;
    id: z.ZodString;
}>, z.core.$strip>;
export type MenuSetItem = z.infer<typeof MenuSetItemSchema>;
export type MenuSetChannelMapping = z.infer<typeof MenuSetChannelMappingSchema>;
export type MenuSetSelector = z.infer<typeof MenuSetSelectorSchema>;
export type MenuSet = z.infer<typeof MenuSetSchema>;
export type CreateMenuSet = z.input<typeof CreateMenuSetSchema>;
export type UpdateMenuSet = z.input<typeof UpdateMenuSetSchema>;
