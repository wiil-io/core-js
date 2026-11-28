import { z } from "zod";
import { BaseModelSchema } from "../../base.schema";
import {
    BusinessIntegrationChannelMappingBaseSchema,
    CatalogItemDraftStatusSchema,
    CreateDisplayOrderPlacementSchema,
} from "../../type-definitions";
import { withoutUpdateDefaults } from "../../utils/update-schema.utils";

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
export const ModifierGroupChannelMappingSchema = BusinessIntegrationChannelMappingBaseSchema.safeExtend({
    externalModifierGroupId: z.string().describe("External modifier group ID for this specific channel"),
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
export const ModifierOptionChannelMappingSchema = BusinessIntegrationChannelMappingBaseSchema.safeExtend({
    externalModifierOptionId: z.string().describe("External modifier option ID for this specific channel"),
    externalModifierGroupId: z.string().nullable().optional().describe("Optional external parent modifier group ID in this channel"),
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
export const ModifierOptionSchema = BaseModelSchema.safeExtend({
    locationId: z.string().nullable().optional().describe("Location ID for location-specific modifiers"),
    modifierGroupId: z.string().describe("Parent modifier group ID"),
    name: z.string().min(1).describe("Modifier option name (e.g., Large, Extra Cheese)"),
    description: z.string().optional().describe("Optional customer-facing explanation of the modifier option"),
    priceDelta: z.number().default(0).describe("Price adjustment for selecting this option. Defaults to 0."),
    isDefault: z.boolean().default(false).describe("Whether this option is selected by default. Defaults to false."),
    displayOrder: z.number().int().nonnegative().default(0).describe("Zero-based display order within the modifier group. Defaults to 0."),
    channelMappings: z.array(ModifierOptionChannelMappingSchema).nullable().optional().describe("Per-channel modifier option ID mappings"),
    isActive: z.boolean().default(true).describe("Whether customers may currently select this option. Defaults to true."),
    draft: CatalogItemDraftStatusSchema.nullable().optional().describe("Pending change of the working draft; absent when the option has none. Read-only."),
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
export const ModifierGroupSchema = BaseModelSchema.safeExtend({
    locationId: z.string().nullable().optional().describe("Location ID for location-specific modifiers"),
    name: z.string().min(1).describe("Modifier group name (e.g., Size, Add-ons)"),
    description: z.string().optional().describe("Optional customer-facing explanation of the modifier group"),
    options: z.array(ModifierOptionSchema).min(1, "At least one modifier option is required").describe("Modifier options within this group"),
    minSelection: z.number().int().nonnegative().default(0).describe("Minimum number of options a customer must select. Defaults to 0."),
    maxSelection: z.number().int().positive().optional().describe("Optional maximum number of options a customer may select"),
    isRequired: z.boolean().default(false).describe("Whether the customer must make a selection from this group. Defaults to false."),
    displayOrder: z.number().int().nonnegative().default(0).describe("Zero-based display order among modifier groups. Defaults to 0."),
    channelMappings: z.array(ModifierGroupChannelMappingSchema).nullable().optional().describe("Per-channel modifier group ID mappings"),
    isActive: z.boolean().default(true).describe("Whether this modifier group is currently available. Defaults to true."),
    trackStock: z.boolean().default(false).describe("Whether menu stock counts of this group's options apply. Off by default: an option's count limits orders and availability only while its modifier group tracks stock."),
    draft: CatalogItemDraftStatusSchema.nullable().optional().describe("Pending change of the working draft; absent when the group has none. Read-only."),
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
export const ModifierOptionOverrideSchema = z.object({
    modifierOptionId: z.string().describe("Target modifier option ID"),
    priceDeltaOverride: z.number().optional().describe("Override price delta"),
    isDefaultOverride: z.boolean().optional().describe("Override default selection"),
    displayOrderOverride: z.number().int().optional().describe("Override display order"),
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
export const ItemModifierBindingSchema = BaseModelSchema.safeExtend({
    locationId: z.string().nullable().optional().describe("Location ID for location-specific bindings"),
    menuItemId: z.string().optional().describe("Menu item ID target"),
    menuItemVariantId: z.string().optional().describe("Optional menu item variant ID target; only with menuItemId"),
    menuSetId: z.string().optional().describe("Optional menu set ID target"),
    modifierGroupId: z.string().describe("Modifier group attached to the target menu item or menu set"),
    isRequiredOverride: z.boolean().optional().describe("Optional binding-specific override for whether a selection is required"),
    minSelectionOverride: z.number().int().nonnegative().optional().describe("Optional binding-specific minimum selection count"),
    maxSelectionOverride: z.number().int().positive().optional().describe("Optional binding-specific maximum selection count"),
    excludedOptionIds: z.array(z.string()).optional().describe("Option IDs to exclude from this binding"),
    optionOverrides: z.array(ModifierOptionOverrideSchema).optional().describe("Per-option overrides for this binding"),
    displayOrder: z.number().int().nonnegative().default(0).describe("Zero-based order of this modifier group on the bound target. Defaults to 0."),
    isActive: z.boolean().default(true).describe("Whether this modifier binding is currently applied. Defaults to true."),
    draft: CatalogItemDraftStatusSchema.nullable().optional().describe("Pending change of the working draft; absent when the binding has none. Read-only."),
}).superRefine((data, ctx) => {
    if (
        data.minSelectionOverride !== undefined &&
        data.maxSelectionOverride !== undefined &&
        data.maxSelectionOverride < data.minSelectionOverride
    ) {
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
export const AppliedModifierSchema = z.object({
    modifierGroupId: z.string().optional().describe("Internal modifier group ID"),
    modifierOptionId: z.string().optional().describe("Internal modifier option ID"),
    externalModifierGroupId: z.string().optional().describe("External modifier group ID"),
    externalModifierOptionId: z.string().optional().describe("External modifier option ID"),
    groupName: z.string().min(1).describe("Modifier group name"),
    optionName: z.string().min(1).describe("Modifier option name"),
    quantity: z.number().int().positive().default(1).describe("Quantity of this modifier. Defaults to 1."),
    priceDelta: z.number().default(0).describe("Price adjustment for this modifier. Defaults to 0."),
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
export const ModifierOptionViewSchema = z.object({
    id: z.string().describe("Modifier option ID"),
    name: z.string().min(1).describe("Option name"),
    description: z.string().optional().describe("Option description"),
    priceDelta: z.number().default(0).describe("Price adjustment"),
    isDefault: z.boolean().default(false).describe("Whether this is the default option"),
    displayOrder: z.number().int().nonnegative().default(0).describe("Display order"),
    channelMappings: z.array(ModifierOptionChannelMappingSchema).nullable().optional().describe("Channel mappings"),
    isActive: z.boolean().default(true).describe("Whether active"),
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
export const ModifierGroupViewSchema = z.object({
    id: z.string().describe("Modifier group ID"),
    name: z.string().min(1).describe("Group name"),
    description: z.string().optional().describe("Group description"),
    displayOrder: z.number().int().nonnegative().default(0).describe("Display order"),
    channelMappings: z.array(ModifierGroupChannelMappingSchema).nullable().optional().describe("Channel mappings"),
    isActive: z.boolean().default(true).describe("Whether active"),
    isRequired: z.boolean().default(false).describe("Whether required"),
    minSelection: z.number().int().nonnegative().default(0).describe("Minimum selections"),
    maxSelection: z.number().int().positive().optional().describe("Maximum selections"),
    options: z.array(ModifierOptionViewSchema).default([]).describe("Options in this group"),
});

// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================

/**
 * Schema for creating a new modifier option.
 * Omits auto-generated and read-only fields; accepts an optional create-time placement.
 */
export const CreateModifierOptionSchema = ModifierOptionSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    draft: true,
}).safeExtend({
    placement: CreateDisplayOrderPlacementSchema.optional().describe("Optional placement among the group's options; takes precedence over displayOrder"),
});

/**
 * Schema for an option created together with its modifier group.
 * The parent group ID is assigned by the server.
 */
export const CreateModifierGroupOptionSchema = CreateModifierOptionSchema.omit({
    modifierGroupId: true,
});

/**
 * Schema for creating a new modifier group together with its options.
 * Omits auto-generated and read-only fields; accepts an optional create-time placement.
 */
export const CreateModifierGroupSchema = ModifierGroupSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    draft: true,
    options: true,
}).safeExtend({
    options: z.array(CreateModifierGroupOptionSchema).min(1, "At least one modifier option is required").describe("Modifier options within this group"),
    placement: CreateDisplayOrderPlacementSchema.optional().describe("Optional placement among modifier groups; takes precedence over displayOrder"),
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
export const CreateItemModifierBindingSchema = ItemModifierBindingSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    draft: true,
}).safeExtend({
    placement: CreateDisplayOrderPlacementSchema.optional().describe("Optional placement among the bound target's modifier groups; takes precedence over displayOrder"),
});

/**
 * Schema for updating an existing modifier option.
 * All fields optional except id; omitted fields are left unchanged.
 */
export const UpdateModifierOptionSchema = withoutUpdateDefaults(CreateModifierOptionSchema.partial().safeExtend({
    id: z.string().describe("ID of the modifier option to update"),
}));

/**
 * Schema for updating an existing modifier group.
 * All fields optional except id; omitted fields are left unchanged.
 * When `options` is provided, it replaces the group's options.
 */
export const UpdateModifierGroupSchema = withoutUpdateDefaults(CreateModifierGroupSchema.partial().safeExtend({
    id: z.string().describe("ID of the modifier group to update"),
}));

/**
 * Schema for updating an existing item modifier binding.
 * All fields optional except id; omitted fields are left unchanged.
 */
export const UpdateItemModifierBindingSchema = withoutUpdateDefaults(CreateItemModifierBindingSchema.partial().safeExtend({
    id: z.string().describe("ID of the item modifier binding to update"),
}));

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type ModifierOption = z.infer<typeof ModifierOptionSchema>;
export type ModifierGroup = z.infer<typeof ModifierGroupSchema>;
export type ModifierOptionOverride = z.infer<typeof ModifierOptionOverrideSchema>;
export type ItemModifierBinding = z.infer<typeof ItemModifierBindingSchema>;
export type AppliedModifier = z.infer<typeof AppliedModifierSchema>;
export type ModifierOptionView = z.infer<typeof ModifierOptionViewSchema>;
export type ModifierGroupView = z.infer<typeof ModifierGroupViewSchema>;
export type ModifierGroupChannelMapping = z.infer<typeof ModifierGroupChannelMappingSchema>;
export type ModifierOptionChannelMapping = z.infer<typeof ModifierOptionChannelMappingSchema>;
export type CreateModifierOption = z.input<typeof CreateModifierOptionSchema>;
export type CreateModifierGroupOption = z.input<typeof CreateModifierGroupOptionSchema>;
export type CreateModifierGroup = z.input<typeof CreateModifierGroupSchema>;
export type CreateItemModifierBinding = z.input<typeof CreateItemModifierBindingSchema>;
export type UpdateModifierOption = z.input<typeof UpdateModifierOptionSchema>;
export type UpdateModifierGroup = z.input<typeof UpdateModifierGroupSchema>;
export type UpdateItemModifierBinding = z.input<typeof UpdateItemModifierBindingSchema>;
