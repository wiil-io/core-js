import { describe, expect, test } from "vitest";
import { BusinessIntegrationProvider, CatalogItemDraftState } from "../../type-definitions";
import {
    BusinessMenuItemSchema,
    CreateBusinessMenuItemSchema,
    CreateMenuCategorySchema,
    MenuCategorySchema,
    UpdateBusinessMenuItemSchema,
    UpdateMenuCategorySchema,
} from "./menu-config.schema";
import { MenuItemCatalogSchema } from "./menu-catalog.schema";
import { CreateMenuItemVariantSchema, MenuItemVariantSchema, UpdateMenuItemVariantSchema } from "./menu-item-variant.schema";

const audit = {
    organizationId: "org_1",
    createdAt: 1760000000000,
    updatedAt: 1760000100000,
    createdBy: "user_1",
    updatedBy: "user_1",
    deletedAt: null,
    deletedBy: null,
    uniqueKey: "uk",
    version: 3,
};

const squareMapping = {
    businessIntegrationConfigurationId: "bic_1",
    businessIntegrationProvider: BusinessIntegrationProvider.SQUARE,
};

const storedCategory = {
    id: "cat_1",
    ...audit,
    menuRevisionId: null,
    name: "Burgers",
    channelMappings: [{ ...squareMapping, externalCategoryId: "sq_cat_1" }],
    description: null,
    displayOrder: null,
    isDefault: true,
    draft: { revisionId: "rev_1", state: CatalogItemDraftState.UPDATED, content: { name: "Burgers & Fries" } },
};

const storedVariant = {
    id: "var_1",
    ...audit,
    menuRevisionId: "rev_0",
    menuItemId: "item_1",
    variantChannelMappings: [{ ...squareMapping, externalVariantId: "sq_var_1", externalMenuItemId: null }],
    name: "Single",
    description: null,
    price: 8.99,
    isAvailable: true,
    isActive: true,
    isDefault: true,
    orderCount: null,
    recentOrderCount: 4,
    lastOrderedAt: null,
    metadata: null,
    draft: null,
};

const storedItem = {
    id: "item_1",
    ...audit,
    menuRevisionId: null,
    name: "Classic Burger",
    description: null,
    imageUrl: null,
    modifierGroupIds: ["mg_1"],
    categoryId: "cat_1",
    category: storedCategory,
    ingredients: null,
    allergens: null,
    dietaryTags: null,
    isAlcoholic: null,
    nutritionalInfo: { calories: 650, protein: null, carbs: null, fat: null },
    isAvailable: true,
    preparationTime: null,
    isActive: true,
    trackStock: false,
    channelMappings: [{ ...squareMapping, externalMenuItemId: "sq_item_1", externalCategoryId: null }],
    displayOrder: null,
    dayParts: [{ name: "Late night", startTime: "22:00", endTime: "24:00" }],
    orderCount: 12,
    recentOrderCount: null,
    lastOrderedAt: null,
    metadata: { posCode: "B1" },
    draft: null,
};

describe("menu category", () => {
    test("parses a stored category and exposes only the draft state", () => {
        const category = MenuCategorySchema.parse(storedCategory);
        expect(category.draft).toEqual({ state: CatalogItemDraftState.UPDATED });
        expect(category.isDefault).toBe(true);
        expect(category.displayOrder).toBeNull();
        expect(category.channelMappings?.[0]).toEqual({ ...squareMapping, externalCategoryId: "sq_cat_1" });
        expect(category).not.toHaveProperty("organizationId");
        expect(category).not.toHaveProperty("menuRevisionId");
        expect(category).not.toHaveProperty("version");
    });

    test("rejects legacy channel mappings without a business integration identity", () => {
        expect(MenuCategorySchema.safeParse({
            ...storedCategory,
            channelMappings: [{ channelId: "doordash", externalCategoryId: "x" }],
        }).success).toBe(false);
    });

    test("accepts a create-time placement and keeps updates free of defaults", () => {
        const created = CreateMenuCategorySchema.parse({
            name: "Drinks",
            placement: { placementIntent: { mode: "AFTER_ITEM" }, anchorItemId: "cat_1" },
        });
        expect(created).toEqual({
            name: "Drinks",
            isDefault: false,
            placement: { placementIntent: { mode: "AFTER_ITEM" }, anchorItemId: "cat_1" },
        });
        expect(UpdateMenuCategorySchema.parse({ id: "cat_1", description: "Cold drinks" }))
            .toEqual({ id: "cat_1", description: "Cold drinks" });
    });
});

