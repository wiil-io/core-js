import z from "zod";
import { BaseModelSchema } from "../../base.schema";
import { BusinessIntegrationChannelMappingBaseSchema, CatalogItemDraftStatusSchema } from "../../type-definitions";
import { withoutUpdateDefaults } from "../../utils/update-schema.utils";

/**
 * @fileoverview Menu set schema definitions for bundled menu items.
 * @module business-mgt/menu-set
 *
 * Includes menu sets (bundles/combos), pricing modes, targeting modes,
 * and selectors for dynamic set membership.
 */

// ============================================================================
// ENUMS
// ============================================================================

/**
 * Menu set pricing mode.
 * Determines how set pricing is calculated.
 *
 * @enum {string}
 */
export enum MenuSetPricingMode {
    FIXED = "FIXED",
    SUM_OF_ITEMS = "SUM_OF_ITEMS",
}

/**
 * Menu set targeting mode.
 * Determines how set members are selected.
 *
 * @enum {string}
 */
export enum MenuSetTargetingMode {
    EXPLICIT = "EXPLICIT",
    SELECTOR = "SELECTOR",
}

// ============================================================================
// CHANNEL MAPPING SCHEMAS
// ============================================================================

/**
 * Menu set channel mapping schema.
 * Maps a menu set to its ID on an external platform integration.
 *
 * @typedef {Object} MenuSetChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider
 * @property {string} externalMenuSetId - External menu set ID for synchronization
 */
export const MenuSetChannelMappingSchema = BusinessIntegrationChannelMappingBaseSchema.safeExtend({
    externalMenuSetId: z.string().describe("External menu set ID for this specific channel"),
}).describe("Per-channel external menu set ID mapping");

// ============================================================================
// MENU SET ITEM SCHEMA
// ============================================================================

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
export const MenuSetItemSchema = z.object({
    menuItemId: z.string().describe("Menu item ID included in the set"),
    menuItemVariantId: z.string().describe("Menu item variant ID included in the set"),
    quantity: z.number().int().positive().describe("Quantity of this menu item in the set"),
    isRequired: z.boolean().default(true).describe("Whether this item is required in the set"),
    displayOrder: z.number().int().nullable().optional().describe("Display order inside the set"),
});

// ============================================================================
// MENU SET SELECTOR SCHEMA
// ============================================================================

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
export const MenuSetSelectorSchema = z.object({
    menuItemIdsAny: z.array(z.string()).max(5000).default([]).describe("Any matching catalog menu item IDs"),
    menuItemIdsAll: z.array(z.string()).max(5000).default([]).describe("All required catalog menu item IDs"),
    allMenuItems: z.boolean().default(false).describe("Includes all catalog menu items"),
    quantityExact: z.number().int().positive().optional().describe("Requires exact matched quantity"),
    quantityMin: z.number().int().nonnegative().optional().describe("Requires minimum matched quantity"),
    quantityMax: z.number().int().positive().optional().describe("Caps maximum matched quantity"),
}).superRefine((data, ctx) => {
    const selectorModes = [
        data.menuItemIdsAny.length > 0,
        data.menuItemIdsAll.length > 0,
        data.allMenuItems,
    ].filter(Boolean).length;

    if (selectorModes !== 1) {
        ctx.addIssue({
            code: "custom",
            path: ["menuItemIdsAny"],
            message: "Exactly one of menuItemIdsAny, menuItemIdsAll, or allMenuItems must be set",
        });
    }

    if (data.quantityExact !== undefined && (data.quantityMin !== undefined || data.quantityMax !== undefined)) {
        ctx.addIssue({
            code: "custom",
            path: ["quantityExact"],
            message: "quantityExact cannot be combined with quantityMin or quantityMax",
        });
    }

    if (
        data.quantityMin !== undefined &&
        data.quantityMax !== undefined &&
        data.quantityMax < data.quantityMin
    ) {
        ctx.addIssue({
            code: "custom",
            path: ["quantityMax"],
            message: "quantityMax must be greater than or equal to quantityMin",
        });
    }
}).describe("Selector criteria for dynamically resolving menu-set membership");

