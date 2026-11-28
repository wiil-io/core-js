import z from "zod";
import { BaseModelSchema, IsoCountryCodeSchema } from "../../base.schema";
import { GeoCoordinatesSchema } from "../business-location.schema";
import { OrderCustomerSchema, OrderPricingSchema } from "../order.schema";
import {
    CatalogTransactionCreationOriginSchema,
    ExternalRefSchema,
    MenuOrderType,
    OrderStatus,
    PaymentStatus,
} from "../../type-definitions";
import { AppliedModifierSchema } from "./modifier.schema";
import { withoutUpdateDefaults } from "../../utils/update-schema.utils";

/**
 * @fileoverview Menu order schema definitions for restaurant/food service.
 * @module business-mgt/menu-order
 *
 * Includes menu orders, order items, customizations, and status tracking
 * for dine-in, takeout, and delivery order management.
 */

// ============================================================================
// DELIVERY AND KITCHEN TIMING SCHEMAS
// ============================================================================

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
export const MenuDeliveryAddressSchema = z.object({
    street: z.string().describe("Street address with number/unit. Primary location for courier navigation."),
    street2: z.string().nullable().default(null).describe("Apartment, suite or unit."),
    city: z.string().nullable().default(null).describe("City name, used for regional routing and delivery fee calculation."),
    state: z.string().nullable().default(null).describe("State, province or region."),
    postalCode: z.string().nullable().default(null).describe("Postal/ZIP code, used for address validation and delivery zone determination."),
    country: IsoCountryCodeSchema.nullable().default(null).describe("ISO 3166-1 alpha-2 country code; normalized to upper case."),
    deliveryInstructions: z.string().nullable().default(null).describe("Instructions for the courier (e.g., 'ring doorbell', 'leave at door')."),
    coordinates: GeoCoordinatesSchema.nullable().default(null).describe("Latitude and longitude of the address, when known; never guessed."),
}).describe("Delivery address of a menu order");

/**
 * Kitchen timing schema.
 * Timing computed by the server for kitchen work at the time of a read; never persisted.
 *
 * @typedef {Object} KitchenTiming
 * @property {number|null} dueAt - Kitchen deadline as a Unix timestamp in milliseconds; null when none applies
 * @property {boolean} isLate - Whether active kitchen work has passed its deadline at the time of the read
 */
export const KitchenTimingSchema = z.object({
    dueAt: z.number().int().nonnegative().nullable().describe("Unix timestamp in milliseconds for the kitchen deadline; null when no deadline applies"),
    isLate: z.boolean().describe("Whether active kitchen work has passed its deadline at the time of this read"),
}).describe("Server-calculated kitchen timing");

// ============================================================================
// MENU ORDER ITEM SCHEMAS
// ============================================================================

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
export const MenuOrderItemBaseSchema = z.object({
    menuItemId: z.string().describe("References MenuItem from menu-config.schema that is being ordered. Links order item to catalog for pricing, availability, and preparation details."),
    variantId: z.string().describe("Menu item variant ID being ordered. Links to specific size/option variant for accurate pricing."),
    menuSetId: z.string().nullable().optional().describe("Original menu set ID if this item came from a set. Enables set-based pricing and tracking."),
    itemName: z.string().describe("Display name of the menu item captured at order time. Preserved even if catalog item is later renamed, ensuring historical order accuracy."),
    quantity: z.number().int().positive().describe("Number of units ordered for this menu item. Used for pricing calculations and kitchen preparation quantities."),
    unitPrice: z.number().nonnegative().describe("Price per unit at the time of order. Captures pricing snapshot for order integrity even if catalog prices change later."),
    totalPrice: z.number().nonnegative().describe("Total price for this line item: unitPrice Ã— quantity + customization costs. Used in order subtotal calculations."),

    // Restaurant-specific
    specialInstructions: z.string().nullable().default(null).describe("Customer's special preparation requests (e.g., 'no onions', 'extra sauce', 'well done'). Communicated to kitchen staff for customized preparation."),
    customizations: z.array(z.object({
        name: z.string().describe("Customization option name (e.g., 'Extra Cheese', 'Gluten-Free Bread', 'Add Bacon')."),
        value: z.string().describe("Selected customization value or specification (e.g., 'Yes', 'Large', 'On the side')."),
        additionalCost: z.number().nonnegative().default(0).describe("Extra charge for this customization. Defaults to 0 for no-cost modifications.")
    })).nullable().default(null).describe("Item customizations with pricing. Enables upselling and personalization in AI-powered Menu Order conversations."),
    modifiers: z.array(AppliedModifierSchema).nullable().optional().describe("Resolved modifiers with names and pricing from modifier.schema. Tracks selected modifier options for this item."),

    status: z.enum(OrderStatus).default(OrderStatus.PENDING).describe("Current preparation status of this individual item. Enables per-item tracking in kitchen workflow. Defaults to PENDING."),
    preparationTime: z.number().int().positive().nullable().default(null).describe("Estimated preparation time in minutes for this specific item. Used for kitchen scheduling and customer ready-time estimates."),
    notes: z.string().nullable().default(null).describe("Internal notes about this item for kitchen or service staff. Not visible to customers.")
});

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
export const MenuOrderItemSchema = MenuOrderItemBaseSchema.safeExtend({
    id: z.string().describe("Unique identifier for this menu order item instance."),
    menuOrderId: z.string().describe("References parent MenuOrder this item belongs to. Maintains order-item relationship for order management and fulfillment tracking."),
    requiresAmount: z.boolean().default(false).describe("Snapshot of the menu item's requiresAmount: the line's amount is set by the merchant after ordering. Set by the server. Read-only."),
    roundNumber: z.number().int().positive().nullable().optional().describe("Table tab round the item was sent to the kitchen in; absent for orders not placed from a table tab. Read-only."),
});

