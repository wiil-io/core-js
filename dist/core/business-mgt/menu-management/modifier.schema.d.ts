import { z } from "zod";
/**
 * @fileoverview Modifier schema definitions for business management.
 * @module business-mgt/modifier
 *
 * Includes modifier groups, options, bindings, and applied modifiers
 * for menu item customization (e.g., sizes, add-ons, toppings).
 */
/**
 * Modifier group channel mapping schema.
 * Maps a modifier group to its ID on an external platform integration.
 *
 * @typedef {Object} ModifierGroupChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider
 * @property {string} externalModifierGroupId - External modifier group ID for synchronization
 */
export declare const ModifierGroupChannelMappingSchema: z.ZodObject<{
    businessIntegrationConfigurationId: z.ZodString;
    businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
    externalModifierGroupId: z.ZodString;
}, z.core.$strip>;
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
export declare const ModifierOptionChannelMappingSchema: z.ZodObject<{
    businessIntegrationConfigurationId: z.ZodString;
    businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
    externalModifierOptionId: z.ZodString;
    externalModifierGroupId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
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
export declare const ModifierOptionSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    modifierGroupId: z.ZodString;
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    priceDelta: z.ZodDefault<z.ZodNumber>;
    isDefault: z.ZodDefault<z.ZodBoolean>;
    displayOrder: z.ZodDefault<z.ZodNumber>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalModifierOptionId: z.ZodString;
        externalModifierGroupId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    draft: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        state: z.ZodEnum<typeof import("../../type-definitions").CatalogItemDraftState>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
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
export declare const ModifierGroupSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    options: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        createdAt: z.ZodOptional<z.ZodNumber>;
        updatedAt: z.ZodOptional<z.ZodNumber>;
        locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        modifierGroupId: z.ZodString;
        name: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        priceDelta: z.ZodDefault<z.ZodNumber>;
        isDefault: z.ZodDefault<z.ZodBoolean>;
        displayOrder: z.ZodDefault<z.ZodNumber>;
        channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            businessIntegrationConfigurationId: z.ZodString;
            businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
            externalModifierOptionId: z.ZodString;
            externalModifierGroupId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>>>>;
        isActive: z.ZodDefault<z.ZodBoolean>;
        draft: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            state: z.ZodEnum<typeof import("../../type-definitions").CatalogItemDraftState>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>;
    minSelection: z.ZodDefault<z.ZodNumber>;
    maxSelection: z.ZodOptional<z.ZodNumber>;
    isRequired: z.ZodDefault<z.ZodBoolean>;
    displayOrder: z.ZodDefault<z.ZodNumber>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalModifierGroupId: z.ZodString;
    }, z.core.$strip>>>>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    trackStock: z.ZodDefault<z.ZodBoolean>;
    draft: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        state: z.ZodEnum<typeof import("../../type-definitions").CatalogItemDraftState>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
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
export declare const ModifierOptionOverrideSchema: z.ZodObject<{
    modifierOptionId: z.ZodString;
    priceDeltaOverride: z.ZodOptional<z.ZodNumber>;
    isDefaultOverride: z.ZodOptional<z.ZodBoolean>;
    displayOrderOverride: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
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
export declare const ItemModifierBindingSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    menuItemId: z.ZodOptional<z.ZodString>;
    menuItemVariantId: z.ZodOptional<z.ZodString>;
    menuSetId: z.ZodOptional<z.ZodString>;
    modifierGroupId: z.ZodString;
    isRequiredOverride: z.ZodOptional<z.ZodBoolean>;
    minSelectionOverride: z.ZodOptional<z.ZodNumber>;
    maxSelectionOverride: z.ZodOptional<z.ZodNumber>;
    excludedOptionIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    optionOverrides: z.ZodOptional<z.ZodArray<z.ZodObject<{
        modifierOptionId: z.ZodString;
        priceDeltaOverride: z.ZodOptional<z.ZodNumber>;
        isDefaultOverride: z.ZodOptional<z.ZodBoolean>;
        displayOrderOverride: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>>;
    displayOrder: z.ZodDefault<z.ZodNumber>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    draft: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        state: z.ZodEnum<typeof import("../../type-definitions").CatalogItemDraftState>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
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
export declare const AppliedModifierSchema: z.ZodObject<{
    modifierGroupId: z.ZodOptional<z.ZodString>;
    modifierOptionId: z.ZodOptional<z.ZodString>;
    externalModifierGroupId: z.ZodOptional<z.ZodString>;
    externalModifierOptionId: z.ZodOptional<z.ZodString>;
    groupName: z.ZodString;
    optionName: z.ZodString;
    quantity: z.ZodDefault<z.ZodNumber>;
    priceDelta: z.ZodDefault<z.ZodNumber>;
}, z.core.$strip>;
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
export declare const ModifierOptionViewSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    priceDelta: z.ZodDefault<z.ZodNumber>;
    isDefault: z.ZodDefault<z.ZodBoolean>;
    displayOrder: z.ZodDefault<z.ZodNumber>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalModifierOptionId: z.ZodString;
        externalModifierGroupId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>>;
    isActive: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>;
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
export declare const ModifierGroupViewSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    displayOrder: z.ZodDefault<z.ZodNumber>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalModifierGroupId: z.ZodString;
    }, z.core.$strip>>>>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    isRequired: z.ZodDefault<z.ZodBoolean>;
    minSelection: z.ZodDefault<z.ZodNumber>;
    maxSelection: z.ZodOptional<z.ZodNumber>;
    options: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        priceDelta: z.ZodDefault<z.ZodNumber>;
        isDefault: z.ZodDefault<z.ZodBoolean>;
        displayOrder: z.ZodDefault<z.ZodNumber>;
        channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            businessIntegrationConfigurationId: z.ZodString;
            businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
            externalModifierOptionId: z.ZodString;
            externalModifierGroupId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>>>>;
        isActive: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Schema for creating a new modifier option.
 * Omits auto-generated and read-only fields; accepts an optional create-time placement.
 */
export declare const CreateModifierOptionSchema: z.ZodObject<{
    description: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    isDefault: z.ZodDefault<z.ZodBoolean>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalModifierOptionId: z.ZodString;
        externalModifierGroupId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    displayOrder: z.ZodDefault<z.ZodNumber>;
    modifierGroupId: z.ZodString;
    priceDelta: z.ZodDefault<z.ZodNumber>;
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
 * Schema for an option created together with its modifier group.
 * The parent group ID is assigned by the server.
 */
export declare const CreateModifierGroupOptionSchema: z.ZodObject<{
    description: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    isDefault: z.ZodDefault<z.ZodBoolean>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalModifierOptionId: z.ZodString;
        externalModifierGroupId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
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
    displayOrder: z.ZodDefault<z.ZodNumber>;
    priceDelta: z.ZodDefault<z.ZodNumber>;
}, z.core.$strip>;
/**
 * Schema for creating a new modifier group together with its options.
 * Omits auto-generated and read-only fields; accepts an optional create-time placement.
 */
export declare const CreateModifierGroupSchema: z.ZodObject<{
    description: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    isActive: z.ZodDefault<z.ZodBoolean>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalModifierGroupId: z.ZodString;
    }, z.core.$strip>>>>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    displayOrder: z.ZodDefault<z.ZodNumber>;
    trackStock: z.ZodDefault<z.ZodBoolean>;
    minSelection: z.ZodDefault<z.ZodNumber>;
    maxSelection: z.ZodOptional<z.ZodNumber>;
    isRequired: z.ZodDefault<z.ZodBoolean>;
    options: z.ZodArray<z.ZodObject<{
        description: z.ZodOptional<z.ZodString>;
        name: z.ZodString;
        isDefault: z.ZodDefault<z.ZodBoolean>;
        isActive: z.ZodDefault<z.ZodBoolean>;
        channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            businessIntegrationConfigurationId: z.ZodString;
            businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
            externalModifierOptionId: z.ZodString;
            externalModifierGroupId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>>>>;
        locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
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
        displayOrder: z.ZodDefault<z.ZodNumber>;
        priceDelta: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>;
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
 * Schema for creating a new item modifier binding.
 * Omits auto-generated and read-only fields; accepts an optional create-time placement.
 *
 * @property {CreateDisplayOrderPlacement} [placement] - Placement among the target's modifier groups
 */
export declare const CreateItemModifierBindingSchema: z.ZodObject<{
    isActive: z.ZodDefault<z.ZodBoolean>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    menuItemId: z.ZodOptional<z.ZodString>;
    displayOrder: z.ZodDefault<z.ZodNumber>;
    modifierGroupId: z.ZodString;
    menuItemVariantId: z.ZodOptional<z.ZodString>;
    menuSetId: z.ZodOptional<z.ZodString>;
    isRequiredOverride: z.ZodOptional<z.ZodBoolean>;
    minSelectionOverride: z.ZodOptional<z.ZodNumber>;
    maxSelectionOverride: z.ZodOptional<z.ZodNumber>;
    excludedOptionIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    optionOverrides: z.ZodOptional<z.ZodArray<z.ZodObject<{
        modifierOptionId: z.ZodString;
        priceDeltaOverride: z.ZodOptional<z.ZodNumber>;
        isDefaultOverride: z.ZodOptional<z.ZodBoolean>;
        displayOrderOverride: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>>;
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
 * Schema for updating an existing modifier option.
 * All fields optional except id; omitted fields are left unchanged.
 */
export declare const UpdateModifierOptionSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    description: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    name: z.ZodOptional<z.ZodString>;
    isDefault: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    isActive: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    channelMappings: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalModifierOptionId: z.ZodString;
        externalModifierGroupId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>>>;
    locationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    displayOrder: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
    modifierGroupId: z.ZodOptional<z.ZodString>;
    priceDelta: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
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
 * Schema for updating an existing modifier group.
 * All fields optional except id; omitted fields are left unchanged.
 * When `options` is provided, it replaces the group's options.
 */
export declare const UpdateModifierGroupSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    description: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    name: z.ZodOptional<z.ZodString>;
    isActive: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    channelMappings: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalModifierGroupId: z.ZodString;
    }, z.core.$strip>>>>>;
    locationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    displayOrder: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
    trackStock: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    minSelection: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
    maxSelection: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    isRequired: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    options: z.ZodOptional<z.ZodArray<z.ZodObject<{
        description: z.ZodOptional<z.ZodString>;
        name: z.ZodString;
        isDefault: z.ZodDefault<z.ZodBoolean>;
        isActive: z.ZodDefault<z.ZodBoolean>;
        channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            businessIntegrationConfigurationId: z.ZodString;
            businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
            externalModifierOptionId: z.ZodString;
            externalModifierGroupId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>>>>;
        locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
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
        displayOrder: z.ZodDefault<z.ZodNumber>;
        priceDelta: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>>;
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
 * Schema for updating an existing item modifier binding.
 * All fields optional except id; omitted fields are left unchanged.
 */
export declare const UpdateItemModifierBindingSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    isActive: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    locationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    menuItemId: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    displayOrder: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
    modifierGroupId: z.ZodOptional<z.ZodString>;
    menuItemVariantId: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    menuSetId: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    isRequiredOverride: z.ZodOptional<z.ZodOptional<z.ZodBoolean>>;
    minSelectionOverride: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    maxSelectionOverride: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    excludedOptionIds: z.ZodOptional<z.ZodOptional<z.ZodArray<z.ZodString>>>;
    optionOverrides: z.ZodOptional<z.ZodOptional<z.ZodArray<z.ZodObject<{
        modifierOptionId: z.ZodString;
        priceDeltaOverride: z.ZodOptional<z.ZodNumber>;
        isDefaultOverride: z.ZodOptional<z.ZodBoolean>;
        displayOrderOverride: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>>>;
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
