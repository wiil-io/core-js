import z from "zod";
/**
 * @fileoverview Business menu configuration schema definitions.
 * @module business-mgt/business-menu-config
 *
 * Includes menu categories, menu items, channel mappings,
 * and nutritional information for restaurant/food service businesses.
 * Menu item prices live on the item's variants.
 */
/**
 * Menu category channel mapping schema.
 * Maps a menu category to its ID on an external platform integration.
 *
 * @typedef {Object} MenuCategoryChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider
 * @property {string} externalCategoryId - External category ID for synchronization
 */
export declare const MenuCategoryChannelMappingSchema: z.ZodObject<{
    businessIntegrationConfigurationId: z.ZodString;
    businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
    externalCategoryId: z.ZodString;
}, z.core.$strip>;
/**
 * Menu item channel mapping schema.
 * Maps a menu item to its ID on an external platform integration.
 *
 * @typedef {Object} MenuItemChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider
 * @property {string} externalMenuItemId - External menu item ID for synchronization
 * @property {string} [externalCategoryId] - Optional external category ID in channel
 */
export declare const MenuItemChannelMappingSchema: z.ZodObject<{
    businessIntegrationConfigurationId: z.ZodString;
    businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
    externalMenuItemId: z.ZodString;
    externalCategoryId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
/**
 * Menu category schema.
 * Categories for organizing menu items (e.g., Appetizers, Main Course, Desserts).
 *
 * @typedef {Object} MenuCategory
 * @property {string} name - Category name for menu organization
 * @property {MenuCategoryChannelMapping[]} [channelMappings] - Per-channel mappings
 * @property {string} [description] - Category description
 * @property {number} [displayOrder] - Numeric order for display
 * @property {boolean} isDefault - Whether this is the default category
 * @property {CatalogItemDraftStatus} [draft] - Pending change of the working draft (read-only)
 */
export declare const MenuCategorySchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    name: z.ZodString;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalCategoryId: z.ZodString;
    }, z.core.$strip>>>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    isDefault: z.ZodDefault<z.ZodBoolean>;
    draft: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        state: z.ZodEnum<typeof import("../../type-definitions").CatalogItemDraftState>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Business menu item schema.
 * Individual menu items available for ordering. Prices are set on the item's variants.
 *
 * @typedef {Object} BusinessMenuItem
 * @property {string} name - Display name of the menu item
 * @property {string} [description] - Detailed item description
 * @property {string} [imageUrl] - Public image URL
 * @property {string[]} modifierGroupIds - Modifier groups attachable to this item
 * @property {string[]} [taxRuleIds] - Tax rules applicable to this item
 * @property {string} categoryId - References MenuCategory this item belongs to
 * @property {MenuCategory} [category] - Resolved MenuCategory (read-only)
 * @property {string[]} [ingredients] - List of primary ingredients
 * @property {string[]} [allergens] - Common allergens present
 * @property {string[]} [dietaryTags] - Dietary tags (e.g., vegan, gluten-free)
 * @property {boolean} [isAlcoholic] - Whether the item is alcoholic
 * @property {boolean} requiresAmount - Whether the amount is entered at the time of sale
 * @property {Object} [nutritionalInfo] - Nutritional information
 * @property {boolean} isAvailable - Real-time availability status
 * @property {number} [preparationTime] - Estimated preparation time in minutes
 * @property {boolean} isActive - Whether item is active in the menu catalog
 * @property {boolean} trackStock - Whether variant stock counts apply
 * @property {MenuItemChannelMapping[]} [channelMappings] - Per-channel mappings
 * @property {number} [displayOrder] - Display order within category
 * @property {MenuItemDaypart[]} [dayParts] - Recurring availability dayparts
 * @property {number} [orderCount] - Total orders for this item (read-only)
 * @property {number} [recentOrderCount] - Orders in the last 30 days (read-only)
 * @property {number} [lastOrderedAt] - Unix timestamp of the last order (read-only)
 * @property {Object} [metadata] - Additional item-specific metadata
 * @property {CatalogItemDraftStatus} [draft] - Pending change of the working draft (read-only)
 */
export declare const BusinessMenuItemSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    name: z.ZodString;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    imageUrl: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
    modifierGroupIds: z.ZodDefault<z.ZodArray<z.ZodString>>;
    taxRuleIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    categoryId: z.ZodString;
    category: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        id: z.ZodString;
        createdAt: z.ZodOptional<z.ZodNumber>;
        updatedAt: z.ZodOptional<z.ZodNumber>;
        name: z.ZodString;
        channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            businessIntegrationConfigurationId: z.ZodString;
            businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
            externalCategoryId: z.ZodString;
        }, z.core.$strip>>>>;
        description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        isDefault: z.ZodDefault<z.ZodBoolean>;
        draft: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            state: z.ZodEnum<typeof import("../../type-definitions").CatalogItemDraftState>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>;
    ingredients: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    allergens: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    dietaryTags: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    isAlcoholic: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodBoolean>>>;
    requiresAmount: z.ZodDefault<z.ZodBoolean>;
    nutritionalInfo: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        calories: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        protein: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        carbs: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        fat: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>;
    isAvailable: z.ZodDefault<z.ZodBoolean>;
    preparationTime: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    trackStock: z.ZodDefault<z.ZodBoolean>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalMenuItemId: z.ZodString;
        externalCategoryId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>>;
    displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    dayParts: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        startTime: z.ZodString;
        endTime: z.ZodString;
        daysOfWeek: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>>>;
    orderCount: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    recentOrderCount: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    lastOrderedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    draft: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        state: z.ZodEnum<typeof import("../../type-definitions").CatalogItemDraftState>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Schema for creating a new menu category.
 * Omits auto-generated and read-only fields; accepts an optional create-time placement.
 */
