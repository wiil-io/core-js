"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateItemModifierBindingSchema = exports.UpdateModifierGroupSchema = exports.UpdateModifierOptionSchema = exports.CreateItemModifierBindingSchema = exports.CreateModifierGroupSchema = exports.CreateModifierGroupOptionSchema = exports.CreateModifierOptionSchema = exports.ModifierGroupViewSchema = exports.ModifierOptionViewSchema = exports.AppliedModifierSchema = exports.ItemModifierBindingSchema = exports.ModifierOptionOverrideSchema = exports.ModifierGroupSchema = exports.ModifierOptionSchema = exports.ModifierOptionChannelMappingSchema = exports.ModifierGroupChannelMappingSchema = void 0;
const zod_1 = require("zod");
const base_schema_1 = require("../../base.schema");
const type_definitions_1 = require("../../type-definitions");
const update_schema_utils_1 = require("../../utils/update-schema.utils");
/**
 * @fileoverview Modifier schema definitions for business management.
 * @module business-mgt/modifier
 *
 * Includes modifier groups, options, bindings, and applied modifiers
 * for menu item customization (e.g., sizes, add-ons, toppings).
 */
// ============================================================================
// CHANNEL MAPPING SCHEMAS
// ============================================================================
/**
 * Modifier group channel mapping schema.
 * Maps a modifier group to its ID on an external platform integration.
 *
 * @typedef {Object} ModifierGroupChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider
 * @property {string} externalModifierGroupId - External modifier group ID for synchronization
 */
exports.ModifierGroupChannelMappingSchema = type_definitions_1.BusinessIntegrationChannelMappingBaseSchema.safeExtend({
    externalModifierGroupId: zod_1.z.string().describe("External modifier group ID for this specific channel"),
}).describe("Per-channel external modifier group ID mapping");
/**
 * Modifier option channel mapping schema.
 * Maps a modifier option to its ID on an external platform integration.
 *
 * @typedef {Object} ModifierOptionChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider
 * @property {string} externalModifierOptionId - External modifier option ID for synchronization
 * @property {string} [externalModifierGroupId] - Optional external parent modifier group ID
 */
exports.ModifierOptionChannelMappingSchema = type_definitions_1.BusinessIntegrationChannelMappingBaseSchema.safeExtend({
    externalModifierOptionId: zod_1.z.string().describe("External modifier option ID for this specific channel"),
    externalModifierGroupId: zod_1.z.string().nullable().optional().describe("Optional external parent modifier group ID in this channel"),
}).describe("Per-channel external modifier option ID mapping");
// ============================================================================
// MODIFIER OPTION SCHEMA
// ============================================================================
/**
 * Modifier option schema.
 * Individual option within a modifier group.
 *
 * @typedef {Object} ModifierOption
 * @property {string} [locationId] - Location ID for location-specific modifiers
 * @property {string} modifierGroupId - Parent modifier group ID
 * @property {string} name - Modifier option name (e.g., Large, Extra Cheese)
 * @property {string} [description] - Modifier option description
 * @property {number} priceDelta - Price adjustment for selecting this option
 * @property {boolean} isDefault - Whether this is the default option
 * @property {number} displayOrder - Display order within the group
 * @property {ModifierOptionChannelMapping[]} [channelMappings] - Per-channel mappings
 * @property {boolean} isActive - Whether this option is active
 * @property {CatalogItemDraftStatus} [draft] - Pending change of the working draft (read-only)
 */