/**
 * Menu order update line schema.
 * A line of an order update's full line list: with the `id` of one of the order's lines it
 * changes that line; without one it is a new line. Line defaults are not applied here, so an
 * omitted field is never sent as its default; the server applies defaults to new lines.
 *
 * @typedef {Object} UpdateMenuOrderLine
 * @property {string} [id] - ID of the order line this line changes; absent for a new line
 */
export const UpdateMenuOrderLineSchema = withoutUpdateDefaults(MenuOrderItemBaseSchema.safeExtend({
    id: z.string().min(1).optional().describe("ID of the order line this line changes; absent for a new line"),
}));

// ============================================================================
// MENU ORDER SCHEMA
// ============================================================================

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
export const MenuOrderSchema = BaseModelSchema.safeExtend({
    creationOrigin: CatalogTransactionCreationOriginSchema.optional().describe("Where the order was created: WIIL, EXTERNAL, or UNKNOWN. Set by the server. Read-only."),
    paymentLinkRequested: z.boolean().default(false).describe("Send the customer a payment link automatically when the order is created. Defaults to false."),
    locationId: z.string().nullable().optional().describe("Business location ID for multi-location businesses. Links order to specific restaurant/branch."),
    channelId: z.string().nullable().optional().describe("Channel ID for multi-channel orders (e.g., doordash, uber-eats, web, app). Used for attribution and analytics."),
    terminalId: z.string().nullable().default(null).describe("Terminal/register ID that created the order. For POS integration and reconciliation."),
    operatorId: z.string().nullable().default(null).describe("Operator/staff user ID that created the order. For accountability and commission tracking."),
    orderNumber: z.string().nullable().default(null).describe("Human-readable order number displayed to customers and staff (e.g., '#1234', 'A-42'). Generated by Menu Management for easy reference and communication."),

    type: z.enum(MenuOrderType).describe("Order fulfillment type: DINE_IN (eat at restaurant), TAKEOUT (customer pickup), or DELIVERY (courier delivery). Determines workflow and address requirements."),
    status: z.enum(OrderStatus).default(OrderStatus.PENDING).describe("Current order status tracking progression from placement to fulfillment. Used by kitchen display systems and customer notifications. Defaults to PENDING."),
    items: z.array(MenuOrderItemSchema).min(1, "Order must have at least one item").describe("Menu items in this order with quantities, pricing, and customizations. Minimum one item required for valid order."),
    customerId: z.string().describe("References Customer who placed this order. Links to customer profile for order history, preferences, and communication."),
    customer: OrderCustomerSchema.nullable().default(null).describe("Customer contact details captured on the order (name, phone, email, address)."),
    pricing: OrderPricingSchema.describe("Complete pricing breakdown including subtotal, tax, tip, delivery fees, and discounts. From order.schema.ts for consistent pricing across order types."),

    // Payment
    paymentStatus: z.enum(PaymentStatus).default(PaymentStatus.PENDING).describe("Payment processing status. Tracks whether order is paid, pending, failed, or refunded. Defaults to PENDING."),
    paymentMethod: z.string().nullable().default(null).describe("Payment method used (e.g., 'credit_card', 'cash', 'digital_wallet'). Captured for accounting and reconciliation."),
    paymentReference: z.string().nullable().default(null).describe("External payment system reference or transaction ID. Used for payment verification and dispute resolution."),
    amountPaid: z.number().nonnegative().nullable().optional().describe("What payment processing has applied toward the order, in the currency's major unit; null or absent when nothing is. Set by the server. Read-only."),

    // Restaurant-specific timing
    orderDate: z.number().describe("Unix timestamp when order was placed. Used for order history, analytics, and time-based reporting."),
    requestedTime: z.number().nullable().default(null).describe("Unix timestamp for customer's requested pickup or delivery time. Used for scheduling kitchen preparation and delivery coordination."),
    estimatedReadyTime: z.number().nullable().default(null).describe("Unix timestamp when kitchen estimates order will be ready. Communicated to customers via AI Powered Services and used for pickup/delivery scheduling."),
    actualReadyTime: z.number().nullable().default(null).describe("Unix timestamp when order was actually completed and ready. Used for performance tracking and customer communication accuracy."),
    kitchenTiming: KitchenTimingSchema.optional().describe("Server-calculated kitchen timing for this read; never supplied on create or update. Read-only."),

    // Restaurant-specific requests
    specialInstructions: z.string().nullable().default(null).describe("Order-level special instructions from customer (e.g., 'ring doorbell', 'leave at door', 'call upon arrival'). Applies to entire order vs item-specific instructions."),
    allergies: z.array(z.string()).nullable().default(null).describe("Customer's allergy information for this order (e.g., ['peanuts', 'shellfish']). Critical for kitchen safety protocols and cross-contamination prevention."),
    tableNumber: z.string().nullable().default(null).describe("Table number for DINE_IN orders. Links order to physical location for server delivery and bill management."),

    // Integration
    externalRef: ExternalRefSchema.nullable().optional().describe("External system reference when order is imported/synced from third-party platforms."),
    cancelReason: z.string().nullable().default(null).describe("Reason provided when order is cancelled. Used for analytics, process improvement, and customer service follow-up."),
    notes: z.string().nullable().default(null).describe("Internal operational notes about this order. Not visible to customers; used by staff for coordination and special handling."),
    serviceConversationConfigId: z.string().nullable().default(null).describe("References the AI Powered Services conversation configuration that powered this order. Set by the server."),
    deliveryAddress: MenuDeliveryAddressSchema.nullable().default(null).describe("Delivery address for DELIVERY type orders. Required when type is DELIVERY; unused for DINE_IN or TAKEOUT."),
    shippingAddressId: z.string().nullable().optional().describe("Reference to a saved shipping address for delivery orders. Links to customer's saved addresses."),
    shippingQuoteId: z.string().min(1).nullable().default(null).describe("The delivery quote the order was placed with; set by checkout only. Read-only."),
    deliveryTrackingUrl: z.string().min(1).nullable().default(null).describe("The courier's tracking link once a delivery is booked; set from the delivery only. Read-only."),
    tip: z.number().nonnegative().nullable().default(null).describe("Tip amount for the order."),
    metadata: z.record(z.string(), z.any()).nullable().optional().describe("Additional metadata for order-specific extensions and integrations"),
    completedAt: z.number().nullable().optional().describe("Timestamp (ms) when the order first became completed; set by the server. Read-only."),
    inDiningOrderId: z.string().nullable().optional().describe("Table tab whose close created this order; absent for orders not from a tab. Read-only."),
});

// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================

/**
 * Schema for creating a new menu order.
 * Omits auto-generated and server-set fields and uses base items without IDs or server-set line fields.
 */
export const CreateMenuOrderSchema = MenuOrderSchema.omit({
    creationOrigin: true,
    id: true,
    orderNumber: true,
    createdAt: true,
    updatedAt: true,
    actualReadyTime: true,
    kitchenTiming: true,
    items: true,
    cancelReason: true,
    completedAt: true,
    inDiningOrderId: true,
    serviceConversationConfigId: true,
    shippingQuoteId: true,
    deliveryTrackingUrl: true,
    amountPaid: true,
}).safeExtend({
    items: z.array(MenuOrderItemBaseSchema).min(1, "Order must have at least one item").describe("Items to order"),
    cancelReason: z.string().nullable().default(null).describe("Reason for cancellation, if applicable"),
});

/**
 * Schema for updating an existing menu order.
 * All fields are optional except id; omitted fields are left unchanged.
 * `paymentLinkRequested` applies only when an order is created and is not accepted here.
 * When `items` is given it is the order's full line list: a line with an `id` changes that line,
 * a line without one is added, and lines not listed are removed.
 */
export const UpdateMenuOrderSchema = withoutUpdateDefaults(CreateMenuOrderSchema.omit({
    paymentLinkRequested: true,
    items: true,
}).partial().safeExtend({
    id: z.string().describe("ID of the menu order to update"),
    items: z.array(UpdateMenuOrderLineSchema)
        .min(1, "Order must have at least one item")
        .superRefine((lines, ctx) => {
            const seen = new Set<string>();
            lines.forEach((line, index) => {
                if (line.id === undefined) return;
                if (seen.has(line.id)) {
                    ctx.addIssue({ code: "custom", path: [index, "id"], message: `Order line ${line.id} is listed more than once` });
                }
                seen.add(line.id);
            });
        })
        .optional()
        .describe("The order's full line list: a line with an id changes that line, a line without one is added, and lines not listed are removed"),
}));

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
export const UpdateMenuOrderStatusSchema = withoutUpdateDefaults(z.object({
    id: z.string().describe("Unique identifier of the MenuOrder to update status for."),
    status: z.enum(OrderStatus).describe("New order status to transition to (e.g., from PENDING to PREPARING to READY). Validates against OrderStatus enum for workflow consistency."),
    estimatedReadyTime: z.number().nullable().default(null).describe("Updated Unix timestamp for estimated completion. Used when kitchen adjusts timing based on current workload or delays."),
    actualReadyTime: z.number().nullable().default(null).describe("Unix timestamp when order was actually completed. Set when status transitions to READY or COMPLETED for performance tracking."),
}));

// ============================================================================
// TYPE EXPORTS
// ============================================================================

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
