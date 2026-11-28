import { describe, expect, test } from "vitest";
import {
    CreateProductOrderItemSchema,
    CreateProductOrderSchema,
    ProductOrderCommercialTermsSchema,
    ProductOrderSchema,
    UpdateProductOrderSchema,
    UpdateProductOrderStatusSchema,
} from "./product-order.schema";
import { PaymentTerms } from "../customer-management/customer-group.schema";
import {
    BusinessIntegrationProvider,
    CatalogTransactionCreationOrigin,
    OrderStatus,
    PaymentStatus,
} from "../../type-definitions";

/** A product order as the upstream entity schema stores it, including server-internal fields. */
function upstreamProductOrder(): Record<string, unknown> {
    return {
        id: "po_1",
        organizationId: "org_1",
        creationOrigin: "EXTERNAL",
        paymentLinkRequested: true,
        createdAt: 1_700_000_000_000,
        updatedAt: 1_700_000_100_000,
        createdBy: "user_1",
        updatedBy: null,
        deletedAt: null,
        deletedBy: null,
        version: 3,
        locationId: null,
        channelId: null,
        terminalId: null,
        operatorId: null,
        orderNumber: "ORD-1001",
        status: "pending",
        items: [
            {
                id: "poi_1",
                productOrderId: "po_1",
                lineType: "catalog",
                productId: "prod_1",
                variantId: "var_1",
                productSetId: null,
                itemName: "Classic T-Shirt",
                sku: null,
                quantity: 2,
                unitPrice: 25,
                totalPrice: 50,
                requiresAmount: true,
                amountConfirmedAt: null,
                priceEntryId: null,
                warrantyInfo: null,
                status: "pending",
                notes: null,
                metadata: null,
            },
        ],
        priceListId: null,
        customerId: "cust_1",
        customer: {
            customerId: "cust_1",
            name: "Jane Doe",
            email: "jane@example.com",
            address: {
                street: "1 Main St",
                street2: null,
                city: "Austin",
                state: "TX",
                postalCode: "78701",
                country: "US",
            },
        },
        pricing: {
            subtotal: 50,
            appliedPricingRules: [],
            totalPricingAdjustmentAmount: 0,
            appliedDiscounts: [],
            totalDiscountAmount: 0,
            appliedTaxes: [],
            totalTaxAmount: 0,
            tax: 0,
            tip: 0,
            shippingAmount: 0,
            discount: 0,
            total: 50,
            currency: "USD",
        },
        isEstimate: true,
        commercialTerms: {
            customerGroupId: "grp_1",
            paymentTerms: "net_30",
            paymentDueAt: 1_702_592_000_000,
            currency: "USD",
            creditLimit: 5_000,
            shippingAmountBeforeWaiver: 12.5,
        },
        paymentStatus: "not_required",
        paymentMethod: null,
        paymentReference: null,
        appliedPaymentAttemptId: "ppa_1",
        paymentScheduleSnapshot: null,
        amountPaid: 20,
        billingAddress: null,
        orderDate: 1_700_000_000_000,
        requestedDeliveryDate: null,
        shippedDate: null,
        shippingAddress: null,
        shippingAddressId: null,
        deliveredDate: null,
        shippingMethod: null,
        trackingNumber: null,
        shippingCarrier: null,
        shippingQuoteId: "sq_1",
        externalRef: {
            businessIntegrationConfigurationId: "bic_1",
            businessIntegrationProvider: "SHOPIFY",
            externalId: "gid://shopify/Order/1",
            url: null,
            syncedAt: null,
        },
        cancelReason: null,
        notes: null,
        serviceConversationConfigId: null,
        metadata: { source: "shopify" },
    };
}

