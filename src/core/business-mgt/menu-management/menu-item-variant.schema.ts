import { z } from 'zod';
import { BaseModelSchema } from '../../base.schema';
import { BusinessIntegrationChannelMappingBaseSchema, CatalogItemDraftStatusSchema } from '../../type-definitions';
import { withoutUpdateDefaults } from '../../utils/update-schema.utils';

/**
 * @fileoverview Menu item variant schema definitions for business management.
 * @module business-mgt/menu-item-variant
 *
 * Includes menu item variants for different sizes/options of the same
 * menu item (e.g., Small, Medium, Large). Variants carry the menu item's price.
 */

// ============================================================================
// CHANNEL MAPPING SCHEMAS
// ============================================================================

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
export const MenuItemVariantChannelMappingSchema = BusinessIntegrationChannelMappingBaseSchema.safeExtend({
    externalVariantId: z.string().describe("External variant ID for this specific channel"),
    externalMenuItemId: z.string().nullable().optional().describe("Optional external parent menu item ID in this channel"),
}).describe("Per-channel external menu variant ID mapping");

// ============================================================================
// MENU ITEM VARIANT SCHEMA
// ============================================================================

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
export const MenuItemVariantSchema = BaseModelSchema.safeExtend({
    menuItemId: z.string().describe("Parent menu item ID this variant belongs to"),

    variantChannelMappings: z.array(MenuItemVariantChannelMappingSchema).nullable().optional().describe("Per-channel variant ID mappings for external platform integrations"),

    name: z.string().min(1, "Menu item variant name is required").describe("Variant name (e.g., Small, Medium, Large, Regular, Family Size)"),
    description: z.string().nullable().optional().describe("Variant description with additional details"),
    price: z.number().nonnegative().describe("Variant price in the account's currency"),

    isAvailable: z.boolean().default(true).describe("Whether variant is currently available for ordering"),
    isActive: z.boolean().default(true).describe("Whether variant is active in the menu catalog"),
    isDefault: z.boolean().default(false).describe("Whether this is the default variant for the menu item"),

    // Ordering analytics (read-only - not set on create/update)
    orderCount: z.number().int().nonnegative().nullable().optional().describe("Total orders for this variant (all time). Read-only."),
    recentOrderCount: z.number().int().nonnegative().nullable().optional().describe("Orders for this variant in the last 30 days. Read-only."),
    lastOrderedAt: z.number().int().positive().nullable().optional().describe("Unix timestamp of the last order for this variant. Read-only."),

    metadata: z.record(z.string(), z.any()).nullable().optional().describe("Additional metadata for variant-specific extensions and integrations"),
    draft: CatalogItemDraftStatusSchema.nullable().optional().describe("Pending change of the working draft; absent when the variant has none. Read-only."),
});

// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================

/**
 * Schema for creating a new menu item variant.
 * Omits auto-generated and read-only fields.
 */
export const CreateMenuItemVariantSchema = MenuItemVariantSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    orderCount: true,
    recentOrderCount: true,
    lastOrderedAt: true,
    draft: true,
});

/**
 * Schema for updating an existing menu item variant.
 * All fields are optional except id; omitted fields are left unchanged.
 */
export const UpdateMenuItemVariantSchema = withoutUpdateDefaults(CreateMenuItemVariantSchema.partial().safeExtend({
    id: z.string().describe("ID of the menu item variant to update"),
}));

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type MenuItemVariant = z.infer<typeof MenuItemVariantSchema>;
export type CreateMenuItemVariant = z.input<typeof CreateMenuItemVariantSchema>;
export type UpdateMenuItemVariant = z.input<typeof UpdateMenuItemVariantSchema>;
export type MenuItemVariantChannelMapping = z.infer<typeof MenuItemVariantChannelMappingSchema>;
