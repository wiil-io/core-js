import { describe, expect, test } from "vitest";
import {
    BusinessIntegrationProvider,
    CatalogTransactionCreationOrigin,
    MenuOrderType,
    OrderStatus,
    PaymentStatus,
} from "../../type-definitions";
import { CreateMenuOrderSchema, MenuOrderSchema, UpdateMenuOrderSchema, UpdateMenuOrderStatusSchema } from "./menu.order.schema";

const pricing = {
    subtotal: 20,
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
    total: 20,
    currency: "USD",
};

const storedOrder = {
    id: "order_1",
    organizationId: "org_1",
    creationOrigin: CatalogTransactionCreationOrigin.WIIL,
    createdAt: 1760000000000,
    updatedAt: 1760000100000,
    createdBy: "user_1",
    version: 4,
    locationId: null,
    channelId: null,
    terminalId: null,
    operatorId: null,
    orderNumber: "A-42",
    type: MenuOrderType.DINE_IN,
    status: OrderStatus.COMPLETED,
    items: [{
        id: "oi_1",
        menuOrderId: "order_1",
        menuItemId: "item_1",
        variantId: "var_1",
        menuSetId: null,
        itemName: "Classic Burger",
        quantity: 2,
        unitPrice: 10,
        totalPrice: 20,
        specialInstructions: null,
        customizations: null,
        modifiers: [{ modifierGroupId: "mg_1", modifierOptionId: "mo_1", groupName: "Add-ons", optionName: "Bacon", quantity: 1, priceDelta: 0 }],
        status: OrderStatus.COMPLETED,
        preparationTime: null,
        notes: null,
        roundNumber: 2,
    }],
    customerId: "cust_1",
    customer: {
        customerId: "cust_1",
        name: "Ada Lovelace",
        phone: "+44 20 7946 0000",
        address: { street: "1 High St", street2: null, city: "London", state: "LDN", postalCode: "N1 1AA", country: "gb" },
    },
    pricing,
    paymentStatus: PaymentStatus.NOT_REQUIRED,
    paymentMethod: null,
    paymentReference: null,
    orderDate: 1760000000000,
    requestedTime: null,
    estimatedReadyTime: null,
    actualReadyTime: null,
    specialInstructions: null,
    allergies: null,
    tableNumber: "12",
    externalRef: {
        businessIntegrationConfigurationId: "bic_1",
        businessIntegrationProvider: BusinessIntegrationProvider.UBER_EATS,
        externalId: "ue_123",
        url: null,
        syncedAt: null,
    },
    cancelReason: null,
    notes: null,
    serviceConversationConfigId: null,
    deliveryAddress: null,
    shippingAddressId: null,
    tip: null,
    metadata: null,
    completedAt: 1760000200000,
    inDiningOrderId: "tab_1",
};

describe("menu orders", () => {
    test("parses a stored order with nulls, not_required payment, customer, and new-shape externalRef", () => {
        const order = MenuOrderSchema.parse(storedOrder);
        expect(order.paymentStatus).toBe(PaymentStatus.NOT_REQUIRED);
        expect(order.customer?.address?.country).toBe("GB");
        expect(order.externalRef?.businessIntegrationProvider).toBe(BusinessIntegrationProvider.UBER_EATS);
        expect(order.items[0].roundNumber).toBe(2);
        expect(order.completedAt).toBe(1760000200000);
        expect(order.inDiningOrderId).toBe("tab_1");
        expect(order).not.toHaveProperty("organizationId");
        expect(order.creationOrigin).toBe(CatalogTransactionCreationOrigin.WIIL);
    });

    test("rejects a legacy externalRef with only a source", () => {
        expect(MenuOrderSchema.safeParse({
            ...storedOrder,
            externalRef: { externalId: "dd_1", source: "doordash" },
        }).success).toBe(false);
    });

    test("creates an order with customer and metadata; server-set fields are dropped", () => {
        const created = CreateMenuOrderSchema.parse({
            type: MenuOrderType.TAKEOUT,
            customerId: "cust_1",
            customer: { name: "Ada Lovelace", email: "ada@example.com" },
            items: [{ menuItemId: "item_1", variantId: "var_1", itemName: "Classic Burger", quantity: 1, unitPrice: 10, totalPrice: 10, roundNumber: 1 }],
            pricing: { subtotal: 10, total: 10 },
            orderDate: 1760000000000,
            serviceConversationConfigId: "scc_1",
            metadata: { source: "kiosk" },
            completedAt: 1,
            inDiningOrderId: "tab_1",
        });
        expect(created.customer).toEqual({ name: "Ada Lovelace", email: "ada@example.com" });
        expect(created).not.toHaveProperty("serviceConversationConfigId");
        expect(created.metadata).toEqual({ source: "kiosk" });
        expect(created.paymentStatus).toBe(PaymentStatus.PENDING);
        expect(created.cancelReason).toBeNull();
        expect(created.items[0]).not.toHaveProperty("roundNumber");
        expect(created).not.toHaveProperty("completedAt");
        expect(created).not.toHaveProperty("inDiningOrderId");
    });

    test("updates leave omitted fields untouched", () => {
        expect(UpdateMenuOrderSchema.parse({ id: "order_1", tableNumber: "7" })).toEqual({ id: "order_1", tableNumber: "7" });
        expect(UpdateMenuOrderStatusSchema.parse({ id: "order_1", status: OrderStatus.READY }))
            .toEqual({ id: "order_1", status: OrderStatus.READY });
    });
});

