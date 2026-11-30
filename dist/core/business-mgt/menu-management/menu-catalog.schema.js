"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MenuItemCatalogSchema = void 0;
const zod_1 = require("zod");
const menu_config_schema_1 = require("./menu-config.schema");
const menu_item_variant_schema_1 = require("./menu-item-variant.schema");
const modifier_schema_1 = require("./modifier.schema");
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
exports.MenuItemCatalogSchema = menu_config_schema_1.BusinessMenuItemSchema.safeExtend({
    variants: zod_1.z.array(menu_item_variant_schema_1.MenuItemVariantSchema).min(1, "Every menu item must have at least one variant").describe("Menu item variants for selection"),
    priceRange: zod_1.z.object({
        min: zod_1.z.number().nonnegative().describe("Minimum price across variants"),
        max: zod_1.z.number().nonnegative().describe("Maximum price across variants"),
    }).nullable().optional().describe("Resolved min/max price across variants"),
    isVariantSelectable: zod_1.z.boolean().default(true).describe("Whether this menu item requires/uses variant selection"),
    modifierGroups: zod_1.z.array(modifier_schema_1.ModifierGroupViewSchema).default([]).describe("Hydrated modifier groups with merged binding overrides and options"),
});
