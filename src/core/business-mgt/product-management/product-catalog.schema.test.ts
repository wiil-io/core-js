import { describe, expect, test } from "vitest";
import {
    BusinessProductSchema,
    CreateBusinessProductSchema,
    CreateProductCategorySchema,
    ProductAxisBindingInputSchema,
    ProductCategorySchema,
    UpdateBusinessProductSchema,
    UpdateProductCategorySchema,
} from "./product-config.schema";
import { ProductDisplaySchema } from "./product-display.schema";
import { CreateProductVariantSchema, ProductVariantSchema, UpdateProductVariantSchema } from "./product-variant.schema";
import { CreateVariantAxisSchema, UpdateVariantAxisSchema, VariantAxisSchema } from "./product-variant-axis.schema";
import { CreateProductSetSchema, ProductSetSchema, UpdateProductSetSchema } from "./product-set.schema";
import { CreateProductPricingRuleSchema, ProductPricingRuleSchema, UpdateProductPricingRuleSchema } from "./product-pricing-rule.schema";
import { CatalogItemDraftState, StockStatus } from "../../type-definitions";

/** Fields every upstream catalog record carries that the public contract never exposes. */
const upstreamInternals = {
    organizationId: "org_1",
    productRevisionId: "rev_1",
    createdBy: "user_1",
    updatedBy: null,
    deletedAt: null,
    deletedBy: null,
    uniqueKey: null,
    version: 2,
};

const hiddenKeys = Object.keys(upstreamInternals);

function expectNoInternals(record: object): void {
    for (const key of hiddenKeys) expect(record).not.toHaveProperty(key);
}

const shopifyMapping = { businessIntegrationConfigurationId: "bic_1", businessIntegrationProvider: "SHOPIFY" };

function upstreamCategory(): Record<string, unknown> {
    return {
        ...upstreamInternals,
        id: "cat_1",
        createdAt: 1_700_000_000_000,
        updatedAt: 1_700_000_000_000,
        parentId: null,
        name: "Apparel",
        slug: null,
        description: null,
        channelMappings: [{ ...shopifyMapping, externalCategoryId: "gid://shopify/Collection/1" }],
        displayOrder: null,
        isDefault: false,
        attributeBindings: null,
        locationScope: null,
        metadata: { importedFrom: "shopify" },
        draft: { revisionId: "rev_2", state: "UPDATED", content: { name: "Clothing" } },
    };
}

function upstreamVariant(): Record<string, unknown> {
    return {
        ...upstreamInternals,
        id: "var_1",
        productId: "prod_1",
        axisValues: { axis_size: "val_m" },
        sku: "TEE-M",
        barcode: null,
        price: null,
        stockQuantity: 12,
        lowStockThreshold: 2,
        weight: 0.2,
        dimensions: { length: 30, width: 20, height: 2, unit: "cm" },
        channelMappings: [{ ...shopifyMapping, externalVariantId: "v_1", externalProductId: null, externalInventoryItemId: "ii_1" }],
        isActive: true,
        isDefault: true,
        orderCount: null,
        metadata: null,
        draft: null,
    };
}

function upstreamProduct(): Record<string, unknown> {
    return {
        ...upstreamInternals,
        id: "prod_1",
        createdAt: 1_700_000_000_000,
        updatedAt: 1_700_000_000_000,
        channelMappings: [{ ...shopifyMapping, externalProductId: "p_1", externalCategoryId: null }],
        name: "Classic T-Shirt",
        description: null,
        imageUrl: null,
        price: 25,
        skuPattern: "TEE-{size}",
        barcodeFormat: "UPC_A",
        isAlcoholic: null,
        categoryId: "cat_1",
        category: upstreamCategory(),
        trackInventory: true,
        isActive: true,
        metadata: { vendor: "Acme" },
        draft: { revisionId: "rev_2", state: "CREATED" },
    };
}

describe("ProductCategorySchema", () => {
    test("parses an upstream record and exposes only the draft state", () => {
        const category = ProductCategorySchema.parse(upstreamCategory());

        expectNoInternals(category);
        expect(category.draft).toEqual({ state: CatalogItemDraftState.UPDATED });
        expect(category.channelMappings?.[0].externalCategoryId).toBe("gid://shopify/Collection/1");
        expect(category.metadata).toEqual({ importedFrom: "shopify" });
    });

    test("trims the name and rejects a blank one", () => {
        expect(CreateProductCategorySchema.parse({ name: "  Apparel " }).name).toBe("Apparel");
        expect(CreateProductCategorySchema.safeParse({ name: "   " }).success).toBe(false);
    });

    test("update leaves omitted fields absent", () => {
        expect(UpdateProductCategorySchema.parse({ id: "cat_1", metadata: { a: 1 } })).toEqual({ id: "cat_1", metadata: { a: 1 } });
    });

    test("rejects legacy channelId mappings", () => {
        expect(CreateProductCategorySchema.safeParse({ name: "Apparel", channelMappings: [{ channelId: "shopify", externalCategoryId: "1" }] }).success).toBe(false);
    });
});