describe("ProductOrderSchema", () => {
    test("parses an upstream record with null defaults, not_required payment, and new-shape externalRef", () => {
        const order = ProductOrderSchema.parse(upstreamProductOrder());

        expect(order.paymentStatus).toBe(PaymentStatus.NOT_REQUIRED);
        expect(order.paymentMethod).toBeNull();
        expect(order.shippedDate).toBeNull();
        expect(order.externalRef?.businessIntegrationProvider).toBe(BusinessIntegrationProvider.SHOPIFY);
        expect(order.customer?.name).toBe("Jane Doe");
        expect(order.items[0].variantId).toBe("var_1");
        expect(order.metadata).toEqual({ source: "shopify" });
    });

    test("strips organizationId, audit fields, and internal-only fields", () => {
        const order = ProductOrderSchema.parse(upstreamProductOrder()) as Record<string, unknown>;

        for (const key of [
            "organizationId", "createdBy", "updatedBy", "deletedAt", "deletedBy", "version",
            "isEstimate", "appliedPaymentAttemptId", "paymentScheduleSnapshot",
        ]) {
            expect(order).not.toHaveProperty(key);
        }
        const item = (order.items as Record<string, unknown>[])[0];
        for (const key of ["lineType", "amountConfirmedAt"]) expect(item).not.toHaveProperty(key);
    });

    test("exposes the read-only server-owned fields", () => {
        const order = ProductOrderSchema.parse(upstreamProductOrder());

        expect(order.creationOrigin).toBe(CatalogTransactionCreationOrigin.EXTERNAL);
        expect(order.paymentLinkRequested).toBe(true);
        expect(order.amountPaid).toBe(20);
        expect(order.shippingQuoteId).toBe("sq_1");
        expect(order.commercialTerms).toEqual({
            customerGroupId: "grp_1",
            paymentTerms: PaymentTerms.NET_30,
            paymentDueAt: 1_702_592_000_000,
            currency: "USD",
            creditLimit: 5_000,
            shippingAmountBeforeWaiver: 12.5,
        });
        expect(order.items[0].requiresAmount).toBe(true);
    });

    test("applies defaults for historical records without the new fields", () => {
        const record = upstreamProductOrder();
        for (const key of ["creationOrigin", "paymentLinkRequested", "amountPaid", "shippingQuoteId", "commercialTerms"]) delete record[key];
        delete (record.items as Record<string, unknown>[])[0].requiresAmount;

        const order = ProductOrderSchema.parse(record);
        expect(order.creationOrigin).toBeUndefined();
        expect(order.paymentLinkRequested).toBe(false);
        expect(order.shippingQuoteId).toBeNull();
        expect(order.commercialTerms).toBeUndefined();
        expect(order.items[0].requiresAmount).toBe(false);
    });

    test("validates commercial terms and defaults the pre-waiver shipping amount", () => {
        const terms = { customerGroupId: null, paymentTerms: "immediate", paymentDueAt: 0, currency: "USD", creditLimit: null };

        expect(ProductOrderCommercialTermsSchema.parse(terms).shippingAmountBeforeWaiver).toBe(0);
        expect(ProductOrderCommercialTermsSchema.safeParse({ ...terms, currency: "US" }).success).toBe(false);
        expect(ProductOrderCommercialTermsSchema.safeParse({ ...terms, paymentTerms: "net_10" }).success).toBe(false);
    });

    test("rejects an unknown creationOrigin and a blank shippingQuoteId", () => {
        expect(ProductOrderSchema.safeParse({ ...upstreamProductOrder(), creationOrigin: "POS" }).success).toBe(false);
        expect(ProductOrderSchema.safeParse({ ...upstreamProductOrder(), shippingQuoteId: "" }).success).toBe(false);
    });

    test("rejects an item without a variantId", () => {
        const record = upstreamProductOrder();
        const items = record.items as Record<string, unknown>[];
        delete items[0].variantId;

        expect(ProductOrderSchema.safeParse(record).success).toBe(false);
    });
});

