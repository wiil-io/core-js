import { z } from "zod";
import { BusinessMenuItemSchema } from "./menu-config.schema";
import { MenuItemVariantSchema } from "./menu-item-variant.schema";
import { ModifierGroupViewSchema } from "./modifier.schema";

/**
 * @fileoverview Menu item catalog schema definitions for business management.
 * @module business-mgt/menu-catalog
 *
 * The menu item catalog view is the API's menu item representation: the menu item
 * together with its variants, resolved price range, and hydrated modifier groups.
 */

// ============================================================================
// CATALOG SCHEMAS
// ============================================================================

/**
 * Menu item catalog schema.
 * Menu item with its variants, price range, and modifier groups. Carries every
 * {@link BusinessMenuItemSchema} field, including `requiresAmount` and `taxRuleIds`.
 *
 * @typedef {Object} MenuItemCatalog
 * @property {MenuItemVariant[]} variants - Menu item variants for selection (at least one)
 * @property {Object} [priceRange] - Resolved min/max price across variants
 * @property {boolean} isVariantSelectable - Whether this menu item requires variant selection
 * @property {ModifierGroupView[]} modifierGroups - Hydrated modifier groups with options
 */
export const MenuItemCatalogSchema = BusinessMenuItemSchema.safeExtend({
    variants: z.array(MenuItemVariantSchema).min(1, "Every menu item must have at least one variant").describe("Menu item variants for selection"),
    priceRange: z.object({
        min: z.number().nonnegative().describe("Minimum price across variants"),
        max: z.number().nonnegative().describe("Maximum price across variants"),
    }).nullable().optional().describe("Resolved min/max price across variants"),
    isVariantSelectable: z.boolean().default(true).describe("Whether this menu item requires/uses variant selection"),
    modifierGroups: z.array(ModifierGroupViewSchema).default([]).describe("Hydrated modifier groups with merged binding overrides and options"),
});

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type MenuItemCatalog = z.infer<typeof MenuItemCatalogSchema>;
