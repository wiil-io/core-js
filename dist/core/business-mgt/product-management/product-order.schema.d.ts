import z from "zod";
import { OrderStatus, PaymentStatus } from "../../type-definitions";
import { PaymentTerms } from "../customer-management/customer-group.schema";
/**
 * @fileoverview Product order schema definitions for retail/product sales.
 * @module business-mgt/product-order
 */
/**
 * Base product order item schema (without id and productOrderId).
 * Includes the server-owned `requiresAmount` snapshot; clients supply items
 * through {@link CreateProductOrderItemSchema}, which omits it.
 *
 * @typedef {Object} ProductOrderItemBase
 * @property {string} productId - Product ID being ordered
 * @property {string} variantId - Product variant ID being ordered
 * @property {string} [productSetId] - Product set the item came from, if any
 * @property {string} itemName - Name of the product
 * @property {string} [sku] - Product SKU
 * @property {number} quantity - Quantity ordered
 * @property {number} unitPrice - Price per unit
 * @property {number} totalPrice - Total price for this item
 * @property {boolean} requiresAmount - Snapshot of the product's requiresAmount (read-only)
 * @property {string} [priceEntryId] - Price entry that determined the unit price
 * @property {string} [warrantyInfo] - Warranty information
 * @property {string} status - Item status
 * @property {string} [notes] - Additional notes
 * @property {Object} [metadata] - Additional metadata
 */
export declare const ProductOrderItemBaseSchema: z.ZodObject<{
    productId: z.ZodString;
    variantId: z.ZodString;
    productSetId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    itemName: z.ZodString;
    sku: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    quantity: z.ZodNumber;
    unitPrice: z.ZodNumber;
    totalPrice: z.ZodNumber;
    requiresAmount: z.ZodDefault<z.ZodBoolean>;
    priceEntryId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    warrantyInfo: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    status: z.ZodDefault<z.ZodEnum<typeof OrderStatus>>;
    notes: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
}, z.core.$strip>;
/**
 * Product order item schema with IDs (for existing items).
 */
export declare const ProductOrderItemSchema: z.ZodObject<{
    productId: z.ZodString;
    variantId: z.ZodString;
    productSetId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    itemName: z.ZodString;
    sku: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    quantity: z.ZodNumber;
    unitPrice: z.ZodNumber;
    totalPrice: z.ZodNumber;
    requiresAmount: z.ZodDefault<z.ZodBoolean>;
    priceEntryId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    warrantyInfo: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    status: z.ZodDefault<z.ZodEnum<typeof OrderStatus>>;
    notes: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    id: z.ZodString;
    productOrderId: z.ZodString;
}, z.core.$strip>;
/**
 * Product order item schema as a client supplies it on create.
 * Omits the server-owned `requiresAmount` snapshot.
 */