exports.ModifierOptionSchema = base_schema_1.BaseModelSchema.safeExtend({
    locationId: zod_1.z.string().nullable().optional().describe("Location ID for location-specific modifiers"),
    modifierGroupId: zod_1.z.string().describe("Parent modifier group ID"),
    name: zod_1.z.string().min(1).describe("Modifier option name (e.g., Large, Extra Cheese)"),
    description: zod_1.z.string().optional().describe("Optional customer-facing explanation of the modifier option"),
    priceDelta: zod_1.z.number().default(0).describe("Price adjustment for selecting this option. Defaults to 0."),
    isDefault: zod_1.z.boolean().default(false).describe("Whether this option is selected by default. Defaults to false."),
    displayOrder: zod_1.z.number().int().nonnegative().default(0).describe("Zero-based display order within the modifier group. Defaults to 0."),
    channelMappings: zod_1.z.array(exports.ModifierOptionChannelMappingSchema).nullable().optional().describe("Per-channel modifier option ID mappings"),
    isActive: zod_1.z.boolean().default(true).describe("Whether customers may currently select this option. Defaults to true."),
    draft: type_definitions_1.CatalogItemDraftStatusSchema.nullable().optional().describe("Pending change of the working draft; absent when the option has none. Read-only."),
});
// ============================================================================
// MODIFIER GROUP SCHEMA
// ============================================================================
/**
 * Modifier group schema.
 * Group of related modifier options (e.g., Size, Add-ons, Toppings).
 *
 * @typedef {Object} ModifierGroup
 * @property {string} [locationId] - Location ID for location-specific modifiers
 * @property {string} name - Modifier group name (e.g., Size, Add-ons)
 * @property {string} [description] - Modifier group description
 * @property {ModifierOption[]} options - Modifier options within this group
 * @property {number} minSelection - Minimum number of options that must be selected
 * @property {number} [maxSelection] - Maximum number of options that can be selected
 * @property {boolean} isRequired - Whether selection from this group is required
 * @property {number} displayOrder - Display order among modifier groups
 * @property {ModifierGroupChannelMapping[]} [channelMappings] - Per-channel mappings
 * @property {boolean} isActive - Whether this group is active
 * @property {boolean} trackStock - Whether option stock counts apply
 * @property {CatalogItemDraftStatus} [draft] - Pending change of the working draft (read-only)
 */
exports.ModifierGroupSchema = base_schema_1.BaseModelSchema.safeExtend({
    locationId: zod_1.z.string().nullable().optional().describe("Location ID for location-specific modifiers"),
    name: zod_1.z.string().min(1).describe("Modifier group name (e.g., Size, Add-ons)"),
    description: zod_1.z.string().optional().describe("Optional customer-facing explanation of the modifier group"),
    options: zod_1.z.array(exports.ModifierOptionSchema).min(1, "At least one modifier option is required").describe("Modifier options within this group"),
    minSelection: zod_1.z.number().int().nonnegative().default(0).describe("Minimum number of options a customer must select. Defaults to 0."),
    maxSelection: zod_1.z.number().int().positive().optional().describe("Optional maximum number of options a customer may select"),
    isRequired: zod_1.z.boolean().default(false).describe("Whether the customer must make a selection from this group. Defaults to false."),
    displayOrder: zod_1.z.number().int().nonnegative().default(0).describe("Zero-based display order among modifier groups. Defaults to 0."),
    channelMappings: zod_1.z.array(exports.ModifierGroupChannelMappingSchema).nullable().optional().describe("Per-channel modifier group ID mappings"),
    isActive: zod_1.z.boolean().default(true).describe("Whether this modifier group is currently available. Defaults to true."),
    trackStock: zod_1.z.boolean().default(false).describe("Whether menu stock counts of this group's options apply. Off by default: an option's count limits orders and availability only while its modifier group tracks stock."),
    draft: type_definitions_1.CatalogItemDraftStatusSchema.nullable().optional().describe("Pending change of the working draft; absent when the group has none. Read-only."),
}).superRefine((data, ctx) => {
    if (data.maxSelection !== undefined && data.maxSelection < data.minSelection) {
        ctx.addIssue({
            code: "custom",
            path: ["maxSelection"],
            message: "maxSelection must be greater than or equal to minSelection",
        });
    }
});
// ============================================================================
// BINDING SCHEMAS
// ============================================================================
/**
 * Modifier option override schema.
 * Per-option override within a binding.
 *
 * @typedef {Object} ModifierOptionOverride
 * @property {string} modifierOptionId - Target modifier option ID
 * @property {number} [priceDeltaOverride] - Override price delta
 * @property {boolean} [isDefaultOverride] - Override default selection
 * @property {number} [displayOrderOverride] - Override display order
 */