// ============================================================================
// MENU SET SCHEMA
// ============================================================================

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
export const MenuSetSchema = BaseModelSchema.safeExtend({
    code: z.string().min(1).nullable().optional().describe("Stable internal code for idempotent integration matching"),
    name: z.string().min(1, "Menu set name is required").describe("Menu set name"),
    description: z.string().nullable().optional().describe("Menu set description"),
    channelMappings: z.array(MenuSetChannelMappingSchema).nullable().optional().describe("Per-channel menu set ID mappings"),
    targetingMode: z.enum(MenuSetTargetingMode).default(MenuSetTargetingMode.EXPLICIT).describe("How this set selects its members. Defaults to EXPLICIT."),
    pricingMode: z.enum(MenuSetPricingMode).default(MenuSetPricingMode.SUM_OF_ITEMS).describe("How set pricing is resolved. Defaults to SUM_OF_ITEMS."),
    fixedPrice: z.number().nonnegative().nullable().optional().describe("Set price when pricing mode is FIXED"),
    items: z.array(MenuSetItemSchema).nullable().optional().describe("Explicit menu members for EXPLICIT targeting"),
    selector: MenuSetSelectorSchema.nullable().optional().describe("Selector definition for SELECTOR targeting"),
    isActive: z.boolean().default(true).describe("Whether this menu set is active. Defaults to true."),
    imageUrl: z.url().nullable().optional().describe("Public image URL for the menu set"),
    imageUrls: z.array(z.url()).nullable().optional().describe("Public image URLs for the menu set"),
    displayOrder: z.number().int().nullable().optional().describe("Display order in catalog"),
    metadata: z.record(z.string(), z.any()).nullable().optional().describe("Additional metadata for menu set-specific extensions and integrations"),
    draft: CatalogItemDraftStatusSchema.nullable().optional().describe("Pending change of the working draft; absent when the set has none. Read-only."),
}).superRefine((data, ctx) => {
    if (data.pricingMode === MenuSetPricingMode.FIXED && (data.fixedPrice === undefined || data.fixedPrice === null)) {
        ctx.addIssue({
            code: "custom",
            path: ["fixedPrice"],
            message: "fixedPrice is required when pricingMode is FIXED",
        });
    }

    if (data.pricingMode === MenuSetPricingMode.SUM_OF_ITEMS && data.fixedPrice != null) {
        ctx.addIssue({
            code: "custom",
            path: ["fixedPrice"],
            message: "fixedPrice must be null or omitted when pricingMode is SUM_OF_ITEMS",
        });
    }

    if (data.targetingMode === MenuSetTargetingMode.EXPLICIT) {
        if (!data.items || data.items.length === 0) {
            ctx.addIssue({
                code: "custom",
                path: ["items"],
                message: "items is required when targetingMode is EXPLICIT",
            });
        }

        if (data.selector != null) {
            ctx.addIssue({
                code: "custom",
                path: ["selector"],
                message: "selector must be null or omitted when targetingMode is EXPLICIT",
            });
        }
    }

    if (data.targetingMode === MenuSetTargetingMode.SELECTOR) {
        if (data.selector == null) {
            ctx.addIssue({
                code: "custom",
                path: ["selector"],
                message: "selector is required when targetingMode is SELECTOR",
            });
        }

        if (data.items && data.items.length > 0) {
            ctx.addIssue({
                code: "custom",
                path: ["items"],
                message: "items must be empty when targetingMode is SELECTOR",
            });
        }
    }

    if (!data.items || data.items.length === 0) {
        return;
    }

    const seenItemKeys = new Set<string>();
    for (const [index, item] of data.items.entries()) {
        const itemKey = `${item.menuItemId}::${item.menuItemVariantId}`;
        if (seenItemKeys.has(itemKey)) {
            ctx.addIssue({
                code: "custom",
                path: ["items", index],
                message: "Duplicate menuItemId + menuItemVariantId combination is not allowed in a menu set",
            });
        }
        seenItemKeys.add(itemKey);
    }
});

// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================

/**
 * Schema for creating a new menu set.
 * Omits auto-generated and read-only fields.
 */
export const CreateMenuSetSchema = MenuSetSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    draft: true,
});

/**
 * Schema for updating an existing menu set.
 * All fields optional except id; omitted fields are left unchanged.
 */
export const UpdateMenuSetSchema = withoutUpdateDefaults(CreateMenuSetSchema.partial().safeExtend({
    id: z.string().describe("ID of the menu set to update"),
}));

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type MenuSetItem = z.infer<typeof MenuSetItemSchema>;
export type MenuSetChannelMapping = z.infer<typeof MenuSetChannelMappingSchema>;
export type MenuSetSelector = z.infer<typeof MenuSetSelectorSchema>;
export type MenuSet = z.infer<typeof MenuSetSchema>;
export type CreateMenuSet = z.input<typeof CreateMenuSetSchema>;
export type UpdateMenuSet = z.input<typeof UpdateMenuSetSchema>;