export declare const CreateProductOrderItemSchema: z.ZodObject<{
    status: z.ZodDefault<z.ZodEnum<typeof OrderStatus>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    quantity: z.ZodNumber;
    productId: z.ZodString;
    variantId: z.ZodString;
    notes: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    itemName: z.ZodString;
    unitPrice: z.ZodNumber;
    totalPrice: z.ZodNumber;
    sku: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    productSetId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    priceEntryId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    warrantyInfo: z.ZodDefault<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
/**
 * Commercial terms resolved by the server when the order is placed; never supplied by clients.
 *
 * @typedef {Object} ProductOrderCommercialTerms
 * @property {string|null} customerGroupId - Customer group whose terms applied
 * @property {PaymentTerms} paymentTerms - Payment terms agreed for the order
 * @property {number} paymentDueAt - When payment is due, Unix milliseconds
 * @property {string} currency - ISO 4217 currency code
 * @property {number|null} creditLimit - Credit limit in effect when placed
 * @property {number} shippingAmountBeforeWaiver - Shipping fee before the customer group shipping benefit
 */
export declare const ProductOrderCommercialTermsSchema: z.ZodObject<{
    customerGroupId: z.ZodNullable<z.ZodString>;
    paymentTerms: z.ZodEnum<typeof PaymentTerms>;
    paymentDueAt: z.ZodNumber;
    currency: z.ZodString;
    creditLimit: z.ZodNullable<z.ZodNumber>;
    shippingAmountBeforeWaiver: z.ZodDefault<z.ZodNumber>;
}, z.core.$strip>;
/**
 * Product order schema - for retail/product sales.
 *
 * @typedef {Object} ProductOrder
 * @property {CatalogTransactionCreationOrigin} [creationOrigin] - Where the order was created (read-only)
 * @property {boolean} paymentLinkRequested - Send the customer a payment link when the order is created
 * @property {string} [locationId] - Business location ID
 * @property {string} [channelId] - Sales channel ID
 * @property {string} [terminalId] - Terminal/register ID
 * @property {string} [operatorId] - Operator/staff user ID
 * @property {string} [orderNumber] - Human-readable order number
 * @property {string} status - Order status
 * @property {Array} items - Items in the order
 * @property {string} [priceListId] - Price list used for this order
 * @property {string} customerId - Customer ID
 * @property {Object} [customer] - Customer details
 * @property {Object} pricing - Pricing details
 * @property {Object} [commercialTerms] - Server-resolved commercial terms (read-only)
 * @property {string} paymentStatus - Payment status
 * @property {string} [paymentMethod] - Payment method
 * @property {string} [paymentReference] - Payment reference
 * @property {number} [amountPaid] - Amount applied by payment processing (read-only)
 * @property {Object} [billingAddress] - Billing address
 * @property {number} orderDate - Order date
 * @property {number} [requestedDeliveryDate] - Requested delivery date
 * @property {number} [shippedDate] - Shipped date
 * @property {Object} [shippingAddress] - Shipping address
 * @property {string} [shippingAddressId] - Saved shipping address reference
 * @property {number} [deliveredDate] - Delivered date
 * @property {string} [shippingMethod] - Shipping method
 * @property {string} [trackingNumber] - Tracking number
 * @property {string} [shippingCarrier] - Shipping carrier
 * @property {string} [shippingQuoteId] - Shipping quote selected at checkout (read-only)
 * @property {Object} [externalRef] - External system reference
 * @property {string} [cancelReason] - Cancellation reason
 * @property {string} [notes] - Additional notes
 * @property {string} [serviceConversationConfigId] - Service conversation config ID
 * @property {Object} [metadata] - Additional metadata
 */
export declare const ProductOrderSchema: z.ZodObject<{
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
    status: z.ZodDefault<z.ZodEnum<typeof OrderStatus>>;
    items: z.ZodArray<z.ZodObject<{
        productId: z.ZodString;
        variantId: z.ZodString;
        productSetId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        itemName: z.ZodString;
        sku: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        quantity: z.ZodNumber;
        unitPrice: z.ZodNumber;
        totalPrice: z.ZodNumber;
        requiresAmount: z.ZodDefault<z.ZodBoolean>;
        priceEntryId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        warrantyInfo: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        status: z.ZodDefault<z.ZodEnum<typeof OrderStatus>>;
        notes: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
        id: z.ZodString;
        productOrderId: z.ZodString;
    }, z.core.$strip>>;
    priceListId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    customerId: z.ZodString;
    customer: z.ZodOptional<z.ZodNullable<z.ZodObject<{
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
    commercialTerms: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        customerGroupId: z.ZodNullable<z.ZodString>;
        paymentTerms: z.ZodEnum<typeof PaymentTerms>;
        paymentDueAt: z.ZodNumber;
        currency: z.ZodString;
        creditLimit: z.ZodNullable<z.ZodNumber>;
        shippingAmountBeforeWaiver: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>>;
    paymentStatus: z.ZodDefault<z.ZodEnum<typeof PaymentStatus>>;
    paymentMethod: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    paymentReference: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    amountPaid: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    billingAddress: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodObject<{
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
    }, z.core.$strip>>>>;
    orderDate: z.ZodNumber;
    requestedDeliveryDate: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    shippedDate: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    shippingAddress: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodObject<{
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
    }, z.core.$strip>>>>;
    shippingAddressId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    deliveredDate: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    shippingMethod: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    trackingNumber: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    shippingCarrier: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    shippingQuoteId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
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
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
}, z.core.$strip>;
/**
 * Schema for creating a new product order.
 * Omits server-generated, server-owned and lifecycle fields and uses client
 * items without IDs. Shipped/delivered dates are set through the status update;
 * cancellation goes through the cancel operation. `paymentLinkRequested` is
 * accepted only here.
 */
export declare const CreateProductOrderSchema: z.ZodObject<{
    status: z.ZodDefault<z.ZodEnum<typeof OrderStatus>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    customerId: z.ZodString;
    notes: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    channelId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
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
    externalRef: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalId: z.ZodString;
        url: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
        syncedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>;
    shippingAddressId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    priceListId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    billingAddress: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodObject<{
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
    }, z.core.$strip>>>>;
    requestedDeliveryDate: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    shippingAddress: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodObject<{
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
    }, z.core.$strip>>>>;
    shippingMethod: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    trackingNumber: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    shippingCarrier: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    items: z.ZodArray<z.ZodObject<{
        status: z.ZodDefault<z.ZodEnum<typeof OrderStatus>>;
        metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
        quantity: z.ZodNumber;
        productId: z.ZodString;
        variantId: z.ZodString;
        notes: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        itemName: z.ZodString;
        unitPrice: z.ZodNumber;
        totalPrice: z.ZodNumber;
        sku: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        productSetId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        priceEntryId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        warrantyInfo: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
/**
 * Schema for updating an existing product order.
 * All fields are optional except id. `paymentLinkRequested` is not accepted.
 * `items`, when sent, replaces the order's items: each entry is either an
 * existing item (with `id` and `productOrderId`) or a new item; server-owned
 * item fields are not accepted.
 */
export declare const UpdateProductOrderSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    status: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof OrderStatus>>>;
    metadata: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>>;
    locationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    customerId: z.ZodOptional<z.ZodString>;
    notes: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodString>>>;
    channelId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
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
    externalRef: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalId: z.ZodString;
        url: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
        syncedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>>;
    shippingAddressId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    priceListId: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodString>>>;
    billingAddress: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodObject<{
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
    }, z.core.$strip>>>>>;
    requestedDeliveryDate: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodNumber>>>;
    shippingAddress: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodObject<{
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
    }, z.core.$strip>>>>>;
    shippingMethod: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodString>>>;
    trackingNumber: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodString>>>;
    shippingCarrier: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodString>>>;
    id: z.ZodString;
    items: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
        id: z.ZodString;
        status: z.ZodDefault<z.ZodEnum<typeof OrderStatus>>;
        metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
        quantity: z.ZodNumber;
        productId: z.ZodString;
        variantId: z.ZodString;
        notes: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        itemName: z.ZodString;
        unitPrice: z.ZodNumber;
        totalPrice: z.ZodNumber;
        sku: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        productSetId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        priceEntryId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        warrantyInfo: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        productOrderId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodDefault<z.ZodEnum<typeof OrderStatus>>;
        metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
        quantity: z.ZodNumber;
        productId: z.ZodString;
        variantId: z.ZodString;
        notes: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        itemName: z.ZodString;
        unitPrice: z.ZodNumber;
        totalPrice: z.ZodNumber;
        sku: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        productSetId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        priceEntryId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        warrantyInfo: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>]>>>;
    cancelReason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}>, z.core.$strip>;
/**
 * Quick status update schema for product orders.
 */
export declare const UpdateProductOrderStatusSchema: z.ZodObject<{
    id: z.ZodString;
    status: z.ZodEnum<typeof OrderStatus>;
    shippedDate: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    deliveredDate: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    trackingNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export type ProductOrderItemBase = z.infer<typeof ProductOrderItemBaseSchema>;
export type ProductOrderItem = z.infer<typeof ProductOrderItemSchema>;
export type ProductOrder = z.infer<typeof ProductOrderSchema>;
export type CreateProductOrder = z.input<typeof CreateProductOrderSchema>;
export type UpdateProductOrder = z.input<typeof UpdateProductOrderSchema>;
export type UpdateProductOrderStatus = z.input<typeof UpdateProductOrderStatusSchema>;
export type CreateProductOrderItem = z.input<typeof CreateProductOrderItemSchema>;
export type ProductOrderCommercialTerms = z.infer<typeof ProductOrderCommercialTermsSchema>;
/**
 * Product order filter options.
 * @interface ProductOrderFilters
 */
export interface ProductOrderFilters {
    /** Text search across order fields */
    search?: string;
    /** Filter by location ID */
    locationId?: string;
    /** Filter by channel ID */
    channelId?: string;
    /** Filter by terminal ID */
    terminalId?: string;
    /** Filter by operator ID */
    operatorId?: string;
    /** Filter by order statuses */
    status?: OrderStatus[];
    /** Filter by payment statuses */
    paymentStatus?: PaymentStatus[];
    /** Filter by customer ID */
    customerId?: string;
    /** Filter by shipping method */
    shippingMethod?: string;
    /** Filter by external source platform */
    externalSource?: string;
    /** Filter by date range */
    dateRange?: {
        start?: number;
        end?: number;
    };
}