exports.ModifierOptionOverrideSchema = zod_1.z.object({
    modifierOptionId: zod_1.z.string().describe("Target modifier option ID"),
    priceDeltaOverride: zod_1.z.number().optional().describe("Override price delta"),
    isDefaultOverride: zod_1.z.boolean().optional().describe("Override default selection"),
    displayOrderOverride: zod_1.z.number().int().optional().describe("Override display order"),
}).describe("Per-option override within a binding");
/**
 * Item modifier binding schema.
 * Attaches a modifier group to exactly one menu item (optionally one of its variants) or menu set.
 *
 * @typedef {Object} ItemModifierBinding
 * @property {string} [locationId] - Location ID for location-specific bindings
 * @property {string} [menuItemId] - Menu item ID target
 * @property {string} [menuItemVariantId] - Menu item variant ID target
 * @property {string} [menuSetId] - Menu set ID target
 * @property {string} modifierGroupId - Modifier group ID to bind
 * @property {boolean} [isRequiredOverride] - Override isRequired from modifier group
 * @property {number} [minSelectionOverride] - Override minSelection
 * @property {number} [maxSelectionOverride] - Override maxSelection
 * @property {string[]} [excludedOptionIds] - Option IDs to exclude from this binding
 * @property {ModifierOptionOverride[]} [optionOverrides] - Per-option overrides
 * @property {number} displayOrder - Display order on the bound target
 * @property {boolean} isActive - Whether this binding is active
 * @property {CatalogItemDraftStatus} [draft] - Pending change of the working draft (read-only)
 */
exports.ItemModifierBindingSchema = base_schema_1.BaseModelSchema.safeExtend({
    locationId: zod_1.z.string().nullable().optional().describe("Location ID for location-specific bindings"),
    menuItemId: zod_1.z.string().optional().describe("Menu item ID target"),
    menuItemVariantId: zod_1.z.string().optional().describe("Optional menu item variant ID target; only with menuItemId"),
    menuSetId: zod_1.z.string().optional().describe("Optional menu set ID target"),
    modifierGroupId: zod_1.z.string().describe("Modifier group attached to the target menu item or menu set"),
    isRequiredOverride: zod_1.z.boolean().optional().describe("Optional binding-specific override for whether a selection is required"),
    minSelectionOverride: zod_1.z.number().int().nonnegative().optional().describe("Optional binding-specific minimum selection count"),
    maxSelectionOverride: zod_1.z.number().int().positive().optional().describe("Optional binding-specific maximum selection count"),
    excludedOptionIds: zod_1.z.array(zod_1.z.string()).optional().describe("Option IDs to exclude from this binding"),
    optionOverrides: zod_1.z.array(exports.ModifierOptionOverrideSchema).optional().describe("Per-option overrides for this binding"),
    displayOrder: zod_1.z.number().int().nonnegative().default(0).describe("Zero-based order of this modifier group on the bound target. Defaults to 0."),
    isActive: zod_1.z.boolean().default(true).describe("Whether this modifier binding is currently applied. Defaults to true."),
    draft: type_definitions_1.CatalogItemDraftStatusSchema.nullable().optional().describe("Pending change of the working draft; absent when the binding has none. Read-only."),
}).superRefine((data, ctx) => {
    if (data.minSelectionOverride !== undefined &&
        data.maxSelectionOverride !== undefined &&
        data.maxSelectionOverride < data.minSelectionOverride) {
        ctx.addIssue({
            code: "custom",
            path: ["maxSelectionOverride"],
            message: "maxSelectionOverride must be greater than or equal to minSelectionOverride",
        });
    }
    const hasMenuItemTarget = !!data.menuItemId;
    const hasMenuSetTarget = !!data.menuSetId;
    if (hasMenuItemTarget === hasMenuSetTarget) {
        ctx.addIssue({
            code: "custom",
            path: ["menuItemId"],
            message: "Exactly one of menuItemId or menuSetId is required",
        });
    }
    if (data.menuItemVariantId && !hasMenuItemTarget) {
        ctx.addIssue({
            code: "custom",
            path: ["menuItemVariantId"],
            message: "menuItemVariantId can only be provided when menuItemId is set",
        });
    }
});
// ============================================================================
// APPLIED MODIFIER SCHEMA
// ============================================================================
/**
 * Applied modifier schema.
 * Modifier selected on an order item.
 *
 * @typedef {Object} AppliedModifier
 * @property {string} [modifierGroupId] - Internal modifier group ID
 * @property {string} [modifierOptionId] - Internal modifier option ID
 * @property {string} [externalModifierGroupId] - External modifier group ID
 * @property {string} [externalModifierOptionId] - External modifier option ID
 * @property {string} groupName - Modifier group name
 * @property {string} optionName - Modifier option name
 * @property {number} quantity - Quantity of this modifier
 * @property {number} priceDelta - Price adjustment for this modifier
 */
