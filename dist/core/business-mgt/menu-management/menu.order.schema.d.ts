import z from "zod";
import { MenuOrderType, OrderStatus, PaymentStatus } from "../../type-definitions";
/**
 * @fileoverview Menu order schema definitions for restaurant/food service.
 * @module business-mgt/menu-order
 *
 * Includes menu orders, order items, customizations, and status tracking
 * for dine-in, takeout, and delivery order management.
 */
/**
 * Menu delivery address schema.
 * A menu order's delivery address. Every field beyond the street is optional; a courier is only
 * quoted for an address with its street, city, state, postal code and country.
 *
 * @typedef {Object} MenuDeliveryAddress
 * @property {string} street - Street address with number/unit
 * @property {string} [street2] - Apartment, suite or unit
 * @property {string} [city] - City name
 * @property {string} [state] - State, province or region
 * @property {string} [postalCode] - Postal/ZIP code
 * @property {string} [country] - ISO 3166-1 alpha-2 country code, normalized to upper case
 * @property {string} [deliveryInstructions] - Instructions for the courier
 * @property {GeoCoordinates} [coordinates] - Latitude and longitude of the address, when known
 */
export declare const MenuDeliveryAddressSchema: z.ZodObject<{
    street: z.ZodString;
    street2: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    city: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    state: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    postalCode: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    country: z.ZodDefault<z.ZodNullable<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>>>;
    deliveryInstructions: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    coordinates: z.ZodDefault<z.ZodNullable<z.ZodObject<{
        latitude: z.ZodNumber;
        longitude: z.ZodNumber;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Kitchen timing schema.
 * Timing computed by the server for kitchen work at the time of a read; never persisted.
 *
 * @typedef {Object} KitchenTiming
 * @property {number|null} dueAt - Kitchen deadline as a Unix timestamp in milliseconds; null when none applies
 * @property {boolean} isLate - Whether active kitchen work has passed its deadline at the time of the read
 */
export declare const KitchenTimingSchema: z.ZodObject<{
    dueAt: z.ZodNullable<z.ZodNumber>;
    isLate: z.ZodBoolean;
}, z.core.$strip>;
/**
 * Base menu order item schema.
 *
 * @typedef {Object} MenuOrderItemBase
 * @property {string} menuItemId - Menu item ID being ordered
 * @property {string} variantId - Menu item variant ID being ordered
 * @property {string} [menuSetId] - Original menu set ID if from a set
 * @property {string} itemName - Name of the menu item
 * @property {number} quantity - Quantity ordered
 * @property {number} unitPrice - Price per unit
 * @property {number} totalPrice - Total price for this item
 * @property {string} [specialInstructions] - Special preparation instructions
 * @property {Array} [customizations] - Item customizations with additional costs
 * @property {Array} [modifiers] - Resolved modifiers with names and pricing
 * @property {string} status - Item status
 * @property {number} [preparationTime] - Estimated prep time in minutes
 * @property {string} [notes] - Additional notes
 */
export declare const MenuOrderItemBaseSchema: z.ZodObject<{
    menuItemId: z.ZodString;
    variantId: z.ZodString;
    menuSetId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    itemName: z.ZodString;
    quantity: z.ZodNumber;
    unitPrice: z.ZodNumber;
    totalPrice: z.ZodNumber;
    specialInstructions: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    customizations: z.ZodDefault<z.ZodNullable<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        value: z.ZodString;
        additionalCost: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>>>;
    modifiers: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        modifierGroupId: z.ZodOptional<z.ZodString>;
        modifierOptionId: z.ZodOptional<z.ZodString>;
        externalModifierGroupId: z.ZodOptional<z.ZodString>;
        externalModifierOptionId: z.ZodOptional<z.ZodString>;
        groupName: z.ZodString;
        optionName: z.ZodString;
        quantity: z.ZodDefault<z.ZodNumber>;
        priceDelta: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>>>;
    status: z.ZodDefault<z.ZodEnum<typeof OrderStatus>>;
    preparationTime: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    notes: z.ZodDefault<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
/**
 * Menu order item schema.
 * Item with IDs (for existing items).
 *
 * @typedef {Object} MenuOrderItem
 * @property {string} id - Unique identifier for this menu order item
 * @property {string} menuOrderId - Parent menu order ID
 * @property {boolean} requiresAmount - Snapshot of the menu item's requiresAmount (read-only)
 * @property {number} [roundNumber] - Table tab round the item was sent to the kitchen in (read-only)
 */
export declare const MenuOrderItemSchema: z.ZodObject<{
    menuItemId: z.ZodString;
    variantId: z.ZodString;
    menuSetId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    itemName: z.ZodString;
    quantity: z.ZodNumber;
    unitPrice: z.ZodNumber;
    totalPrice: z.ZodNumber;
    specialInstructions: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    customizations: z.ZodDefault<z.ZodNullable<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        value: z.ZodString;
        additionalCost: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>>>;
    modifiers: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        modifierGroupId: z.ZodOptional<z.ZodString>;
        modifierOptionId: z.ZodOptional<z.ZodString>;
        externalModifierGroupId: z.ZodOptional<z.ZodString>;
        externalModifierOptionId: z.ZodOptional<z.ZodString>;
        groupName: z.ZodString;
        optionName: z.ZodString;
        quantity: z.ZodDefault<z.ZodNumber>;
        priceDelta: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>>>;
    status: z.ZodDefault<z.ZodEnum<typeof OrderStatus>>;
    preparationTime: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    notes: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    id: z.ZodString;
    menuOrderId: z.ZodString;
    requiresAmount: z.ZodDefault<z.ZodBoolean>;
    roundNumber: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, z.core.$strip>;
/**
 * Menu order update line schema.
 * A line of an order update's full line list: with the `id` of one of the order's lines it
 * changes that line; without one it is a new line. Line defaults are not applied here, so an
 * omitted field is never sent as its default; the server applies defaults to new lines.
 *
 * @typedef {Object} UpdateMenuOrderLine
 * @property {string} [id] - ID of the order line this line changes; absent for a new line
 */
export declare const UpdateMenuOrderLineSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    menuItemId: z.ZodString;
    variantId: z.ZodString;
    menuSetId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    itemName: z.ZodString;
    quantity: z.ZodNumber;
    unitPrice: z.ZodNumber;
    totalPrice: z.ZodNumber;
    specialInstructions: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    customizations: z.ZodDefault<z.ZodNullable<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        value: z.ZodString;
        additionalCost: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>>>;
    modifiers: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        modifierGroupId: z.ZodOptional<z.ZodString>;
        modifierOptionId: z.ZodOptional<z.ZodString>;
        externalModifierGroupId: z.ZodOptional<z.ZodString>;
        externalModifierOptionId: z.ZodOptional<z.ZodString>;
        groupName: z.ZodString;
        optionName: z.ZodString;
        quantity: z.ZodDefault<z.ZodNumber>;
        priceDelta: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>>>;
    status: z.ZodDefault<z.ZodEnum<typeof OrderStatus>>;
    preparationTime: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    notes: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    id: z.ZodOptional<z.ZodString>;
}>, z.core.$strip>;
/**
 * Menu order schema.
 *
 * @typedef {Object} MenuOrder
 * @property {CatalogTransactionCreationOrigin} [creationOrigin] - Where the order was created (read-only)
 * @property {boolean} paymentLinkRequested - Send the customer a payment link when the order is created
 * @property {string} [locationId] - Business location ID
 * @property {string} [channelId] - Channel ID for multi-channel orders
 * @property {string} [terminalId] - Terminal/register ID
 * @property {string} [operatorId] - Operator/staff user ID
 * @property {string} [orderNumber] - Human-readable order number
 * @property {string} type - Order type (dine-in, takeout, delivery)
 * @property {string} status - Current order status
 * @property {Array} items - Items in the order
 * @property {string} customerId - ID of the customer placing the order
 * @property {OrderCustomer} [customer] - Customer contact details captured on the order
 * @property {Object} pricing - Pricing details
 * @property {string} paymentStatus - Payment status
 * @property {string} [paymentMethod] - Payment method used
 * @property {string} [paymentReference] - Payment reference number
 * @property {number} [amountPaid] - Amount payment processing has applied toward the order (read-only)
 * @property {number} orderDate - Order date as Unix timestamp
 * @property {number} [requestedTime] - Requested pickup/delivery time
 * @property {number} [estimatedReadyTime] - Estimated ready time
 * @property {number} [actualReadyTime] - Actual ready time
 * @property {KitchenTiming} [kitchenTiming] - Server-calculated kitchen timing (read-only)
 * @property {string} [specialInstructions] - Special instructions
 * @property {string[]} [allergies] - Customer allergies
 * @property {string} [tableNumber] - Table number for dine-in
 * @property {Object} [externalRef] - External system reference for synced orders
 * @property {string} [cancelReason] - Reason for cancellation
 * @property {string} [notes] - Additional notes
 * @property {string} [serviceConversationConfigId] - Service conversation config ID
 * @property {MenuDeliveryAddress} [deliveryAddress] - Delivery address if applicable
 * @property {string} [shippingAddressId] - Reference to saved shipping address
 * @property {string} [shippingQuoteId] - Delivery quote the order was placed with (read-only)
 * @property {string} [deliveryTrackingUrl] - Courier tracking link once a delivery is booked (read-only)
 * @property {number} [tip] - Tip amount for the order
 * @property {Object} [metadata] - Additional order-specific metadata
 * @property {number} [completedAt] - When the order first became completed (read-only)
 * @property {string} [inDiningOrderId] - Table tab whose close created this order (read-only)
 */
export declare const MenuOrderSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    creationOrigin: z.ZodOptional<z.ZodEnum<typeof import("../../type-definitions").CatalogTransactionCreationOrigin>>;
    paymentLinkRequested: z.ZodDefault<z.ZodBoolean>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    channelId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    terminalId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    operatorId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    orderNumber: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    type: z.ZodEnum<typeof MenuOrderType>;
    status: z.ZodDefault<z.ZodEnum<typeof OrderStatus>>;
    items: z.ZodArray<z.ZodObject<{
        menuItemId: z.ZodString;
        variantId: z.ZodString;
        menuSetId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        itemName: z.ZodString;
        quantity: z.ZodNumber;
        unitPrice: z.ZodNumber;
        totalPrice: z.ZodNumber;
        specialInstructions: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        customizations: z.ZodDefault<z.ZodNullable<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            value: z.ZodString;
            additionalCost: z.ZodDefault<z.ZodNumber>;
        }, z.core.$strip>>>>;
        modifiers: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            modifierGroupId: z.ZodOptional<z.ZodString>;
            modifierOptionId: z.ZodOptional<z.ZodString>;
            externalModifierGroupId: z.ZodOptional<z.ZodString>;
            externalModifierOptionId: z.ZodOptional<z.ZodString>;
            groupName: z.ZodString;
            optionName: z.ZodString;
            quantity: z.ZodDefault<z.ZodNumber>;
            priceDelta: z.ZodDefault<z.ZodNumber>;
        }, z.core.$strip>>>>;
        status: z.ZodDefault<z.ZodEnum<typeof OrderStatus>>;
        preparationTime: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
        notes: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        id: z.ZodString;
        menuOrderId: z.ZodString;
        requiresAmount: z.ZodDefault<z.ZodBoolean>;
        roundNumber: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>;
    customerId: z.ZodString;
    customer: z.ZodDefault<z.ZodNullable<z.ZodObject<{
        customerId: z.ZodOptional<z.ZodString>;
        name: z.ZodString;
        phone: z.ZodOptional<z.ZodString>;
        email: z.ZodOptional<z.ZodEmail>;
        address: z.ZodOptional<z.ZodObject<{
            street: z.ZodString;
            street2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            city: z.ZodString;
            state: z.ZodString;
            postalCode: z.ZodString;
            country: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
            deliveryInstructions: z.ZodOptional<z.ZodString>;
            coordinates: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                latitude: z.ZodNumber;
                longitude: z.ZodNumber;
            }, z.core.$strip>>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>>;
    pricing: z.ZodObject<{
        subtotalBeforeTax: z.ZodOptional<z.ZodNumber>;
        subtotal: z.ZodNumber;
        appliedPricingRules: z.ZodDefault<z.ZodArray<z.ZodObject<{
            pricingRuleId: z.ZodOptional<z.ZodString>;
            discountRuleId: z.ZodOptional<z.ZodString>;
            code: z.ZodOptional<z.ZodString>;
            externalPricingRuleId: z.ZodOptional<z.ZodString>;
            name: z.ZodString;
            applyLevel: z.ZodDefault<z.ZodEnum<typeof import("../../type-definitions").PricingRuleApplyLevel>>;
            adjustmentType: z.ZodEnum<typeof import("../../type-definitions").PricingRuleAdjustmentType>;
            adjustmentValue: z.ZodNumber;
            baseAmount: z.ZodNumber;
            adjustedAmount: z.ZodNumber;
            deltaAmount: z.ZodNumber;
            appliedAt: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>>;
        totalPricingAdjustmentAmount: z.ZodDefault<z.ZodNumber>;
        subtotalAfterPricingRules: z.ZodOptional<z.ZodNumber>;
        appliedDiscounts: z.ZodDefault<z.ZodArray<z.ZodObject<{
            discountRuleId: z.ZodOptional<z.ZodString>;
            customerGroupId: z.ZodOptional<z.ZodString>;
            externalDiscountId: z.ZodOptional<z.ZodString>;
            name: z.ZodString;
            code: z.ZodOptional<z.ZodString>;
            scope: z.ZodDefault<z.ZodEnum<typeof import("../../type-definitions").DiscountScope>>;
            type: z.ZodEnum<typeof import("../../type-definitions").DiscountType>;
            value: z.ZodNumber;
            discountableAmount: z.ZodNumber;
            discountAmount: z.ZodNumber;
            lineIndex: z.ZodOptional<z.ZodNumber>;
            quantity: z.ZodOptional<z.ZodNumber>;
            productId: z.ZodOptional<z.ZodString>;
            menuItemId: z.ZodOptional<z.ZodString>;
            variantId: z.ZodOptional<z.ZodString>;
            isStacked: z.ZodDefault<z.ZodBoolean>;
        }, z.core.$strip>>>;
        totalDiscountAmount: z.ZodDefault<z.ZodNumber>;
        subtotalAfterDiscount: z.ZodOptional<z.ZodNumber>;
        appliedTaxes: z.ZodDefault<z.ZodArray<z.ZodObject<{
            taxRuleId: z.ZodOptional<z.ZodString>;
            externalTaxId: z.ZodOptional<z.ZodString>;
            productId: z.ZodOptional<z.ZodString>;
            menuItemId: z.ZodOptional<z.ZodString>;
            businessServiceId: z.ZodOptional<z.ZodString>;
            resourceId: z.ZodOptional<z.ZodString>;
            membershipPlanId: z.ZodOptional<z.ZodString>;
            variantId: z.ZodOptional<z.ZodString>;
            name: z.ZodString;
            scope: z.ZodDefault<z.ZodEnum<typeof import("../../type-definitions").TaxScope>>;
            rateType: z.ZodEnum<typeof import("../../type-definitions").TaxRateType>;
            rateValue: z.ZodNumber;
            taxableAmount: z.ZodNumber;
            taxAmount: z.ZodNumber;
            isInclusive: z.ZodDefault<z.ZodBoolean>;
        }, z.core.$strip>>>;
        totalTaxAmount: z.ZodDefault<z.ZodNumber>;
        tax: z.ZodDefault<z.ZodNumber>;
        tip: z.ZodDefault<z.ZodNumber>;
        shippingAmount: z.ZodDefault<z.ZodNumber>;
        discount: z.ZodDefault<z.ZodNumber>;
        subtotalAfterTax: z.ZodOptional<z.ZodNumber>;
        total: z.ZodNumber;
        currency: z.ZodDefault<z.ZodString>;
    }, z.core.$strip>;
    paymentStatus: z.ZodDefault<z.ZodEnum<typeof PaymentStatus>>;
    paymentMethod: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    paymentReference: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    amountPaid: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    orderDate: z.ZodNumber;
    requestedTime: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    estimatedReadyTime: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    actualReadyTime: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    kitchenTiming: z.ZodOptional<z.ZodObject<{
        dueAt: z.ZodNullable<z.ZodNumber>;
        isLate: z.ZodBoolean;
    }, z.core.$strip>>;
    specialInstructions: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    allergies: z.ZodDefault<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    tableNumber: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    externalRef: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalId: z.ZodString;
        url: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
        syncedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>;
    cancelReason: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    notes: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    serviceConversationConfigId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    deliveryAddress: z.ZodDefault<z.ZodNullable<z.ZodObject<{
        street: z.ZodString;
        street2: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        city: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        state: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        postalCode: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        country: z.ZodDefault<z.ZodNullable<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>>>;
        deliveryInstructions: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        coordinates: z.ZodDefault<z.ZodNullable<z.ZodObject<{
            latitude: z.ZodNumber;
            longitude: z.ZodNumber;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>;
    shippingAddressId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    shippingQuoteId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    deliveryTrackingUrl: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    tip: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    completedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    inDiningOrderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
/**
 * Schema for creating a new menu order.
 * Omits auto-generated and server-set fields and uses base items without IDs or server-set line fields.
 */
export declare const CreateMenuOrderSchema: z.ZodObject<{
    type: z.ZodEnum<typeof MenuOrderType>;
    status: z.ZodDefault<z.ZodEnum<typeof OrderStatus>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    customerId: z.ZodString;
    tip: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    customer: z.ZodDefault<z.ZodNullable<z.ZodObject<{
        customerId: z.ZodOptional<z.ZodString>;
        name: z.ZodString;
        phone: z.ZodOptional<z.ZodString>;
        email: z.ZodOptional<z.ZodEmail>;
        address: z.ZodOptional<z.ZodObject<{
            street: z.ZodString;
            street2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            city: z.ZodString;
            state: z.ZodString;
            postalCode: z.ZodString;
            country: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
            deliveryInstructions: z.ZodOptional<z.ZodString>;
            coordinates: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                latitude: z.ZodNumber;
                longitude: z.ZodNumber;
            }, z.core.$strip>>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>>;
    notes: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    channelId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    specialInstructions: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    paymentLinkRequested: z.ZodDefault<z.ZodBoolean>;
    terminalId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    operatorId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    pricing: z.ZodObject<{
        subtotalBeforeTax: z.ZodOptional<z.ZodNumber>;
        subtotal: z.ZodNumber;
        appliedPricingRules: z.ZodDefault<z.ZodArray<z.ZodObject<{
            pricingRuleId: z.ZodOptional<z.ZodString>;
            discountRuleId: z.ZodOptional<z.ZodString>;
            code: z.ZodOptional<z.ZodString>;
            externalPricingRuleId: z.ZodOptional<z.ZodString>;
            name: z.ZodString;
            applyLevel: z.ZodDefault<z.ZodEnum<typeof import("../../type-definitions").PricingRuleApplyLevel>>;
            adjustmentType: z.ZodEnum<typeof import("../../type-definitions").PricingRuleAdjustmentType>;
            adjustmentValue: z.ZodNumber;
            baseAmount: z.ZodNumber;
            adjustedAmount: z.ZodNumber;
            deltaAmount: z.ZodNumber;
            appliedAt: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>>;
        totalPricingAdjustmentAmount: z.ZodDefault<z.ZodNumber>;
        subtotalAfterPricingRules: z.ZodOptional<z.ZodNumber>;
        appliedDiscounts: z.ZodDefault<z.ZodArray<z.ZodObject<{
            discountRuleId: z.ZodOptional<z.ZodString>;
            customerGroupId: z.ZodOptional<z.ZodString>;
            externalDiscountId: z.ZodOptional<z.ZodString>;
            name: z.ZodString;
            code: z.ZodOptional<z.ZodString>;
            scope: z.ZodDefault<z.ZodEnum<typeof import("../../type-definitions").DiscountScope>>;
            type: z.ZodEnum<typeof import("../../type-definitions").DiscountType>;
            value: z.ZodNumber;
            discountableAmount: z.ZodNumber;
            discountAmount: z.ZodNumber;
            lineIndex: z.ZodOptional<z.ZodNumber>;
            quantity: z.ZodOptional<z.ZodNumber>;
            productId: z.ZodOptional<z.ZodString>;
            menuItemId: z.ZodOptional<z.ZodString>;
            variantId: z.ZodOptional<z.ZodString>;
            isStacked: z.ZodDefault<z.ZodBoolean>;
        }, z.core.$strip>>>;
        totalDiscountAmount: z.ZodDefault<z.ZodNumber>;
        subtotalAfterDiscount: z.ZodOptional<z.ZodNumber>;
        appliedTaxes: z.ZodDefault<z.ZodArray<z.ZodObject<{
            taxRuleId: z.ZodOptional<z.ZodString>;
            externalTaxId: z.ZodOptional<z.ZodString>;
            productId: z.ZodOptional<z.ZodString>;
            menuItemId: z.ZodOptional<z.ZodString>;
            businessServiceId: z.ZodOptional<z.ZodString>;
            resourceId: z.ZodOptional<z.ZodString>;
            membershipPlanId: z.ZodOptional<z.ZodString>;
            variantId: z.ZodOptional<z.ZodString>;
            name: z.ZodString;
            scope: z.ZodDefault<z.ZodEnum<typeof import("../../type-definitions").TaxScope>>;
            rateType: z.ZodEnum<typeof import("../../type-definitions").TaxRateType>;
            rateValue: z.ZodNumber;
            taxableAmount: z.ZodNumber;
            taxAmount: z.ZodNumber;
            isInclusive: z.ZodDefault<z.ZodBoolean>;
        }, z.core.$strip>>>;
        totalTaxAmount: z.ZodDefault<z.ZodNumber>;
        tax: z.ZodDefault<z.ZodNumber>;
        tip: z.ZodDefault<z.ZodNumber>;
        shippingAmount: z.ZodDefault<z.ZodNumber>;
        discount: z.ZodDefault<z.ZodNumber>;
        subtotalAfterTax: z.ZodOptional<z.ZodNumber>;
        total: z.ZodNumber;
        currency: z.ZodDefault<z.ZodString>;
    }, z.core.$strip>;
    paymentStatus: z.ZodDefault<z.ZodEnum<typeof PaymentStatus>>;
    paymentMethod: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    paymentReference: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    orderDate: z.ZodNumber;
    requestedTime: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    estimatedReadyTime: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    allergies: z.ZodDefault<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    tableNumber: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    externalRef: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalId: z.ZodString;
        url: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
        syncedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>;
    deliveryAddress: z.ZodDefault<z.ZodNullable<z.ZodObject<{
        street: z.ZodString;
        street2: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        city: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        state: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        postalCode: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        country: z.ZodDefault<z.ZodNullable<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>>>;
        deliveryInstructions: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        coordinates: z.ZodDefault<z.ZodNullable<z.ZodObject<{
            latitude: z.ZodNumber;
            longitude: z.ZodNumber;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>;
    shippingAddressId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    items: z.ZodArray<z.ZodObject<{
        menuItemId: z.ZodString;
        variantId: z.ZodString;
        menuSetId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        itemName: z.ZodString;
        quantity: z.ZodNumber;
        unitPrice: z.ZodNumber;
        totalPrice: z.ZodNumber;
        specialInstructions: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        customizations: z.ZodDefault<z.ZodNullable<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            value: z.ZodString;
            additionalCost: z.ZodDefault<z.ZodNumber>;
        }, z.core.$strip>>>>;
        modifiers: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            modifierGroupId: z.ZodOptional<z.ZodString>;
            modifierOptionId: z.ZodOptional<z.ZodString>;
            externalModifierGroupId: z.ZodOptional<z.ZodString>;
            externalModifierOptionId: z.ZodOptional<z.ZodString>;
            groupName: z.ZodString;
            optionName: z.ZodString;
            quantity: z.ZodDefault<z.ZodNumber>;
            priceDelta: z.ZodDefault<z.ZodNumber>;
        }, z.core.$strip>>>>;
        status: z.ZodDefault<z.ZodEnum<typeof OrderStatus>>;
        preparationTime: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
        notes: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>;
    cancelReason: z.ZodDefault<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
/**
 * Schema for updating an existing menu order.
 * All fields are optional except id; omitted fields are left unchanged.
 * `paymentLinkRequested` applies only when an order is created and is not accepted here.
 * When `items` is given it is the order's full line list: a line with an `id` changes that line,
 * a line without one is added, and lines not listed are removed.
 */
export declare const UpdateMenuOrderSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    type: z.ZodOptional<z.ZodEnum<typeof MenuOrderType>>;
    status: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof OrderStatus>>>;
    metadata: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>>;
    locationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    customerId: z.ZodOptional<z.ZodString>;
    tip: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodNumber>>>;
    customer: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodObject<{
        customerId: z.ZodOptional<z.ZodString>;
        name: z.ZodString;
        phone: z.ZodOptional<z.ZodString>;
        email: z.ZodOptional<z.ZodEmail>;
        address: z.ZodOptional<z.ZodObject<{
            street: z.ZodString;
            street2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            city: z.ZodString;
            state: z.ZodString;
            postalCode: z.ZodString;
            country: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
            deliveryInstructions: z.ZodOptional<z.ZodString>;
            coordinates: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                latitude: z.ZodNumber;
                longitude: z.ZodNumber;
            }, z.core.$strip>>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>>>;
    notes: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodString>>>;
    channelId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    specialInstructions: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodString>>>;
    terminalId: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodString>>>;
    operatorId: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodString>>>;
    pricing: z.ZodOptional<z.ZodObject<{
        subtotalBeforeTax: z.ZodOptional<z.ZodNumber>;
        subtotal: z.ZodNumber;
        appliedPricingRules: z.ZodDefault<z.ZodArray<z.ZodObject<{
            pricingRuleId: z.ZodOptional<z.ZodString>;
            discountRuleId: z.ZodOptional<z.ZodString>;
            code: z.ZodOptional<z.ZodString>;
            externalPricingRuleId: z.ZodOptional<z.ZodString>;
            name: z.ZodString;
            applyLevel: z.ZodDefault<z.ZodEnum<typeof import("../../type-definitions").PricingRuleApplyLevel>>;
            adjustmentType: z.ZodEnum<typeof import("../../type-definitions").PricingRuleAdjustmentType>;
            adjustmentValue: z.ZodNumber;
            baseAmount: z.ZodNumber;
            adjustedAmount: z.ZodNumber;
            deltaAmount: z.ZodNumber;
            appliedAt: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>>;
        totalPricingAdjustmentAmount: z.ZodDefault<z.ZodNumber>;
        subtotalAfterPricingRules: z.ZodOptional<z.ZodNumber>;
        appliedDiscounts: z.ZodDefault<z.ZodArray<z.ZodObject<{
            discountRuleId: z.ZodOptional<z.ZodString>;
            customerGroupId: z.ZodOptional<z.ZodString>;
            externalDiscountId: z.ZodOptional<z.ZodString>;
            name: z.ZodString;
            code: z.ZodOptional<z.ZodString>;
            scope: z.ZodDefault<z.ZodEnum<typeof import("../../type-definitions").DiscountScope>>;
            type: z.ZodEnum<typeof import("../../type-definitions").DiscountType>;
            value: z.ZodNumber;
            discountableAmount: z.ZodNumber;
            discountAmount: z.ZodNumber;
            lineIndex: z.ZodOptional<z.ZodNumber>;
            quantity: z.ZodOptional<z.ZodNumber>;
            productId: z.ZodOptional<z.ZodString>;
            menuItemId: z.ZodOptional<z.ZodString>;
            variantId: z.ZodOptional<z.ZodString>;
            isStacked: z.ZodDefault<z.ZodBoolean>;
        }, z.core.$strip>>>;
        totalDiscountAmount: z.ZodDefault<z.ZodNumber>;
        subtotalAfterDiscount: z.ZodOptional<z.ZodNumber>;
        appliedTaxes: z.ZodDefault<z.ZodArray<z.ZodObject<{
            taxRuleId: z.ZodOptional<z.ZodString>;
            externalTaxId: z.ZodOptional<z.ZodString>;
            productId: z.ZodOptional<z.ZodString>;
            menuItemId: z.ZodOptional<z.ZodString>;
            businessServiceId: z.ZodOptional<z.ZodString>;
            resourceId: z.ZodOptional<z.ZodString>;
            membershipPlanId: z.ZodOptional<z.ZodString>;
            variantId: z.ZodOptional<z.ZodString>;
            name: z.ZodString;
            scope: z.ZodDefault<z.ZodEnum<typeof import("../../type-definitions").TaxScope>>;
            rateType: z.ZodEnum<typeof import("../../type-definitions").TaxRateType>;
            rateValue: z.ZodNumber;
            taxableAmount: z.ZodNumber;
            taxAmount: z.ZodNumber;
            isInclusive: z.ZodDefault<z.ZodBoolean>;
        }, z.core.$strip>>>;
        totalTaxAmount: z.ZodDefault<z.ZodNumber>;
        tax: z.ZodDefault<z.ZodNumber>;
        tip: z.ZodDefault<z.ZodNumber>;
        shippingAmount: z.ZodDefault<z.ZodNumber>;
        discount: z.ZodDefault<z.ZodNumber>;
        subtotalAfterTax: z.ZodOptional<z.ZodNumber>;
        total: z.ZodNumber;
        currency: z.ZodDefault<z.ZodString>;
    }, z.core.$strip>>;
    paymentStatus: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof PaymentStatus>>>;
    paymentMethod: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodString>>>;
    paymentReference: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodString>>>;
    orderDate: z.ZodOptional<z.ZodNumber>;
    requestedTime: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodNumber>>>;
    estimatedReadyTime: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodNumber>>>;
    allergies: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodArray<z.ZodString>>>>;
    tableNumber: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodString>>>;
    externalRef: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalId: z.ZodString;
        url: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
        syncedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>>;
    cancelReason: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodString>>>;
    deliveryAddress: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodObject<{
        street: z.ZodString;
        street2: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        city: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        state: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        postalCode: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        country: z.ZodDefault<z.ZodNullable<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>>>;
        deliveryInstructions: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        coordinates: z.ZodDefault<z.ZodNullable<z.ZodObject<{
            latitude: z.ZodNumber;
            longitude: z.ZodNumber;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>>;
    shippingAddressId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    id: z.ZodString;
    items: z.ZodOptional<z.ZodArray<z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
        menuItemId: z.ZodString;
        variantId: z.ZodString;
        menuSetId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        itemName: z.ZodString;
        quantity: z.ZodNumber;
        unitPrice: z.ZodNumber;
        totalPrice: z.ZodNumber;
        specialInstructions: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        customizations: z.ZodDefault<z.ZodNullable<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            value: z.ZodString;
            additionalCost: z.ZodDefault<z.ZodNumber>;
        }, z.core.$strip>>>>;
        modifiers: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            modifierGroupId: z.ZodOptional<z.ZodString>;
            modifierOptionId: z.ZodOptional<z.ZodString>;
            externalModifierGroupId: z.ZodOptional<z.ZodString>;
            externalModifierOptionId: z.ZodOptional<z.ZodString>;
            groupName: z.ZodString;
            optionName: z.ZodString;
            quantity: z.ZodDefault<z.ZodNumber>;
            priceDelta: z.ZodDefault<z.ZodNumber>;
        }, z.core.$strip>>>>;
        status: z.ZodDefault<z.ZodEnum<typeof OrderStatus>>;
        preparationTime: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
        notes: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        id: z.ZodOptional<z.ZodString>;
    }>, z.core.$strip>>>;
}>, z.core.$strip>;
/**
 * Quick status update schema for menu orders.
 * Streamlined update for status transitions.
 *
 * @typedef {Object} UpdateMenuOrderStatus
 * @property {string} id - Menu order ID to update
 * @property {OrderStatus} status - New order status
 * @property {number} [estimatedReadyTime] - Updated estimated completion time
 * @property {number} [actualReadyTime] - Actual completion time
 */
export declare const UpdateMenuOrderStatusSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    id: z.ZodString;
    status: z.ZodEnum<typeof OrderStatus>;
    estimatedReadyTime: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    actualReadyTime: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
}>, z.core.$strip>;
export type MenuDeliveryAddress = z.infer<typeof MenuDeliveryAddressSchema>;
export type KitchenTiming = z.infer<typeof KitchenTimingSchema>;
export type MenuOrderItemBase = z.infer<typeof MenuOrderItemBaseSchema>;
export type MenuOrderItem = z.infer<typeof MenuOrderItemSchema>;
export type UpdateMenuOrderLine = z.input<typeof UpdateMenuOrderLineSchema>;
export type MenuOrder = z.infer<typeof MenuOrderSchema>;
export type CreateMenuOrder = z.input<typeof CreateMenuOrderSchema>;
export type UpdateMenuOrder = z.input<typeof UpdateMenuOrderSchema>;
export type UpdateMenuOrderStatus = z.input<typeof UpdateMenuOrderStatusSchema>;
export type CreateMenuOrderItem = z.input<typeof MenuOrderItemBaseSchema>;