export declare const CreateMenuCategorySchema: z.ZodObject<{
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    isDefault: z.ZodDefault<z.ZodBoolean>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalCategoryId: z.ZodString;
    }, z.core.$strip>>>>;
    displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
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
 * Schema for updating an existing menu category.
 * All fields optional except id; omitted fields are left unchanged.
 */
export declare const UpdateMenuCategorySchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    description: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    name: z.ZodOptional<z.ZodString>;
    isDefault: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    channelMappings: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalCategoryId: z.ZodString;
    }, z.core.$strip>>>>>;
    displayOrder: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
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
 * Schema for creating a new business menu item together with its variants.
 *
 * @remarks
 * A menu item must be created with at least one variant; prices are set on the variants.
 * Nested variants use the menu item variant create schema with `menuItemId` omitted; the
 * parent link is assigned by the server once the menu item is created.
 */
export declare const CreateBusinessMenuItemSchema: z.ZodObject<{
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    isActive: z.ZodDefault<z.ZodBoolean>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalMenuItemId: z.ZodString;
        externalCategoryId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>>;
    isAvailable: z.ZodDefault<z.ZodBoolean>;
    displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    imageUrl: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
    modifierGroupIds: z.ZodDefault<z.ZodArray<z.ZodString>>;
    taxRuleIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    ingredients: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    allergens: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    dietaryTags: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    isAlcoholic: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodBoolean>>>;
    requiresAmount: z.ZodDefault<z.ZodBoolean>;
    nutritionalInfo: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        calories: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        protein: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        carbs: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        fat: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>;
    preparationTime: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    trackStock: z.ZodDefault<z.ZodBoolean>;
    dayParts: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        startTime: z.ZodString;
        endTime: z.ZodString;
        daysOfWeek: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>>>;
    categoryId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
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
    variants: z.ZodArray<z.ZodObject<{
        metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
        description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        name: z.ZodString;
        isDefault: z.ZodDefault<z.ZodBoolean>;
        isActive: z.ZodDefault<z.ZodBoolean>;
        variantChannelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            businessIntegrationConfigurationId: z.ZodString;
            businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
            externalVariantId: z.ZodString;
            externalMenuItemId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>>>>;
        price: z.ZodNumber;
        isAvailable: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
}, z.core.$strip>;
/**
 * Schema for updating an existing business menu item.
 * All fields optional except id; omitted fields are left unchanged.
 * Variants are managed through the menu item variant endpoints.
 *
 * @property {string} id - ID of the menu item to update
 * @property {string} [category] - Category to move the item to, by name or ID; alternative to categoryId
 */
export declare const UpdateBusinessMenuItemSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    metadata: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>>;
    description: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    name: z.ZodOptional<z.ZodString>;
    isActive: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    channelMappings: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalMenuItemId: z.ZodString;
        externalCategoryId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>>>;
    isAvailable: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    displayOrder: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    imageUrl: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodURL>>>;
    modifierGroupIds: z.ZodOptional<z.ZodDefault<z.ZodArray<z.ZodString>>>;
    taxRuleIds: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>>;
    ingredients: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>>;
    allergens: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>>;
    dietaryTags: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>>;
    isAlcoholic: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodBoolean>>>>;
    requiresAmount: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    nutritionalInfo: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodObject<{
        calories: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        protein: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        carbs: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        fat: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>>;
    preparationTime: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    trackStock: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    dayParts: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        startTime: z.ZodString;
        endTime: z.ZodString;
        daysOfWeek: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>>>>;
    categoryId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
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
    category: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}>, z.core.$strip>;
export type MenuCategory = z.infer<typeof MenuCategorySchema>;
export type BusinessMenuItem = z.infer<typeof BusinessMenuItemSchema>;
export type CreateMenuCategory = z.input<typeof CreateMenuCategorySchema>;
export type CreateBusinessMenuItem = z.input<typeof CreateBusinessMenuItemSchema>;
export type UpdateMenuCategory = z.input<typeof UpdateMenuCategorySchema>;
export type UpdateBusinessMenuItem = z.input<typeof UpdateBusinessMenuItemSchema>;
export type MenuCategoryChannelMapping = z.infer<typeof MenuCategoryChannelMappingSchema>;
export type MenuItemChannelMapping = z.infer<typeof MenuItemChannelMappingSchema>;