exports.AppliedModifierSchema = zod_1.z.object({
    modifierGroupId: zod_1.z.string().optional().describe("Internal modifier group ID"),
    modifierOptionId: zod_1.z.string().optional().describe("Internal modifier option ID"),
    externalModifierGroupId: zod_1.z.string().optional().describe("External modifier group ID"),
    externalModifierOptionId: zod_1.z.string().optional().describe("External modifier option ID"),
    groupName: zod_1.z.string().min(1).describe("Modifier group name"),
    optionName: zod_1.z.string().min(1).describe("Modifier option name"),
    quantity: zod_1.z.number().int().positive().default(1).describe("Quantity of this modifier. Defaults to 1."),
    priceDelta: zod_1.z.number().default(0).describe("Price adjustment for this modifier. Defaults to 0."),
});
// ============================================================================
// VIEW SCHEMAS
// ============================================================================
/**
 * Modifier option view schema.
 * Option as hydrated into a menu item catalog view.
 *
 * @typedef {Object} ModifierOptionView
 * @property {string} id - Modifier option ID
 * @property {string} name - Option name
 * @property {string} [description] - Option description
 * @property {number} priceDelta - Price adjustment
 * @property {boolean} isDefault - Whether this is the default option
 * @property {number} displayOrder - Display order
 * @property {ModifierOptionChannelMapping[]} [channelMappings] - Channel mappings
 * @property {boolean} isActive - Whether active
 */
exports.ModifierOptionViewSchema = zod_1.z.object({
    id: zod_1.z.string().describe("Modifier option ID"),
    name: zod_1.z.string().min(1).describe("Option name"),
    description: zod_1.z.string().optional().describe("Option description"),
    priceDelta: zod_1.z.number().default(0).describe("Price adjustment"),
    isDefault: zod_1.z.boolean().default(false).describe("Whether this is the default option"),
    displayOrder: zod_1.z.number().int().nonnegative().default(0).describe("Display order"),
    channelMappings: zod_1.z.array(exports.ModifierOptionChannelMappingSchema).nullable().optional().describe("Channel mappings"),
    isActive: zod_1.z.boolean().default(true).describe("Whether active"),
});
/**
 * Modifier group view schema.
 * Group as hydrated into a menu item catalog view, with binding overrides merged.
 *
 * @typedef {Object} ModifierGroupView
 * @property {string} id - Modifier group ID
 * @property {string} name - Group name
 * @property {string} [description] - Group description
 * @property {number} displayOrder - Display order
 * @property {ModifierGroupChannelMapping[]} [channelMappings] - Channel mappings
 * @property {boolean} isActive - Whether active
 * @property {boolean} isRequired - Whether required
 * @property {number} minSelection - Minimum selections
 * @property {number} [maxSelection] - Maximum selections
 * @property {ModifierOptionView[]} options - Options in this group
 */