describe("BusinessProductSchema", () => {
    test("parses an upstream record with a resolved category and draft", () => {
        const product = BusinessProductSchema.parse(upstreamProduct());

        expectNoInternals(product);
        expectNoInternals(product.category!);
        expect(product.draft).toEqual({ state: CatalogItemDraftState.CREATED });
        expect(product.category?.draft).toEqual({ state: CatalogItemDraftState.UPDATED });
        expect(product.metadata).toEqual({ vendor: "Acme" });
    });

    test("exposes requiresAmount and defaults it to false", () => {
        expect(BusinessProductSchema.parse(upstreamProduct()).requiresAmount).toBe(false);
        expect(BusinessProductSchema.parse({ ...upstreamProduct(), price: 0, requiresAmount: true }).requiresAmount).toBe(true);
    });

    test("does not expose variant-level fields on the product", () => {
        const product = BusinessProductSchema.parse({ ...upstreamProduct(), sku: "X", stockQuantity: 3, weight: 1 });
        for (const key of ["sku", "barcode", "stockQuantity", "lowStockThreshold", "weight", "dimensions"]) {
            expect(product).not.toHaveProperty(key);
        }
    });
});

describe("CreateBusinessProductSchema", () => {
    const payload = {
        name: "Classic T-Shirt",
        price: 25,
        categoryId: "cat_1",
        metadata: { vendor: "Acme" },
        variants: [{ axisValues: { axis_size: "val_m" }, sku: "TEE-M", stockQuantity: 10, weight: 0.2 }],
    };

    test("accepts a product with its variants", () => {
        const parsed = CreateBusinessProductSchema.parse(payload);
        expect(parsed.variants[0].sku).toBe("TEE-M");
        expect(parsed.trackInventory).toBe(false);
        expect(parsed.requiresAmount).toBe(false);
        expect(parsed.axisBindings).toBeUndefined();
    });

    test("accepts requiresAmount", () => {
        expect(CreateBusinessProductSchema.parse({ ...payload, price: 0, requiresAmount: true }).requiresAmount).toBe(true);
    });

    test("accepts axis bindings and defaults their display order", () => {
        const parsed = CreateBusinessProductSchema.parse({
            ...payload,
            axisBindings: [{ axisId: "axis_size" }, { axisId: "axis_color", displayOrder: 1 }],
        });
        expect(parsed.axisBindings).toEqual([{ axisId: "axis_size", displayOrder: 0 }, { axisId: "axis_color", displayOrder: 1 }]);
        expect(CreateBusinessProductSchema.parse({ ...payload, axisBindings: null }).axisBindings).toBeNull();
    });

    test("rejects malformed axis bindings", () => {
        expect(CreateBusinessProductSchema.safeParse({ ...payload, axisBindings: [{ displayOrder: 0 }] }).success).toBe(false);
        expect(ProductAxisBindingInputSchema.safeParse({ axisId: "axis_size", displayOrder: 1.5 }).success).toBe(false);
    });

    test("requires categoryId and at least one variant", () => {
        const { categoryId: _categoryId, ...withoutCategory } = payload;
        expect(CreateBusinessProductSchema.safeParse(withoutCategory).success).toBe(false);
        expect(CreateBusinessProductSchema.safeParse({ ...payload, variants: [] }).success).toBe(false);
    });

    test("update omits variants and axis bindings and leaves omitted fields absent", () => {
        const parsed = UpdateBusinessProductSchema.parse({ id: "prod_1", price: 30, variants: [], axisBindings: [{ axisId: "axis_size" }] }) as Record<string, unknown>;
        expect(parsed).toEqual({ id: "prod_1", price: 30 });
    });

    test("update accepts requiresAmount without defaulting it", () => {
        expect(UpdateBusinessProductSchema.parse({ id: "prod_1", requiresAmount: true })).toEqual({ id: "prod_1", requiresAmount: true });
    });
});

describe("ProductDisplaySchema", () => {
    test("parses the upstream product view returned on create", () => {
        const display = ProductDisplaySchema.parse({
            ...upstreamProduct(),
            variants: [{ ...upstreamVariant(), stockStatus: "in_stock" }],
            priceRange: { min: 25, max: 25 },
            isVariantSelectable: false,
        });

        expectNoInternals(display);
        expectNoInternals(display.variants[0]);
        expect(display.variants[0].stockStatus).toBe(StockStatus.IN_STOCK);
        expect(display.variants[0].channelMappings?.[0].externalInventoryItemId).toBe("ii_1");
        expect(display.requiresAmount).toBe(false);
    });

    test("carries the product's requiresAmount but not onto variants", () => {
        const display = ProductDisplaySchema.parse({
            ...upstreamProduct(),
            price: 0,
            requiresAmount: true,
            variants: [{ ...upstreamVariant(), requiresAmount: true, stockStatus: "in_stock" }],
        });

        expect(display.requiresAmount).toBe(true);
        expect(display.variants[0]).not.toHaveProperty("requiresAmount");
    });
});