describe("CreateProductOrderSchema", () => {
    const payload = {
        customerId: "cust_1",
        orderDate: 1_700_000_000_000,
        priceListId: "pl_1",
        shippingAddressId: "addr_1",
        items: [{ productId: "prod_1", variantId: "var_1", itemName: "Classic T-Shirt", quantity: 1, unitPrice: 25, totalPrice: 25 }],
        pricing: { subtotal: 25, total: 25 },
        metadata: { campaign: "spring" },
    };

    test("accepts a representative create payload and applies upstream defaults", () => {
        const parsed = CreateProductOrderSchema.parse(payload);

        expect(parsed.status).toBe(OrderStatus.PENDING);
        expect(parsed.paymentStatus).toBe(PaymentStatus.PENDING);
        expect(parsed.items[0].sku).toBeNull();
        expect(parsed.priceListId).toBe("pl_1");
        expect(parsed.paymentLinkRequested).toBe(false);
    });

    test("accepts paymentLinkRequested", () => {
        expect(CreateProductOrderSchema.parse({ ...payload, paymentLinkRequested: true }).paymentLinkRequested).toBe(true);
    });

    test("does not accept server-owned fields", () => {
        const parsed = CreateProductOrderSchema.parse({
            ...payload,
            customer: { name: "Jane" },
            cancelReason: "n/a",
            shippedDate: 1,
            serviceConversationConfigId: "scc_1",
            creationOrigin: "WIIL",
            amountPaid: 25,
            shippingQuoteId: "sq_1",
            commercialTerms: { customerGroupId: null, paymentTerms: "immediate", paymentDueAt: 0, currency: "USD", creditLimit: null },
        }) as Record<string, unknown>;

        for (const key of [
            "customer", "cancelReason", "shippedDate", "serviceConversationConfigId",
            "creationOrigin", "amountPaid", "shippingQuoteId", "commercialTerms",
        ]) {
            expect(parsed).not.toHaveProperty(key);
        }
    });

    test("does not accept the requiresAmount item snapshot", () => {
        const parsed = CreateProductOrderSchema.parse({ ...payload, items: [{ ...payload.items[0], requiresAmount: true }] });
        expect(parsed.items[0]).not.toHaveProperty("requiresAmount");
        expect(CreateProductOrderItemSchema.parse({ ...payload.items[0], requiresAmount: true })).not.toHaveProperty("requiresAmount");
    });

    test("requires a variantId on every item", () => {
        const { variantId: _variantId, ...item } = payload.items[0];
        expect(CreateProductOrderSchema.safeParse({ ...payload, items: [item] }).success).toBe(false);
    });
});

describe("UpdateProductOrderSchema", () => {
    test("leaves omitted fields absent", () => {
        expect(UpdateProductOrderSchema.parse({ id: "po_1", notes: "Leave at door" })).toEqual({ id: "po_1", notes: "Leave at door" });
    });

    test("accepts existing and new items together", () => {
        const parsed = UpdateProductOrderSchema.parse({
            id: "po_1",
            items: [
                { id: "poi_1", productOrderId: "po_1", productId: "prod_1", variantId: "var_1", itemName: "Tee", quantity: 1, unitPrice: 25, totalPrice: 25 },
                { productId: "prod_2", variantId: "var_2", itemName: "Cap", quantity: 1, unitPrice: 15, totalPrice: 15 },
            ],
        });

        expect(parsed.items?.[0]).toHaveProperty("id", "poi_1");
        expect(parsed.items?.[1]).not.toHaveProperty("id");
    });

    test("does not accept paymentLinkRequested, server-owned fields, or the requiresAmount item snapshot", () => {
        const parsed = UpdateProductOrderSchema.parse({
            id: "po_1",
            paymentLinkRequested: true,
            creationOrigin: "WIIL",
            amountPaid: 25,
            shippingQuoteId: "sq_1",
            commercialTerms: null,
            items: [
                { id: "poi_1", productOrderId: "po_1", productId: "prod_1", variantId: "var_1", itemName: "Tee", quantity: 1, unitPrice: 25, totalPrice: 25, requiresAmount: true },
                { productId: "prod_2", variantId: "var_2", itemName: "Cap", quantity: 1, unitPrice: 15, totalPrice: 15, requiresAmount: true },
            ],
        }) as Record<string, unknown>;

        for (const key of ["paymentLinkRequested", "creationOrigin", "amountPaid", "shippingQuoteId", "commercialTerms"]) {
            expect(parsed).not.toHaveProperty(key);
        }
        for (const item of parsed.items as Record<string, unknown>[]) expect(item).not.toHaveProperty("requiresAmount");
    });

    test("accepts a null cancelReason", () => {
        expect(UpdateProductOrderSchema.parse({ id: "po_1", cancelReason: null }).cancelReason).toBeNull();
    });
});

describe("UpdateProductOrderStatusSchema", () => {
    test("accepts null shipping fields", () => {
        const parsed = UpdateProductOrderStatusSchema.parse({ id: "po_1", status: "completed", shippedDate: null, trackingNumber: null });
        expect(parsed.status).toBe(OrderStatus.COMPLETED);
        expect(parsed.shippedDate).toBeNull();
    });
});
