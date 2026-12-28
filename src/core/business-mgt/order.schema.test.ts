import { describe, expect, test } from "vitest";
import { MenuItemDaypartSchema, OrderCustomerSchema, OrderPricingSchema } from "./order.schema";

describe("MenuItemDaypartSchema", () => {
    test("accepts 24:00 as an exclusive end time", () => {
        expect(MenuItemDaypartSchema.safeParse({ name: "Late night", startTime: "22:00", endTime: "24:00" }).success).toBe(true);
    });

    test("rejects an empty daysOfWeek list", () => {
        expect(MenuItemDaypartSchema.safeParse({ name: "Brunch", startTime: "10:00", endTime: "14:00", daysOfWeek: [] }).success).toBe(false);
    });

    test("rejects 24:00 as a start time", () => {
        expect(MenuItemDaypartSchema.safeParse({ name: "Bad", startTime: "24:00", endTime: "24:00" }).success).toBe(false);
    });
});

describe("OrderCustomerSchema", () => {
    test("parses a customer with an ISO-2 address and null street2", () => {
        const customer = OrderCustomerSchema.parse({
            name: "Jane Doe",
            phone: "+1 512 555 0100",
            address: { street: "1 Main St", street2: null, city: "Austin", state: "TX", postalCode: "78701", country: "us" },
        });

        expect(customer.address?.country).toBe("US");
    });

    test("carries address coordinates when known and rejects out-of-range values", () => {
        const address = { street: "1 Main St", city: "Austin", state: "TX", postalCode: "78701", country: "US" };
        const customer = OrderCustomerSchema.parse({ name: "Jane Doe", address: { ...address, coordinates: { latitude: 30.2672, longitude: -97.7431 } } });

        expect(customer.address?.coordinates).toEqual({ latitude: 30.2672, longitude: -97.7431 });
        expect(OrderCustomerSchema.parse({ name: "Jane Doe", address: { ...address, coordinates: null } }).address?.coordinates).toBeNull();
        expect(OrderCustomerSchema.safeParse({ name: "Jane Doe", address: { ...address, coordinates: { latitude: 91, longitude: 0 } } }).success).toBe(false);
        expect(OrderCustomerSchema.safeParse({ name: "Jane Doe", address: { ...address, coordinates: { latitude: 0, longitude: -181 } } }).success).toBe(false);
    });

    test("requires a name", () => {
        expect(OrderCustomerSchema.safeParse({ email: "jane@example.com" }).success).toBe(false);
    });
});

describe("OrderPricingSchema", () => {
    test("parses applied pricing rules, discounts, and taxes", () => {
        const pricing = OrderPricingSchema.parse({
            subtotal: 100,
            appliedPricingRules: [{ name: "Happy hour", applyLevel: "ITEM", adjustmentType: "PERCENTAGE", adjustmentValue: 10, baseAmount: 100, adjustedAmount: 90, deltaAmount: -10 }],
            appliedDiscounts: [{ name: "SPRING", scope: "SET", type: "FIXED", value: 5, discountableAmount: 90, discountAmount: 5 }],
            appliedTaxes: [{ name: "Sales tax", scope: "DELIVERY", rateType: "PERCENTAGE", rateValue: 8.25, taxableAmount: 85, taxAmount: 7.01 }],
            total: 92.01,
        });

        expect(pricing.appliedTaxes[0].isInclusive).toBe(false);
        expect(pricing.currency).toBe("USD");
    });

    test("keeps the membership plan a tax applied to", () => {
        const tax = { name: "Sales tax", membershipPlanId: "plan_1", rateType: "PERCENTAGE", rateValue: 8, taxableAmount: 100, taxAmount: 8 };
        expect(OrderPricingSchema.parse({ subtotal: 100, appliedTaxes: [tax], total: 108 }).appliedTaxes[0].membershipPlanId).toBe("plan_1");
    });

    test("parses line-level discount, linked-discount pricing, and item tax snapshots", () => {
        const pricing = OrderPricingSchema.parse({
            subtotal: 40,
            appliedPricingRules: [{ pricingRuleId: "pr_1", discountRuleId: "dr_1", code: "LUNCH", name: "Lunch deal", adjustmentType: "FIXED", adjustmentValue: 5, baseAmount: 40, adjustedAmount: 35, deltaAmount: -5 }],
            appliedDiscounts: [{
                customerGroupId: "grp_1",
                name: "Wholesale",
                scope: "ITEM",
                type: "PERCENTAGE",
                value: 10,
                discountableAmount: 20,
                discountAmount: 2,
                lineIndex: 0,
                quantity: 2,
                productId: "prod_1",
                menuItemId: "mi_1",
                variantId: "var_1",
            }],
            appliedTaxes: [{
                name: "VAT",
                scope: "ITEM",
                rateType: "PERCENTAGE",
                rateValue: 5,
                taxableAmount: 33,
                taxAmount: 1.65,
                productId: "prod_1",
                menuItemId: "mi_1",
                businessServiceId: "svc_1",
                resourceId: "res_1",
                variantId: "var_1",
            }],
            total: 34.65,
        });

        expect(pricing.appliedPricingRules[0]).toMatchObject({ discountRuleId: "dr_1", code: "LUNCH" });
        expect(pricing.appliedDiscounts[0]).toMatchObject({ customerGroupId: "grp_1", lineIndex: 0, quantity: 2, productId: "prod_1", menuItemId: "mi_1", variantId: "var_1", isStacked: false });
        expect(pricing.appliedTaxes[0]).toMatchObject({ productId: "prod_1", menuItemId: "mi_1", businessServiceId: "svc_1", resourceId: "res_1", variantId: "var_1" });
    });

    test("rejects an invalid discount line index or quantity", () => {
        const discount = { name: "Item", scope: "ITEM", type: "FIXED", value: 1, discountableAmount: 10, discountAmount: 1 };
        for (const invalid of [{ lineIndex: -1 }, { lineIndex: 1.5 }, { quantity: 0 }, { quantity: 1.5 }]) {
            expect(OrderPricingSchema.safeParse({ subtotal: 10, total: 9, appliedDiscounts: [{ ...discount, ...invalid }] }).success).toBe(false);
        }
    });
});
