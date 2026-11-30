"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateBusinessMenuItemSchema = exports.CreateBusinessMenuItemSchema = exports.UpdateMenuCategorySchema = exports.CreateMenuCategorySchema = exports.BusinessMenuItemSchema = exports.MenuCategorySchema = exports.MenuItemChannelMappingSchema = exports.MenuCategoryChannelMappingSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const base_schema_1 = require("../../base.schema");
const type_definitions_1 = require("../../type-definitions");
const order_schema_1 = require("../order.schema");
const menu_item_variant_schema_1 = require("./menu-item-variant.schema");
const update_schema_utils_1 = require("../../utils/update-schema.utils");
/**
 * @fileoverview Business menu configuration schema definitions.
 * @module business-mgt/business-menu-config
 *
 * Includes menu categories, menu items, channel mappings,
 * and nutritional information for restaurant/food service businesses.
 * Menu item prices live on the item's variants.
 */
// ============================================================================
// CHANNEL MAPPING SCHEMAS
// ============================================================================
/**
 * Menu category channel mapping schema.
 * Maps a menu category to its ID on an external platform integration.
 *
 * @typedef {Object} MenuCategoryChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider
 * @property {string} externalCategoryId - External category ID for synchronization
 */
exports.MenuCategoryChannelMappingSchema = type_definitions_1.BusinessIntegrationChannelMappingBaseSchema.safeExtend({
    externalCategoryId: zod_1.default.string().describe("External category ID for this specific channel"),
}).describe("Per-channel external category ID mapping");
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
exports.MenuItemChannelMappingSchema = type_definitions_1.BusinessIntegrationChannelMappingBaseSchema.safeExtend({
    externalMenuItemId: zod_1.default.string().describe("External menu item ID for this specific channel"),
    externalCategoryId: zod_1.default.string().nullable().optional().describe("External category ID in this channel, if needed for sync payloads"),
}).describe("Per-channel external menu item ID mapping");
// ============================================================================
// MENU CATEGORY SCHEMA
// ============================================================================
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
exports.MenuCategorySchema = base_schema_1.BaseModelSchema.safeExtend({
    name: zod_1.default.string().min(1, "Category name is required").describe("Category name for menu organization (e.g., Appetizers, Main Course, Desserts). Used by AI Powered Services when presenting menu options to customers."),
    channelMappings: zod_1.default.array(exports.MenuCategoryChannelMappingSchema).nullable().optional().describe("Per-channel category ID mappings for external platform integrations"),
    description: zod_1.default.string().nullable().optional().describe("Category description providing context about the type of items included. Helps customers navigate the menu."),
    displayOrder: zod_1.default.number().int().nullable().optional().describe("Numeric order for category display in menu listings. Lower numbers appear first."),
    isDefault: zod_1.default.boolean().default(false).describe("Whether this is the default category. Defaults to false."),
    draft: type_definitions_1.CatalogItemDraftStatusSchema.nullable().optional().describe("Pending change of the working draft; absent when the category has none. Read-only."),
});
// ============================================================================
// BUSINESS MENU ITEM SCHEMA
// ============================================================================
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
exports.BusinessMenuItemSchema = base_schema_1.BaseModelSchema.safeExtend({
    name: zod_1.default.string().min(1, "Menu item name is required").describe("Display name of the menu item shown to customers. Used by AI Powered Services in menu order conversations."),
    description: zod_1.default.string().nullable().optional().describe("Detailed item description including preparation style, ingredients, or special features. Helps customers make informed selections."),
    imageUrl: zod_1.default.url().nullable().optional().describe("Public image URL for the menu item"),
    modifierGroupIds: zod_1.default.array(zod_1.default.string()).default([]).describe("Modifier group IDs attachable to this menu item. Defaults to an empty list."),
    taxRuleIds: zod_1.default.array(zod_1.default.string()).nullable().optional().describe("Tax rule IDs applicable to this menu item"),
    categoryId: zod_1.default.string().describe("References MenuCategory this item belongs to. Used for menu organization and AI-driven category-based browsing."),
    category: exports.MenuCategorySchema.nullable().optional().describe("Resolved MenuCategory this item belongs to. Read-only; an update moves the item with categoryId or a category name or ID."),
    ingredients: zod_1.default.array(zod_1.default.string()).nullable().optional().describe("List of primary ingredients for dietary information and AI-powered ingredient-based searches (e.g., 'vegetarian options')."),
    allergens: zod_1.default.array(zod_1.default.string()).nullable().optional().describe("Common allergens present (e.g., ['nuts', 'dairy', 'gluten']). Critical for customer safety and AI allergen filtering."),
    dietaryTags: zod_1.default.array(zod_1.default.string()).nullable().optional().describe("Dietary tags (e.g., ['vegan', 'gluten-free']). Used for dietary filtering."),
    isAlcoholic: zod_1.default.boolean().nullable().optional().default(false).describe("Whether this menu item is alcoholic. Defaults to false."),
    requiresAmount: zod_1.default.boolean().default(false).describe("The amount is entered at the time of sale: variant prices stay 0 and the merchant confirms the amount on each order. Defaults to false."),
    nutritionalInfo: zod_1.default.object({
        calories: zod_1.default.number().nullable().optional().describe("Caloric content per serving."),
        protein: zod_1.default.number().nullable().optional().describe("Protein content in grams."),
        carbs: zod_1.default.number().nullable().optional().describe("Carbohydrate content in grams."),
        fat: zod_1.default.number().nullable().optional().describe("Fat content in grams."),
    }).nullable().optional().describe("Optional calories and macronutrients per serving for health-conscious customers and dietary compliance."),
    // Availability
    isAvailable: zod_1.default.boolean().default(true).describe("Real-time availability status (e.g., sold out, temporarily unavailable). AI Powered Services only presents available items. Defaults to true."),
    preparationTime: zod_1.default.number().int().positive().nullable().optional().describe("Estimated preparation time in minutes. Used for setting customer expectations and order timing in Menu Order workflow."),
    // Business Management
    isActive: zod_1.default.boolean().default(true).describe("Whether item is active in the menu catalog. Inactive items are hidden from customers. Defaults to true."),
    trackStock: zod_1.default.boolean().default(false).describe("Whether menu stock counts of this item's variants apply. Off by default: a variant's count limits orders and availability only while its menu item tracks stock."),
    channelMappings: zod_1.default.array(exports.MenuItemChannelMappingSchema).nullable().optional().describe("Per-channel menu item ID mappings for external platform integrations"),
    displayOrder: zod_1.default.number().int().nullable().optional().describe("Display order within category. Lower numbers appear first."),
    // Daypart availability
    dayParts: zod_1.default.array(order_schema_1.MenuItemDaypartSchema).nullable().optional().describe("Recurring availability dayparts (e.g., Breakfast, Lunch, Dinner windows)"),
    // Ordering analytics (read-only - not set on create/update)
    orderCount: zod_1.default.number().int().nonnegative().nullable().optional().describe("Total orders for this item (all time). Read-only."),
    recentOrderCount: zod_1.default.number().int().nonnegative().nullable().optional().describe("Orders for this item in the last 30 days. Read-only."),
    lastOrderedAt: zod_1.default.number().int().positive().nullable().optional().describe("Unix timestamp of the last order for this item. Read-only."),
    metadata: zod_1.default.record(zod_1.default.string(), zod_1.default.any()).nullable().optional().describe("Additional metadata for menu item-specific extensions and integrations"),
    draft: type_definitions_1.CatalogItemDraftStatusSchema.nullable().optional().describe("Pending change of the working draft; absent when the item has none. Read-only."),
});
// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================
/**
 * Schema for creating a new menu category.
 * Omits auto-generated and read-only fields; accepts an optional create-time placement.
 */