exports.ModifierGroupViewSchema = zod_1.z.object({
    id: zod_1.z.string().describe("Modifier group ID"),
    name: zod_1.z.string().min(1).describe("Group name"),
    description: zod_1.z.string().optional().describe("Group description"),
    displayOrder: zod_1.z.number().int().nonnegative().default(0).describe("Display order"),
    channelMappings: zod_1.z.array(exports.ModifierGroupChannelMappingSchema).nullable().optional().describe("Channel mappings"),
    isActive: zod_1.z.boolean().default(true).describe("Whether active"),
    isRequired: zod_1.z.boolean().default(false).describe("Whether required"),
    minSelection: zod_1.z.number().int().nonnegative().default(0).describe("Minimum selections"),
    maxSelection: zod_1.z.number().int().positive().optional().describe("Maximum selections"),
    options: zod_1.z.array(exports.ModifierOptionViewSchema).default([]).describe("Options in this group"),
});
// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================
/**
 * Schema for creating a new modifier option.
 * Omits auto-generated and read-only fields; accepts an optional create-time placement.
 */
exports.CreateModifierOptionSchema = exports.ModifierOptionSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    draft: true,
}).safeExtend({
    placement: type_definitions_1.CreateDisplayOrderPlacementSchema.optional().describe("Optional placement among the group's options; takes precedence over displayOrder"),
});
/**
 * Schema for an option created together with its modifier group.
 * The parent group ID is assigned by the server.
 */
exports.CreateModifierGroupOptionSchema = exports.CreateModifierOptionSchema.omit({
    modifierGroupId: true,
});
/**
 * Schema for creating a new modifier group together with its options.
 * Omits auto-generated and read-only fields; accepts an optional create-time placement.
 */
exports.CreateModifierGroupSchema = exports.ModifierGroupSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    draft: true,
    options: true,
}).safeExtend({
    options: zod_1.z.array(exports.CreateModifierGroupOptionSchema).min(1, "At least one modifier option is required").describe("Modifier options within this group"),
    placement: type_definitions_1.CreateDisplayOrderPlacementSchema.optional().describe("Optional placement among modifier groups; takes precedence over displayOrder"),
}).superRefine((data, ctx) => {
    if (data.maxSelection !== undefined && data.maxSelection > data.options.length) {
        ctx.addIssue({
            code: "custom",
            path: ["maxSelection"],
            message: "maxSelection cannot exceed the number of provided options",
        });
    }
});
/**
 * Schema for creating a new item modifier binding.
 * Omits auto-generated and read-only fields; accepts an optional create-time placement.
 *
 * @property {CreateDisplayOrderPlacement} [placement] - Placement among the target's modifier groups
 */
exports.CreateItemModifierBindingSchema = exports.ItemModifierBindingSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    draft: true,
}).safeExtend({
    placement: type_definitions_1.CreateDisplayOrderPlacementSchema.optional().describe("Optional placement among the bound target's modifier groups; takes precedence over displayOrder"),
});
/**
 * Schema for updating an existing modifier option.
 * All fields optional except id; omitted fields are left unchanged.
 */
exports.UpdateModifierOptionSchema = (0, update_schema_utils_1.withoutUpdateDefaults)(exports.CreateModifierOptionSchema.partial().safeExtend({
    id: zod_1.z.string().describe("ID of the modifier option to update"),
}));
/**
 * Schema for updating an existing modifier group.
 * All fields optional except id; omitted fields are left unchanged.
 * When `options` is provided, it replaces the group's options.
 */
exports.UpdateModifierGroupSchema = (0, update_schema_utils_1.withoutUpdateDefaults)(exports.CreateModifierGroupSchema.partial().safeExtend({
    id: zod_1.z.string().describe("ID of the modifier group to update"),
}));
/**
 * Schema for updating an existing item modifier binding.
 * All fields optional except id; omitted fields are left unchanged.
 */
exports.UpdateItemModifierBindingSchema = (0, update_schema_utils_1.withoutUpdateDefaults)(exports.CreateItemModifierBindingSchema.partial().safeExtend({
    id: zod_1.z.string().describe("ID of the item modifier binding to update"),
}));
