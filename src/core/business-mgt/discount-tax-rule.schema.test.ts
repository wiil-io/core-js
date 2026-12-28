import { describe, expect, test } from "vitest";
import { CreateDiscountRuleSchema, DiscountRuleSchema, UpdateDiscountRuleSchema } from "./discount-rule.schema";
import { CreateTaxRuleSchema, TaxRuleSchema, UpdateTaxRuleSchema } from "./tax-rule.schema";

const auditFields = {
    organizationId: "org_1",
    createdBy: "user_1",
    updatedBy: null,
    deletedAt: null,
    deletedBy: null,
    uniqueKey: null,
    version: 1,
};

const squareMapping = { businessIntegrationConfigurationId: "bic_1", businessIntegrationProvider: "SQUARE" };

describe("DiscountRuleSchema", () => {
    const record = {
        ...auditFields,
        id: "disc_1",
        createdAt: 1_700_000_000_000,
        updatedAt: 1_700_000_000_000,
        locationId: null,
        name: "Spring sale",
        scope: "SET",
        type: "PERCENTAGE",
        value: 15,
        currency: "USD",
        catalogScope: "PRODUCT",
        externalDiscountId: null,
        minSubtotal: null,
        customerSegment: null,
        firstOrderOnly: false,
        maxUses: null,
        maxUsesPerCustomer: null,
        isStackable: true,
        priority: 0,
        effectiveFrom: null,
        effectiveTo: null,
        isActive: true,
        channelMappings: [{ ...squareMapping, externalDiscountId: "sq_disc_1" }],
    };

    test("parses an upstream record with nulls and channel mappings", () => {
        const rule = DiscountRuleSchema.parse(record);

        expect(rule).not.toHaveProperty("organizationId");
        expect(rule).not.toHaveProperty("version");
        expect(rule.externalDiscountId).toBeNull();
        expect(rule.customerSegment).toBeNull();
        expect(rule.channelMappings?.[0].externalDiscountId).toBe("sq_disc_1");
    });

    test("create accepts a representative payload", () => {
        const parsed = CreateDiscountRuleSchema.parse({ name: "Welcome", type: "FIXED", value: 5, firstOrderOnly: true, channelMappings: [{ ...squareMapping, externalDiscountId: "d" }] });
        expect(parsed.scope).toBe("ORDER");
        expect(parsed.channelMappings).toHaveLength(1);
    });

    test("update leaves omitted fields absent and rejects null for defaulted fields", () => {
        expect(UpdateDiscountRuleSchema.parse({ id: "disc_1", value: 20 })).toEqual({ id: "disc_1", value: 20 });
        expect(UpdateDiscountRuleSchema.parse({ id: "disc_1", customerSegment: null, externalDiscountId: null }).customerSegment).toBeNull();
        for (const field of ["scope", "type", "currency", "catalogScope", "isActive"]) {
            expect(UpdateDiscountRuleSchema.safeParse({ id: "disc_1", [field]: null }).success).toBe(false);
        }
    });

    test("update does not carry display placement", () => {
        expect(UpdateDiscountRuleSchema.parse({ id: "disc_1", placement: { position: "first" } })).toEqual({ id: "disc_1" });
    });
});

describe("TaxRuleSchema", () => {
    const record = {
        ...auditFields,
        id: "tax_1",
        locationId: "loc_1",
        name: "Sales tax",
        scope: "DELIVERY",
        rateType: "PERCENTAGE",
        rateValue: 8.25,
        currency: "USD",
        catalogScope: "ALL",
        isInclusive: false,
        priority: 0,
        isCompound: false,
        effectiveFrom: null,
        effectiveTo: null,
        isActive: true,
        channelMappings: [{ ...squareMapping, externalTaxId: "sq_tax_1" }],
    };

    test("parses an upstream record with channel mappings", () => {
        const rule = TaxRuleSchema.parse(record);
        expect(rule).not.toHaveProperty("organizationId");
        expect(rule.channelMappings?.[0].externalTaxId).toBe("sq_tax_1");
    });

    test("accepts a tax rule scoped to memberships", () => {
        expect(TaxRuleSchema.parse({ ...record, catalogScope: "MEMBERSHIP" }).catalogScope).toBe("MEMBERSHIP");
    });

    test("rejects a percentage above 100", () => {
        expect(TaxRuleSchema.safeParse({ ...record, rateValue: 101 }).success).toBe(false);
    });

    test("create applies the rate and effective-window rules", () => {
        expect(CreateTaxRuleSchema.safeParse({ name: "City tax", rateValue: 101 }).success).toBe(false);
        expect(CreateTaxRuleSchema.safeParse({ name: "City tax", rateType: "FIXED", rateValue: 101 }).success).toBe(true);
        expect(CreateTaxRuleSchema.safeParse({ name: "City tax", rateValue: 100 }).success).toBe(true);

        const backwards = CreateTaxRuleSchema.safeParse({ name: "City tax", rateValue: 1, effectiveFrom: 2_000, effectiveTo: 1_000 });
        expect(backwards.success).toBe(false);
        expect(backwards.error?.issues[0]?.path).toEqual(["effectiveTo"]);

        expect(CreateTaxRuleSchema.safeParse({ name: "City tax", rateValue: 1, effectiveFrom: 1_000, effectiveTo: 1_000 }).success).toBe(true);
        expect(CreateTaxRuleSchema.safeParse({ name: "City tax", rateValue: 1, effectiveFrom: 0, effectiveTo: null }).success).toBe(true);
        expect(CreateTaxRuleSchema.safeParse({ name: "City tax", rateValue: 1, effectiveFrom: null, effectiveTo: 0 }).success).toBe(true);
        expect(CreateTaxRuleSchema.safeParse({ name: "City tax", rateValue: 1, effectiveTo: 0 }).success).toBe(true);
    });

    test("create and update accept representative payloads", () => {
        expect(CreateTaxRuleSchema.parse({ name: "City tax", rateValue: 1.5 }).isActive).toBe(true);
        expect(UpdateTaxRuleSchema.parse({ id: "tax_1", channelMappings: null })).toEqual({ id: "tax_1", channelMappings: null });
    });
});
