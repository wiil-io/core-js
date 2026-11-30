import { z } from 'zod';
/**
 * @fileoverview Menu item variant schema definitions for business management.
 * @module business-mgt/menu-item-variant
 *
 * Includes menu item variants for different sizes/options of the same
 * menu item (e.g., Small, Medium, Large). Variants carry the menu item's price.
 */
/**
 * Menu item variant channel mapping schema.
 * Maps a menu item variant to its ID on an external platform integration.
 *
 * @typedef {Object} MenuItemVariantChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider
 * @property {string} externalVariantId - External variant ID for synchronization
 * @property {string} [externalMenuItemId] - Optional external parent menu item ID
 */
export declare const MenuItemVariantChannelMappingSchema: z.ZodObject<{
    businessIntegrationConfigurationId: z.ZodString;
    businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
    externalVariantId: z.ZodString;
    externalMenuItemId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
/**
 * Menu item variant schema.
 * Different sizes/options for the same menu item. Every menu item has at least one variant,
 * and the variant's price is the price a customer pays for that option.
 *
 * @typedef {Object} MenuItemVariant
 * @property {string} menuItemId - Parent menu item ID
 * @property {MenuItemVariantChannelMapping[]} [variantChannelMappings] - Per-channel mappings
 * @property {string} name - Variant name (e.g., Small, Medium, Large)
 * @property {string} [description] - Variant description
 * @property {number} price - Variant price
 * @property {boolean} isAvailable - Whether variant is currently available
 * @property {boolean} isActive - Whether variant is active in menu
 * @property {boolean} isDefault - Whether this is the default variant
 * @property {number} [orderCount] - Total orders for this variant (read-only)
 * @property {number} [recentOrderCount] - Orders in last 30 days (read-only)
 * @property {number} [lastOrderedAt] - Unix timestamp of last order (read-only)
 * @property {Object} [metadata] - Additional variant-specific metadata
 * @property {CatalogItemDraftStatus} [draft] - Pending change of the working draft (read-only)
 */
export declare const MenuItemVariantSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    menuItemId: z.ZodString;
    variantChannelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalVariantId: z.ZodString;
        externalMenuItemId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>>;
    name: z.ZodString;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    price: z.ZodNumber;
    isAvailable: z.ZodDefault<z.ZodBoolean>;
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
 * Schema for creating a new menu item variant.
 * Omits auto-generated and read-only fields.
 */
export declare const CreateMenuItemVariantSchema: z.ZodObject<{
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    isDefault: z.ZodDefault<z.ZodBoolean>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    menuItemId: z.ZodString;
    variantChannelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalVariantId: z.ZodString;
        externalMenuItemId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>>;
    price: z.ZodNumber;
    isAvailable: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>;
/**
 * Schema for updating an existing menu item variant.
 * All fields are optional except id; omitted fields are left unchanged.
 */
export declare const UpdateMenuItemVariantSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    metadata: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>>;
    description: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    name: z.ZodOptional<z.ZodString>;
    isDefault: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    isActive: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    menuItemId: z.ZodOptional<z.ZodString>;
    variantChannelMappings: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalVariantId: z.ZodString;
        externalMenuItemId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>>>;
    price: z.ZodOptional<z.ZodNumber>;
    isAvailable: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    id: z.ZodString;
}>, z.core.$strip>;
export type MenuItemVariant = z.infer<typeof MenuItemVariantSchema>;
export type CreateMenuItemVariant = z.input<typeof CreateMenuItemVariantSchema>;
export type UpdateMenuItemVariant = z.input<typeof UpdateMenuItemVariantSchema>;
export type MenuItemVariantChannelMapping = z.infer<typeof MenuItemVariantChannelMappingSchema>;
