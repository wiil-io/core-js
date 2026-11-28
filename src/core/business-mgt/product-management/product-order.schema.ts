import z from "zod";
import { BaseModelSchema } from "../../base.schema";
import { OrderAddress, OrderCustomerSchema, OrderPricingSchema } from "../order.schema";
import {
    CatalogTransactionCreationOriginSchema,
    ExternalRefSchema,
    OrderStatus,
    PaymentStatus,
} from "../../type-definitions";
import { PaymentTerms } from "../customer-management/customer-group.schema";
import { withoutUpdateDefaults } from "../../utils/update-schema.utils";

/**
 * @fileoverview Product order schema definitions for retail/product sales.
 * @module business-mgt/product-order
 */

// ============================================================================
// ORDER ITEM SCHEMAS
// ============================================================================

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
export const ProductOrderItemBaseSchema = z.object({
    productId: z.string().describe("References Product from product-config.schema being ordered. Links order item to catalog for inventory tracking, fulfillment details, and product information."),
    variantId: z.string().describe("Product variant ID being ordered. Every product has at least one variant; links the item to the exact SKU for inventory tracking and pricing."),
    productSetId: z.string().nullable().optional().describe("Original product set ID if this item came from a product set."),
    itemName: z.string().describe("Display name of the product captured at order time. Preserved even if catalog product is later renamed, ensuring historical order accuracy."),
    sku: z.string().nullable().default(null).describe("Stock Keeping Unit identifier captured at order time for warehouse fulfillment and inventory systems."),
    quantity: z.number().int().positive().describe("Number of units ordered for this product. Used for inventory deduction, pricing calculations, and fulfillment quantities."),
    unitPrice: z.number().nonnegative().describe("Price per unit at the time of order. Captures pricing snapshot for order integrity even if catalog prices change later."),
    totalPrice: z.number().nonnegative().describe("Total price for this line item: unitPrice Ã— quantity. Used in order subtotal calculations."),
    requiresAmount: z.boolean().default(false).describe("Snapshot of the product's requiresAmount taken when ordered: the item's amount is set by the merchant after ordering. Read-only; set by the server."),
    priceEntryId: z.string().nullable().default(null).describe("Price entry ID that determined this unit price, when a price list was applied."),

    // Retail-specific
    warrantyInfo: z.string().nullable().default(null).describe("Warranty terms and coverage details captured at purchase time. Preserved for customer reference and service claim validation."),

    status: z.enum(OrderStatus).default(OrderStatus.PENDING).describe("Current fulfillment status of this individual item. Enables per-item tracking in warehouse workflow. Defaults to PENDING."),
    notes: z.string().nullable().default(null).describe("Internal notes about this item for warehouse or fulfillment staff. Not visible to customers."),
    metadata: z.record(z.string(), z.any()).nullable().optional().describe("Additional metadata for product order item-specific extensions and integrations."),
});

/**
 * Product order item schema with IDs (for existing items).
 */
export const ProductOrderItemSchema = ProductOrderItemBaseSchema.safeExtend({
    id: z.string().describe("Unique identifier for this product order item instance."),
    productOrderId: z.string().describe("References parent ProductOrder this item belongs to. Maintains order-item relationship for order management and fulfillment tracking."),
});

/** Order item fields the server owns; clients never supply them. */
const PRODUCT_ORDER_ITEM_SERVER_FIELDS = {
    requiresAmount: true,
} as const;

/**
 * Product order item schema as a client supplies it on create.
 * Omits the server-owned `requiresAmount` snapshot.
 */
export const CreateProductOrderItemSchema = ProductOrderItemBaseSchema.omit(PRODUCT_ORDER_ITEM_SERVER_FIELDS);

// ============================================================================
// COMMERCIAL TERMS SCHEMA
// ============================================================================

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
export const ProductOrderCommercialTermsSchema = z.object({
    customerGroupId: z.string().nullable().describe("Customer group whose terms applied when the order was placed; null when none did."),
    paymentTerms: z.enum(PaymentTerms).describe("Payment terms agreed for the order (immediate, net_7, net_15, net_30, net_45, net_60, net_90, custom)."),
    paymentDueAt: z.number().int().nonnegative().describe("Payment due at, Unix milliseconds; NET terms start when the order is placed."),
    currency: z.string().length(3).describe("Three-letter ISO 4217 currency code of the terms."),
    creditLimit: z.number().nonnegative().nullable().describe("Credit limit in effect when the order was placed; null when none applies."),
    shippingAmountBeforeWaiver: z.number().nonnegative().default(0).describe("Selected quote fee before the customer group shipping benefit; provider costs remain unchanged. Defaults to 0."),
}).describe("Server-resolved commercial terms agreed when the order was placed");