describe("ProductVariantSchema", () => {
    test("parses an upstream record with new-shape channel mappings", () => {
        const variant = ProductVariantSchema.parse(upstreamVariant());

        expectNoInternals(variant);
        expect(variant.dimensions?.unit).toBe("cm");
        expect(variant.channelMappings?.[0].businessIntegrationProvider).toBe("SHOPIFY");
    });

    test("create and update accept representative payloads", () => {
        expect(CreateProductVariantSchema.parse({ productId: "prod_1", axisValues: {}, metadata: { color: "red" } }).isActive).toBe(true);
        expect(UpdateProductVariantSchema.parse({ id: "var_1", stockQuantity: 5 })).toEqual({ id: "var_1", stockQuantity: 5 });
    });
});

describe("VariantAxisSchema", () => {
    const record = {
        ...upstreamInternals,
        id: "axis_1",
        name: "Size",
        type: "text",
        values: [{ id: "val_m", label: "M", swatchColor: null, sortOrder: 0 }],
        isActive: true,
        channelMappings: [{ ...shopifyMapping, externalAxisId: "opt_1" }],
        draft: null,
    };

    test("parses an upstream record with channel mappings", () => {
        const axis = VariantAxisSchema.parse(record);
        expectNoInternals(axis);
        expect(axis.channelMappings?.[0].externalAxisId).toBe("opt_1");
    });

    test("create and update accept channel mappings", () => {
        const { id: _id, draft: _draft, ...create } = VariantAxisSchema.parse(record);
        expect(CreateVariantAxisSchema.safeParse(create).success).toBe(true);
        expect(UpdateVariantAxisSchema.parse({ id: "axis_1", channelMappings: null })).toEqual({ id: "axis_1", channelMappings: null });
    });
});

describe("ProductSetSchema", () => {
    const record = {
        ...upstreamInternals,
        id: "set_1",
        name: "Starter kit",
        channelMappings: [{ ...shopifyMapping, externalProductSetId: "bundle_1" }],
        targetingMode: "EXPLICIT",
        pricingMode: "FIXED",
        fixedPrice: 40,
        items: [{ productId: "prod_1", productVariantId: null, quantity: 2, isRequired: true }],
        selector: null,
        isActive: true,
        imageUrl: "https://cdn.example.com/kit.png",
        metadata: { promo: true },
        draft: { revisionId: "rev_2", state: "DELETED" },
    };

    test("parses an upstream record", () => {
        const set = ProductSetSchema.parse(record);
        expectNoInternals(set);
        expect(set.draft).toEqual({ state: CatalogItemDraftState.DELETED });
        expect(set.metadata).toEqual({ promo: true });
    });

    test("requires image URLs to be URLs", () => {
        expect(CreateProductSetSchema.safeParse({ name: "Kit", items: [{ productId: "p", quantity: 1 }], imageUrl: "not a url" }).success).toBe(false);
        expect(UpdateProductSetSchema.parse({ id: "set_1", imageUrls: ["https://cdn.example.com/a.png"] }).imageUrls).toHaveLength(1);
    });
});

describe("ProductPricingRuleSchema", () => {
    const record = {
        ...upstreamInternals,
        id: "ppr_1",
        locationId: null,
        name: "Weekend kit deal",
        channelMappings: [{ ...shopifyMapping, externalPricingRuleId: "pr_1" }],
        discountId: "disc_1",
        condition: { productSetId: "set_1", daysOfWeek: [0, 6], channel: "ONLINE" },
        isActive: true,
        metadata: null,
        draft: null,
    };

    test("parses an upstream record without exposing revision ids", () => {
        const rule = ProductPricingRuleSchema.parse(record);
        expectNoInternals(rule);
        expect(rule.channelMappings?.[0].externalPricingRuleId).toBe("pr_1");
    });

    test("create and update accept representative payloads", () => {
        const create = CreateProductPricingRuleSchema.parse({ name: "Kit deal", discountId: "disc_1", condition: { productSetId: "set_1" }, metadata: { owner: "ops" } });
        expect(create.condition.daysOfWeek).toEqual([]);
        expect(UpdateProductPricingRuleSchema.parse({ id: "ppr_1", isActive: false })).toEqual({ id: "ppr_1", isActive: false });
    });
});