exports.CreateMenuCategorySchema = exports.MenuCategorySchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    draft: true,
}).safeExtend({
    placement: type_definitions_1.CreateDisplayOrderPlacementSchema.optional().describe("Optional placement among sibling categories; takes precedence over displayOrder"),
});
/**
 * Schema for updating an existing menu category.
 * All fields optional except id; omitted fields are left unchanged.
 */
exports.UpdateMenuCategorySchema = (0, update_schema_utils_1.withoutUpdateDefaults)(exports.CreateMenuCategorySchema.partial().safeExtend({
    id: zod_1.default.string().describe("ID of the menu category to update"),
}));
/**
 * Menu item fields accepted on create and update.
 * Omits auto-generated and read-only fields; the category is referenced by ID and
 * placement positions the item among the category's items.
 */
const MenuItemWriteFieldsSchema = exports.BusinessMenuItemSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    category: true,
    categoryId: true,
    orderCount: true,
    recentOrderCount: true,
    lastOrderedAt: true,
    draft: true,
}).safeExtend({
    categoryId: zod_1.default.string().nullable().optional().describe("ID of the category this item belongs to"),
    placement: type_definitions_1.CreateDisplayOrderPlacementSchema.optional().describe("Optional placement among the category's items; takes precedence over displayOrder"),
});
/**
 * Schema for creating a new business menu item together with its variants.
 *
 * @remarks
 * A menu item must be created with at least one variant; prices are set on the variants.
 * Nested variants use the menu item variant create schema with `menuItemId` omitted; the
 * parent link is assigned by the server once the menu item is created.
 */
exports.CreateBusinessMenuItemSchema = MenuItemWriteFieldsSchema.safeExtend({
    variants: zod_1.default.array(menu_item_variant_schema_1.CreateMenuItemVariantSchema.omit({ menuItemId: true })).min(1, "A menu item must have at least one variant").describe("Variants to create with this menu item. At least one is required; the parent menu item ID is assigned by the server."),
});
/**
 * Schema for updating an existing business menu item.
 * All fields optional except id; omitted fields are left unchanged.
 * Variants are managed through the menu item variant endpoints.
 *
 * @property {string} id - ID of the menu item to update
 * @property {string} [category] - Category to move the item to, by name or ID; alternative to categoryId
 */
exports.UpdateBusinessMenuItemSchema = (0, update_schema_utils_1.withoutUpdateDefaults)(MenuItemWriteFieldsSchema.partial().safeExtend({
    id: zod_1.default.string().describe("ID of the menu item to update"),
    category: zod_1.default.string().nullable().optional().describe("Category to move this item to, by name or ID; resolved by the server. Alternative to categoryId."),
}));
