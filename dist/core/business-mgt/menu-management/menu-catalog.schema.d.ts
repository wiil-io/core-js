import { z } from "zod";
/**
 * @fileoverview Menu item catalog schema definitions for business management.
 * @module business-mgt/menu-catalog
 *
 * The menu item catalog view is the API's menu item representation: the menu item
 * together with its variants, resolved price range, and hydrated modifier groups.
 */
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
export declare const MenuItemCatalogSchema: z.ZodObject<{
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
            businessIntegrationProvider: z.ZodEnum<typeof import("../..").BusinessIntegrationProvider>;
            externalCategoryId: z.ZodString;
        }, z.core.$strip>>>>;
        description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        isDefault: z.ZodDefault<z.ZodBoolean>;
        draft: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            state: z.ZodEnum<typeof import("../..").CatalogItemDraftState>;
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
        businessIntegrationProvider: z.ZodEnum<typeof import("../..").BusinessIntegrationProvider>;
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
        state: z.ZodEnum<typeof import("../..").CatalogItemDraftState>;
    }, z.core.$strip>>>;
    variants: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        createdAt: z.ZodOptional<z.ZodNumber>;
        updatedAt: z.ZodOptional<z.ZodNumber>;
        menuItemId: z.ZodString;
        variantChannelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            businessIntegrationConfigurationId: z.ZodString;
            businessIntegrationProvider: z.ZodEnum<typeof import("../..").BusinessIntegrationProvider>;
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
            state: z.ZodEnum<typeof import("../..").CatalogItemDraftState>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>;
    priceRange: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        min: z.ZodNumber;
        max: z.ZodNumber;
    }, z.core.$strip>>>;
    isVariantSelectable: z.ZodDefault<z.ZodBoolean>;
    modifierGroups: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        displayOrder: z.ZodDefault<z.ZodNumber>;
        channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            businessIntegrationConfigurationId: z.ZodString;
            businessIntegrationProvider: z.ZodEnum<typeof import("../..").BusinessIntegrationProvider>;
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
                businessIntegrationProvider: z.ZodEnum<typeof import("../..").BusinessIntegrationProvider>;
                externalModifierOptionId: z.ZodString;
                externalModifierGroupId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>>>>;
            isActive: z.ZodDefault<z.ZodBoolean>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
export type MenuItemCatalog = z.infer<typeof MenuItemCatalogSchema>;