describe("menu order payment, delivery and server-set fields", () => {
    const createInput = {
        type: MenuOrderType.DELIVERY,
        customerId: "cust_1",
        items: [{ menuItemId: "item_1", variantId: "var_1", itemName: "Classic Burger", quantity: 1, unitPrice: 10, totalPrice: 10 }],
        pricing: { subtotal: 10, total: 10 },
        orderDate: 1760000000000,
    };

    const deliveryAddress = {
        street: "1 High St",
        street2: "Flat 2",
        city: "London",
        state: "LDN",
        postalCode: "N1 1AA",
        country: " gb ",
        deliveryInstructions: "Ring the bell",
        coordinates: { latitude: 51.5, longitude: -0.12 },
    };

    test("parses server-set order and line fields on a stored order", () => {
        const order = MenuOrderSchema.parse({
            ...storedOrder,
            items: [{ ...storedOrder.items[0], requiresAmount: true }],
            paymentLinkRequested: true,
            amountPaid: 12.5,
            kitchenTiming: { dueAt: 1760000900000, isLate: false },
            shippingQuoteId: "quote_1",
            deliveryTrackingUrl: "https://track.example.com/abc",
        });
        expect(order.items[0].requiresAmount).toBe(true);
        expect(order.paymentLinkRequested).toBe(true);
        expect(order.amountPaid).toBe(12.5);
        expect(order.kitchenTiming).toEqual({ dueAt: 1760000900000, isLate: false });
        expect(order.shippingQuoteId).toBe("quote_1");
        expect(order.deliveryTrackingUrl).toBe("https://track.example.com/abc");
    });

    test("defaults the new fields on an older stored order", () => {
        const order = MenuOrderSchema.parse(storedOrder);
        expect(order.paymentLinkRequested).toBe(false);
        expect(order.items[0].requiresAmount).toBe(false);
        expect(order.shippingQuoteId).toBeNull();
        expect(order.deliveryTrackingUrl).toBeNull();
        expect(order).not.toHaveProperty("amountPaid");
        expect(order).not.toHaveProperty("kitchenTiming");
        expect(MenuOrderSchema.safeParse({ ...storedOrder, creationOrigin: "AGENT" }).success).toBe(false);
        expect(MenuOrderSchema.safeParse({ ...storedOrder, kitchenTiming: { dueAt: null } }).success).toBe(false);
    });

    test("parses the full delivery address and defaults its optional parts", () => {
        const created = CreateMenuOrderSchema.parse({ ...createInput, deliveryAddress });
        expect(created.deliveryAddress).toEqual({ ...deliveryAddress, country: "GB" });
        expect(CreateMenuOrderSchema.parse({ ...createInput, deliveryAddress: { street: "1 High St", city: "London", postalCode: "N1 1AA" } }).deliveryAddress)
            .toEqual({
                street: "1 High St",
                street2: null,
                city: "London",
                state: null,
                postalCode: "N1 1AA",
                country: null,
                deliveryInstructions: null,
                coordinates: null,
            });
        expect(CreateMenuOrderSchema.safeParse({ ...createInput, deliveryAddress: { ...deliveryAddress, country: "GBR" } }).success).toBe(false);
        expect(CreateMenuOrderSchema.safeParse({ ...createInput, deliveryAddress: { ...deliveryAddress, coordinates: { latitude: 91, longitude: 0 } } }).success)
            .toBe(false);
    });

    test("create accepts paymentLinkRequested and drops server-set fields", () => {
        const created = CreateMenuOrderSchema.parse({
            ...createInput,
            items: [{ ...createInput.items[0], requiresAmount: true }],
            paymentLinkRequested: true,
            creationOrigin: CatalogTransactionCreationOrigin.EXTERNAL,
            amountPaid: 10,
            kitchenTiming: { dueAt: null, isLate: false },
            shippingQuoteId: "quote_1",
            deliveryTrackingUrl: "https://track.example.com/abc",
        });
        expect(created.paymentLinkRequested).toBe(true);
        expect(CreateMenuOrderSchema.parse(createInput).paymentLinkRequested).toBe(false);
        expect(created.items[0]).not.toHaveProperty("requiresAmount");
        for (const field of ["creationOrigin", "amountPaid", "kitchenTiming", "shippingQuoteId", "deliveryTrackingUrl"]) {
            expect(created).not.toHaveProperty(field);
        }
    });

    test("update does not accept paymentLinkRequested or server-set fields", () => {
        expect(UpdateMenuOrderSchema.parse({
            id: "order_1",
            paymentLinkRequested: true,
            creationOrigin: CatalogTransactionCreationOrigin.WIIL,
            amountPaid: 10,
            kitchenTiming: { dueAt: null, isLate: true },
            shippingQuoteId: "quote_1",
            deliveryTrackingUrl: "https://track.example.com/abc",
            tip: 2,
        })).toEqual({ id: "order_1", tip: 2 });
    });

    test("update items are the full line list: lines with an id change that line, lines without one are added", () => {
        const update = UpdateMenuOrderSchema.parse({
            id: "order_1",
            items: [
                { ...createInput.items[0], id: "oi_1", quantity: 2, totalPrice: 20, requiresAmount: true },
                { menuItemId: "item_2", variantId: "var_2", itemName: "Fries", quantity: 1, unitPrice: 3, totalPrice: 3 },
            ],
        });
        expect(update.items?.[0].id).toBe("oi_1");
        expect(update.items?.[0].quantity).toBe(2);
        expect(update.items?.[0]).not.toHaveProperty("requiresAmount");
        expect(update.items?.[1]).not.toHaveProperty("id");
        expect(update.items?.[0]).not.toHaveProperty("status");
        expect(update.items?.[1]).toEqual({ menuItemId: "item_2", variantId: "var_2", itemName: "Fries", quantity: 1, unitPrice: 3, totalPrice: 3 });
    });

    test("update lines keep menu item and variant IDs required and reject repeated or empty line IDs", () => {
        const line = { ...createInput.items[0], id: "oi_1" };
        expect(UpdateMenuOrderSchema.safeParse({ id: "order_1", items: [{ ...line, menuItemId: undefined }] }).success).toBe(false);
        expect(UpdateMenuOrderSchema.safeParse({ id: "order_1", items: [{ ...line, variantId: null }] }).success).toBe(false);
        expect(UpdateMenuOrderSchema.safeParse({ id: "order_1", items: [{ ...line, lineType: "custom", menuItemId: null, variantId: null }] }).success)
            .toBe(false);
        const repeated = UpdateMenuOrderSchema.safeParse({ id: "order_1", items: [line, { ...line, quantity: 3 }] });
        expect(repeated.success).toBe(false);
        expect(repeated.error?.issues[0].path).toEqual(["items", 1, "id"]);
        expect(UpdateMenuOrderSchema.safeParse({ id: "order_1", items: [{ ...line, id: "" }] }).success).toBe(false);
        expect(UpdateMenuOrderSchema.safeParse({ id: "order_1", items: [] }).success).toBe(false);
    });
});