describe("business menu item", () => {
    test("parses a stored item with null optional fields and a resolved category", () => {
        const item = BusinessMenuItemSchema.parse(storedItem);
        expect(item.category?.draft).toEqual({ state: CatalogItemDraftState.UPDATED });
        expect(item.isAlcoholic).toBeNull();
        expect(item.dayParts?.[0].endTime).toBe("24:00");
        expect(item.metadata).toEqual({ posCode: "B1" });
        expect(item).not.toHaveProperty("price");
        expect(item).not.toHaveProperty("organizationId");
    });

    test("parses the menu item view returned for item endpoints", () => {
        const catalog = MenuItemCatalogSchema.parse({
            ...storedItem,
            variants: [storedVariant, { ...storedVariant, id: "var_2", name: "Double", price: 11.99, isDefault: false }],
            priceRange: { min: 8.99, max: 11.99 },
            isVariantSelectable: true,
            modifierGroups: [{
                id: "mg_1",
                name: "Toppings",
                displayOrder: 0,
                channelMappings: [{ ...squareMapping, externalModifierGroupId: "sq_mg_1" }],
                isActive: true,
                isRequired: false,
                minSelection: 0,
                options: [{ id: "mo_1", name: "Bacon", priceDelta: 1.5, isDefault: false, displayOrder: 0, isActive: true }],
            }],
        });
        expect(catalog.variants).toHaveLength(2);
        expect(catalog.variants[0].draft).toBeNull();
        expect(catalog.modifierGroups[0].options[0].name).toBe("Bacon");
    });

    test("parses an item view whose variants include no default", () => {
        const catalog = MenuItemCatalogSchema.parse({
            ...storedItem,
            variants: [{ ...storedVariant, isDefault: false }],
            priceRange: null,
        });
        expect(catalog.priceRange).toBeNull();
        expect(catalog.isVariantSelectable).toBe(true);
        expect(catalog.modifierGroups).toEqual([]);
    });

    test("creates an item with variants; price lives on the variants", () => {
        const created = CreateBusinessMenuItemSchema.parse({
            name: "Classic Burger",
            categoryId: "cat_1",
            price: 8.99,
            imageUrl: "https://cdn.example.com/burger.png",
            modifierGroupIds: ["mg_1"],
            dietaryTags: ["halal"],
            trackStock: true,
            placement: { placementIntent: { mode: "END" } },
            variants: [{ name: "Single", price: 8.99, isDefault: true }],
        });
        expect(created).not.toHaveProperty("price");
        expect(created.variants[0]).toEqual({ name: "Single", price: 8.99, isAvailable: true, isActive: true, isDefault: true });
        expect(created.isAlcoholic).toBe(false);
        expect(created.trackStock).toBe(true);
        expect(CreateBusinessMenuItemSchema.safeParse({ name: "No variants", categoryId: "cat_1", variants: [] }).success).toBe(false);
    });

    test("updates an item without variants, defaults, or read-only fields", () => {
        const update = UpdateBusinessMenuItemSchema.parse({
            id: "item_1",
            allergens: null,
            variants: [{ name: "Ignored", price: 1 }],
            orderCount: 99,
        });
        expect(update).toEqual({ id: "item_1", allergens: null });
    });

    test("defaults requiresAmount to false and keeps tax rule IDs on stored items and the item view", () => {
        const item = BusinessMenuItemSchema.parse(storedItem);
        expect(item.requiresAmount).toBe(false);
        expect(item.taxRuleIds).toBeUndefined();

        const catalog = MenuItemCatalogSchema.parse({
            ...storedItem,
            requiresAmount: true,
            taxRuleIds: ["tax_1"],
            variants: [{ ...storedVariant, price: 0 }],
        });
        expect(catalog.requiresAmount).toBe(true);
        expect(catalog.taxRuleIds).toEqual(["tax_1"]);
        expect(BusinessMenuItemSchema.parse({ ...storedItem, taxRuleIds: null }).taxRuleIds).toBeNull();
    });

    test("creates and updates requiresAmount and tax rule IDs on the item, not its variants", () => {
        const created = CreateBusinessMenuItemSchema.parse({
            name: "Market Fish",
            categoryId: "cat_1",
            requiresAmount: true,
            taxRuleIds: ["tax_1", "tax_2"],
            variants: [{ name: "Whole", price: 0, requiresAmount: true }],
        });
        expect(created.requiresAmount).toBe(true);
        expect(created.taxRuleIds).toEqual(["tax_1", "tax_2"]);
        expect(created.variants[0]).not.toHaveProperty("requiresAmount");
        expect(CreateBusinessMenuItemSchema.parse({ name: "Fries", categoryId: "cat_1", variants: [{ name: "Regular", price: 3 }] }).requiresAmount)
            .toBe(false);
        expect(UpdateBusinessMenuItemSchema.parse({ id: "item_1", requiresAmount: false, taxRuleIds: null }))
            .toEqual({ id: "item_1", requiresAmount: false, taxRuleIds: null });
        expect(MenuItemVariantSchema.parse({ ...storedVariant, requiresAmount: true })).not.toHaveProperty("requiresAmount");
    });

    test("updates move an item by category name or ID; create takes categoryId only", () => {
        expect(UpdateBusinessMenuItemSchema.parse({ id: "item_1", category: "Desserts" })).toEqual({ id: "item_1", category: "Desserts" });
        expect(UpdateBusinessMenuItemSchema.parse({ id: "item_1", category: "cat_2" })).toEqual({ id: "item_1", category: "cat_2" });
        expect(UpdateBusinessMenuItemSchema.safeParse({ id: "item_1", category: storedCategory }).success).toBe(false);
        expect(CreateBusinessMenuItemSchema.parse({
            name: "Fries",
            categoryId: "cat_1",
            category: "Sides",
            variants: [{ name: "Regular", price: 3 }],
        })).not.toHaveProperty("category");
    });
});

describe("menu item variant", () => {
    test("parses a stored variant with new-shape channel mappings", () => {
        const variant = MenuItemVariantSchema.parse(storedVariant);
        expect(variant.variantChannelMappings?.[0].externalVariantId).toBe("sq_var_1");
        expect(variant).not.toHaveProperty("menuRevisionId");
    });

    test("creates and updates variants", () => {
        expect(CreateMenuItemVariantSchema.parse({ menuItemId: "item_1", name: "Large", price: 12, metadata: { size: "L" } }))
            .toEqual({ menuItemId: "item_1", name: "Large", price: 12, metadata: { size: "L" }, isAvailable: true, isActive: true, isDefault: false });
        expect(UpdateMenuItemVariantSchema.parse({ id: "var_1", price: 9.49 })).toEqual({ id: "var_1", price: 9.49 });
    });
});
