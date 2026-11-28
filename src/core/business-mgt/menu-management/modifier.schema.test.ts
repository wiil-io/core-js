import { describe, expect, test } from "vitest";
import { BusinessIntegrationProvider, CatalogItemDraftState } from "../../type-definitions";
import {
    CreateItemModifierBindingSchema,
    CreateModifierGroupSchema,
    CreateModifierOptionSchema,
    ItemModifierBindingSchema,
    ModifierGroupSchema,
    ModifierOptionSchema,
    UpdateItemModifierBindingSchema,
    UpdateModifierGroupSchema,
    UpdateModifierOptionSchema,
} from "./modifier.schema";

const audit = {
    organizationId: "org_1",
    modifierRevisionId: "rev_1",
    createdAt: 1760000000000,
    updatedAt: 1760000100000,
    createdBy: "user_1",
    version: 2,
};

const mapping = {
    businessIntegrationConfigurationId: "bic_1",
    businessIntegrationProvider: BusinessIntegrationProvider.TOAST,
};

const storedOption = {
    id: "mo_1",
    ...audit,
    locationId: null,
    modifierGroupId: "mg_1",
    name: "Extra Cheese",
    priceDelta: 1.25,
    isDefault: false,
    displayOrder: 0,
    channelMappings: [{ ...mapping, externalModifierOptionId: "t_mo_1", externalModifierGroupId: null }],
    isActive: true,
    draft: { revisionId: "rev_2", state: CatalogItemDraftState.CREATED },
};

const storedGroup = {
    id: "mg_1",
    ...audit,
    locationId: null,
    name: "Add-ons",
    options: [storedOption],
    minSelection: 0,
    maxSelection: 1,
    isRequired: false,
    displayOrder: 0,
    channelMappings: [{ ...mapping, externalModifierGroupId: "t_mg_1" }],
    isActive: true,
    trackStock: true,
    draft: null,
};

describe("modifier groups and options", () => {
    test("parses a stored group with nested options and exposes draft state only", () => {
        const group = ModifierGroupSchema.parse(storedGroup);
        expect(group.trackStock).toBe(true);
        expect(group.options[0].draft).toEqual({ state: CatalogItemDraftState.CREATED });
        expect(group.options[0]).not.toHaveProperty("modifierRevisionId");
        expect(group).not.toHaveProperty("organizationId");
    });

    test("parses a stored option", () => {
        expect(ModifierOptionSchema.parse(storedOption).channelMappings?.[0].externalModifierOptionId).toBe("t_mo_1");
    });

    test("rejects null where the domain only accepts omission", () => {
        expect(CreateModifierOptionSchema.safeParse({ modifierGroupId: "mg_1", name: "Bacon", description: null }).success).toBe(false);
        expect(CreateModifierGroupSchema.safeParse({ name: "Size", maxSelection: null, options: [{ name: "S" }] }).success).toBe(false);
    });

    test("creates a group with options and placement", () => {
        const created = CreateModifierGroupSchema.parse({
            name: "Size",
            trackStock: false,
            placement: { placementIntent: { mode: "BEGINNING" } },
            options: [{ name: "Small" }, { name: "Large", priceDelta: 2, placement: { placementIntent: { mode: "END" } } }],
        });
        expect(created.options[0]).toEqual({ name: "Small", priceDelta: 0, isDefault: false, displayOrder: 0, isActive: true });
        expect(created.placement?.placementIntent.mode).toBe("BEGINNING");
        expect(CreateModifierGroupSchema.safeParse({ name: "Size", maxSelection: 3, options: [{ name: "Small" }] }).success).toBe(false);
    });

    test("updates a group, optionally replacing its options, without defaults", () => {
        expect(UpdateModifierGroupSchema.parse({ id: "mg_1", isRequired: true })).toEqual({ id: "mg_1", isRequired: true });
        expect(UpdateModifierGroupSchema.parse({ id: "mg_1", options: [{ name: "Medium" }] }).options).toHaveLength(1);
        expect(UpdateModifierGroupSchema.safeParse({ id: "mg_1", options: [] }).success).toBe(false);
        expect(UpdateModifierOptionSchema.parse({ id: "mo_1", priceDelta: 1.5 })).toEqual({ id: "mo_1", priceDelta: 1.5 });
    });
});

describe("item modifier bindings", () => {
    const storedBinding = {
        id: "b_1",
        ...audit,
        locationId: null,
        menuItemId: "item_1",
        menuItemVariantId: "var_1",
        modifierGroupId: "mg_1",
        minSelectionOverride: 1,
        maxSelectionOverride: 2,
        optionOverrides: [{ modifierOptionId: "mo_1", priceDeltaOverride: 0 }],
        displayOrder: 0,
        isActive: true,
    };

    test("parses a stored binding", () => {
        const binding = ItemModifierBindingSchema.parse(storedBinding);
        expect(binding.optionOverrides?.[0].priceDeltaOverride).toBe(0);
        expect(binding).not.toHaveProperty("modifierRevisionId");
    });

    test("requires exactly one target on stored bindings", () => {
        expect(ItemModifierBindingSchema.safeParse({ ...storedBinding, menuSetId: "set_1" }).success).toBe(false);
    });

    test("creates and updates bindings without null overrides", () => {
        expect(CreateItemModifierBindingSchema.parse({ menuSetId: "set_1", modifierGroupId: "mg_1" }))
            .toEqual({ menuSetId: "set_1", modifierGroupId: "mg_1", displayOrder: 0, isActive: true });
        expect(CreateItemModifierBindingSchema.safeParse({ menuItemId: "item_1", modifierGroupId: "mg_1", isRequiredOverride: null }).success).toBe(false);
        expect(UpdateItemModifierBindingSchema.parse({ id: "b_1", isActive: false })).toEqual({ id: "b_1", isActive: false });
    });

    test("accepts a placement on create and update and validates it", () => {
        const placement = { placementIntent: { mode: "ABSOLUTE_INDEX" }, absoluteIndex: 1 };
        expect(CreateItemModifierBindingSchema.parse({ menuItemId: "item_1", modifierGroupId: "mg_1", placement }).placement)
            .toEqual(placement);
        expect(UpdateItemModifierBindingSchema.parse({ id: "b_1", placement: { placementIntent: { mode: "BEGINNING" } } }))
            .toEqual({ id: "b_1", placement: { placementIntent: { mode: "BEGINNING" } } });
        expect(CreateItemModifierBindingSchema.safeParse({
            menuItemId: "item_1",
            modifierGroupId: "mg_1",
            placement: { placementIntent: { mode: "ABSOLUTE_INDEX" } },
        }).success).toBe(false);
        expect(ItemModifierBindingSchema.parse({ ...storedBinding, placement })).not.toHaveProperty("placement");
    });
});