// ============================================================================
// PRODUCT ORDER SCHEMA
// ============================================================================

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
export const ProductOrderSchema = BaseModelSchema.safeExtend({
    creationOrigin: CatalogTransactionCreationOriginSchema.optional().describe("Where the order was created (WIIL, EXTERNAL, UNKNOWN). Read-only; set by the server. Absent on historical orders, which is never proof of WIIL origin."),
    paymentLinkRequested: z.boolean().default(false).describe("Send the customer a payment link automatically when the order is created. Accepted only at creation. Defaults to false."),
    locationId: z.string().nullable().optional().describe("Business location ID for multi-location businesses. Links order to specific warehouse/branch."),
    channelId: z.string().nullable().optional().describe("Channel ID for multi-channel orders (e.g., shopify, amazon, direct). Used for attribution and analytics."),
    terminalId: z.string().nullable().default(null).describe("Terminal/register ID that created the order. For POS integration and reconciliation."),
    operatorId: z.string().nullable().default(null).describe("Operator/staff user ID that created the order. For accountability and commission tracking."),
    orderNumber: z.string().nullable().default(null).describe("Human-readable order number displayed to customers and staff (e.g., 'ORD-12345'). Generated by the server."),
    status: z.enum(OrderStatus).default(OrderStatus.PENDING).describe("Current order status tracking progression from placement through fulfillment and delivery. Defaults to PENDING."),
    items: z.array(ProductOrderItemSchema).min(1, "Order must have at least one item").describe("Products in this order with quantities, pricing, and variants. Minimum one item required for valid order."),

    // Pricing context
    priceListId: z.string().nullable().default(null).describe("Price list used to price this order, if any."),

    customerId: z.string().describe("References Customer who placed this order. Links to customer profile for order history, preferences, and communication."),
    customer: OrderCustomerSchema.nullable().optional().describe("Customer contact details captured on the order. Read-only; resolved by the server."),
    pricing: OrderPricingSchema.describe("Complete pricing breakdown including subtotal, tax, shipping fees, and discounts."),
    commercialTerms: ProductOrderCommercialTermsSchema.nullable().optional().describe("Commercial terms resolved by the server when the order was placed. Read-only; absent on historical or imported orders."),

    // Payment
    paymentStatus: z.enum(PaymentStatus).default(PaymentStatus.PENDING).describe("Payment processing status (not_required, pending, paid, partial, failed, refunded). Defaults to pending."),
    paymentMethod: z.string().nullable().default(null).describe("Payment method used (e.g., 'credit_card', 'paypal', 'bank_transfer'). Captured for accounting and reconciliation."),
    paymentReference: z.string().nullable().default(null).describe("External payment system reference or transaction ID. Used for payment verification and dispute resolution."),
    amountPaid: z.number().nonnegative().nullable().optional().describe("What payment processing has applied toward the order, in the currency's major unit. Read-only; null or absent when nothing is."),
    billingAddress: OrderAddress.nullable().optional().describe("Billing address for payment processing and invoicing. May differ from shipping address."),

    // Retail-specific timing
    orderDate: z.number().describe("Unix timestamp when order was placed. Used for order history, analytics, and time-based reporting."),
    requestedDeliveryDate: z.number().nullable().default(null).describe("Unix timestamp for customer's requested delivery date. Used for logistics planning and shipment scheduling."),
    shippedDate: z.number().nullable().default(null).describe("Unix timestamp when order was shipped. Set through the status update."),
    shippingAddress: OrderAddress.nullable().optional().describe("Delivery address for shipment, with optional delivery instructions for courier guidance."),
    shippingAddressId: z.string().nullable().optional().describe("Reference to a saved customer shipping address."),
    deliveredDate: z.number().nullable().default(null).describe("Unix timestamp when order was delivered to customer. Set through the status update."),

    // Shipping info
    shippingMethod: z.string().nullable().default(null).describe("Shipping service level (e.g., 'Standard', 'Express', 'Overnight'). Determines delivery timeframe and shipping cost."),
    trackingNumber: z.string().nullable().default(null).describe("Carrier tracking number for shipment monitoring. Enables customer self-service tracking and delivery status updates."),
    shippingCarrier: z.string().nullable().default(null).describe("Shipping carrier name (e.g., 'UPS', 'FedEx', 'USPS'). Links tracking number to carrier's tracking system."),
    shippingQuoteId: z.string().min(1).nullable().default(null).describe("The shipping or delivery quote the customer selected at checkout. Read-only; set by checkout only."),

    // Integration
    externalRef: ExternalRefSchema.nullable().optional().describe("External system reference when order is imported/synced from a business integration."),
    cancelReason: z.string().nullable().default(null).describe("Reason provided when order is cancelled. Used for analytics, refund processing, and customer service follow-up."),
    notes: z.string().nullable().default(null).describe("Internal operational notes about this order. Not visible to customers; used by warehouse and fulfillment staff for coordination."),
    serviceConversationConfigId: z.string().nullable().default(null).describe("References the AI Powered Services conversation configuration that powered this order. Set by the server."),
    metadata: z.record(z.string(), z.any()).nullable().optional().describe("Additional metadata for order-specific extensions and integrations."),
});

// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================

/**
 * Schema for creating a new product order.
 * Omits server-generated, server-owned and lifecycle fields and uses client
 * items without IDs. Shipped/delivered dates are set through the status update;
 * cancellation goes through the cancel operation. `paymentLinkRequested` is
 * accepted only here.
 */
export const CreateProductOrderSchema = ProductOrderSchema.omit({
    id: true,
    orderNumber: true,
    createdAt: true,
    updatedAt: true,
    creationOrigin: true,
    deliveredDate: true,
    shippedDate: true,
    customer: true,
    items: true,
    cancelReason: true,
    serviceConversationConfigId: true,
    commercialTerms: true,
    amountPaid: true,
    shippingQuoteId: true,
}).safeExtend({
    items: z.array(CreateProductOrderItemSchema).min(1, "Order must have at least one item").describe("Items to order. Minimum one item required."),
});

/**
 * Schema for updating an existing product order.
 * All fields are optional except id. `paymentLinkRequested` is not accepted.
 * `items`, when sent, replaces the order's items: each entry is either an
 * existing item (with `id` and `productOrderId`) or a new item; server-owned
 * item fields are not accepted.
 */
export const UpdateProductOrderSchema = withoutUpdateDefaults(CreateProductOrderSchema.omit({
    paymentLinkRequested: true,
}).partial().safeExtend({
    id: z.string().describe("Unique identifier of the ProductOrder to update"),
    items: z.array(z.union([
        ProductOrderItemSchema.omit(PRODUCT_ORDER_ITEM_SERVER_FIELDS),
        CreateProductOrderItemSchema,
    ])).min(1, "Order must have at least one item").optional().describe("Order items: existing items (with id and productOrderId) or new items. Minimum one item when provided."),
    cancelReason: z.string().nullable().optional().describe("Reason for cancellation, if applicable"),
}));

// ============================================================================
// STATUS UPDATE SCHEMA
// ============================================================================

/**
 * Quick status update schema for product orders.
 */
export const UpdateProductOrderStatusSchema = z.object({
    id: z.string().describe("Unique identifier of the ProductOrder to update status for."),
    status: z.enum(OrderStatus).describe("New order status to transition to (e.g., from pending to confirmed to out_for_delivery to completed)."),
    shippedDate: z.number().nullable().optional().describe("Unix timestamp when order was shipped. Set when the order ships; triggers customer notification."),
    deliveredDate: z.number().nullable().optional().describe("Unix timestamp when order was delivered. Set when status transitions to completed; used for performance tracking."),
    trackingNumber: z.string().nullable().optional().describe("Carrier tracking number added when order ships. Enables customer shipment monitoring and delivery status updates."),
});

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type ProductOrderItemBase = z.infer<typeof ProductOrderItemBaseSchema>;
export type ProductOrderItem = z.infer<typeof ProductOrderItemSchema>;
export type ProductOrder = z.infer<typeof ProductOrderSchema>;
export type CreateProductOrder = z.input<typeof CreateProductOrderSchema>;
export type UpdateProductOrder = z.input<typeof UpdateProductOrderSchema>;
export type UpdateProductOrderStatus = z.input<typeof UpdateProductOrderStatusSchema>;
export type CreateProductOrderItem = z.input<typeof CreateProductOrderItemSchema>;
export type ProductOrderCommercialTerms = z.infer<typeof ProductOrderCommercialTermsSchema>;

// ============================================================================
// QUERY OPTIONS
// ============================================================================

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
    dateRange?: { start?: number; end?: number; };
}
