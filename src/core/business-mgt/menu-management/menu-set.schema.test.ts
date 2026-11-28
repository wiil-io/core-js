import { describe, expect, test } from "vitest";
import { BusinessIntegrationProvider, CatalogItemDraftState, PricingChannel } from "../../type-definitions";
import { CreateMenuSetSchema, MenuSetPricingMode, MenuSetSchema, MenuSetTargetingMode, UpdateMenuSetSchema } from "./menu-set.schema";
import { CreateMenuPricingRuleSchema, MenuPricingRuleSchema, UpdateMenuPricingRuleSchema } from "./menu-pricing-rule.schema";

const audit = {
    organizationId: "org_1",
    menuRevisionId: "rev_1",
    createdAt: 1760000000000,
    updatedAt: 1760000100000,
    createdBy: "user_1",
    version: 1,
};

const mapping = {
    businessIntegrationConfigurationId: "bic_1",
    businessIntegrationProvider: BusinessIntegrationProvider.CLOVER,
};

describe("menu sets", () => {
    const storedSet = {
        id: "set_1",
        ...audit,
        code: null,
        name: "Burger Combo",
        description: null,
        channelMappings: [{ ...mapping, externalMenuSetId: "cl_set_1" }],
        targetingMode: MenuSetTargetingMode.EXPLICIT,
        pricingMode: MenuSetPricingMode.FIXED,
        fixedPrice: 12.5,
        items: [{ menuItemId: "item_1", menuItemVariantId: "var_1", quantity: 1, isRequired: true, displayOrder: null }],
        selector: null,
        isActive: true,
        imageUrl: null,
        imageUrls: ["https://cdn.example.com/combo.png"],
        displayOrder: null,
        metadata: { promo: true },
        draft: { revisionId: "rev_2", state: CatalogItemDraftState.DELETED },
    };

    test("parses a stored set and strips revision and organization identity", () => {
        const set = MenuSetSchema.parse(storedSet);
        expect(set.draft).toEqual({ state: CatalogItemDraftState.DELETED });
        expect(set.metadata).toEqual({ promo: true });
        expect(set).not.toHaveProperty("menuRevisionId");
        expect(set).not.toHaveProperty("organizationId");
    });

    test("creates a selector set; location and invalid image URLs are not accepted", () => {
        const created = CreateMenuSetSchema.parse({
            name: "Any two burgers",
            locationId: "loc_1",
            targetingMode: MenuSetTargetingMode.SELECTOR,
            selector: { menuItemIdsAny: ["item_1", "item_2"], quantityExact: 2 },
        });
        expect(created).not.toHaveProperty("locationId");
        expect(created.selector?.allMenuItems).toBe(false);
        expect(CreateMenuSetSchema.safeParse({
            name: "Combo",
            items: [{ menuItemId: "item_1", menuItemVariantId: "var_1", quantity: 1 }],
            imageUrl: "not-a-url",
        }).success).toBe(false);
    });

    test("updates a set without defaults", () => {
        expect(UpdateMenuSetSchema.parse({ id: "set_1", fixedPrice: 13 })).toEqual({ id: "set_1", fixedPrice: 13 });
    });
});

describe("menu pricing rules", () => {
    const storedRule = {
        id: "rule_1",
        ...audit,
        locationId: null,
        name: "Happy hour combos",
        channelMappings: [{ ...mapping, externalPricingRuleId: "cl_rule_1" }],
        discountId: "disc_1",
        condition: {
            daysOfWeek: [1, 2, 3, 4, 5],
            startMinute: 900,
            endMinute: 1080,
            customerSegmentIds: ["seg_vip"],
            channel: PricingChannel.ONLINE,
            menuSetId: "set_1",
        },
        effectiveFrom: null,
        effectiveTo: null,
        isActive: true,
        draft: null,
    };

    test("parses a stored rule with the shared condition shape", () => {
        const rule = MenuPricingRuleSchema.parse(storedRule);
        expect(rule.condition).toEqual(storedRule.condition);
        expect(rule.channelMappings?.[0].externalPricingRuleId).toBe("cl_rule_1");
        expect(rule).not.toHaveProperty("menuRevisionId");
    });

    test("creates a rule with condition defaults and drops removed fields", () => {
        const created = CreateMenuPricingRuleSchema.parse({
            name: "Weekend combo",
            discountId: "disc_1",
            description: "removed",
            displayOrder: 1,
            condition: { menuSetId: "set_1", dayOfWeek: [6], timeStart: "10:00" },
        });
        expect(created).toEqual({
            name: "Weekend combo",
            discountId: "disc_1",
            isActive: true,
            condition: { menuSetId: "set_1", daysOfWeek: [], channel: PricingChannel.ALL },
        });
    });

    test("validates minute windows and effective dates", () => {
        const base = { name: "r", discountId: "d" };
        expect(CreateMenuPricingRuleSchema.safeParse({ ...base, condition: { menuSetId: "s", startMinute: 1440 } }).success).toBe(false);
        expect(CreateMenuPricingRuleSchema.safeParse({ ...base, condition: { menuSetId: "s", startMinute: 600, endMinute: 500 } }).success).toBe(false);
        expect(MenuPricingRuleSchema.safeParse({ ...storedRule, effectiveFrom: 200, effectiveTo: 100 }).success).toBe(false);
    });

    test("updates a rule without defaults", () => {
        expect(UpdateMenuPricingRuleSchema.parse({ id: "rule_1", isActive: false })).toEqual({ id: "rule_1", isActive: false });
    });

    test("accepts a placement on create and update and validates it", () => {
        const placement = { placementIntent: { mode: "BEFORE_ITEM" }, anchorItemId: "rule_2" };
        const created = CreateMenuPricingRuleSchema.parse({ name: "r", discountId: "d", condition: { menuSetId: "s" }, placement });
        expect(created.placement).toEqual(placement);
        expect(UpdateMenuPricingRuleSchema.parse({ id: "rule_1", placement: { placementIntent: { mode: "END" } } }))
            .toEqual({ id: "rule_1", placement: { placementIntent: { mode: "END" } } });
        expect(UpdateMenuPricingRuleSchema.safeParse({ id: "rule_1", placement: { placementIntent: { mode: "AFTER_ITEM" } } }).success).toBe(false);
        expect(MenuPricingRuleSchema.parse({ ...storedRule, placement })).not.toHaveProperty("placement");
    });
});
