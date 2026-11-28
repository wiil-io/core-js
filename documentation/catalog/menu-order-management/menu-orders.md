# Menu Orders Domain

This document covers the Menu Orders domain: restaurant and food service order management.

## Table of Contents

1. [Overview](#overview)
2. [MenuOrder](#menuorder)
3. [MenuOrderItemBase](#menuorderitembase)
4. [UpdateMenuOrderLine](#updatemenuorderline)
5. [MenuOrderItem](#menuorderitem)
6. [Status Updates](#status-updates)
7. [Relationships](#relationships)
8. [Usage Examples](#usage-examples)
9. [Best Practices](#best-practices)

---

## Overview

- **Order types** - Dine-in, takeout, delivery, room service
- **Item-level tracking** - Per-item status and preparation time
- **Modifiers** - Applied modifiers with captured names and pricing
- **Customer details** - Contact information and address captured on the order
- **Integrations** - External references for orders synced with POS and delivery platforms
- **Payment tracking** - Status, method, and reference

---

## MenuOrder

### Schema Definition

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| creationOrigin | enum | No | - | Where the order was created: `WIIL`, `EXTERNAL`, `UNKNOWN` (read-only) |
| paymentLinkRequested | boolean | No | false | Send the customer a payment link automatically when the order is created (accepted on create only) |
| locationId | string \| null | No | - | Business location ID |
| channelId | string \| null | No | - | Sales channel identifier for multi-channel orders |
| terminalId | string \| null | No | null | Terminal/register ID |
| operatorId | string \| null | No | null | Staff user who created the order |
| orderNumber | string \| null | No | null | Human-readable order number (server-generated) |
| type | enum | Yes | - | `dine_in`, `takeout`, `delivery`, `room_service` |
| status | enum | No | "pending" | Order status |
| items | MenuOrderItem[] | Yes | - | Order items (min 1) |
| customerId | string | Yes | - | Customer reference |
| customer | OrderCustomer \| null | No | null | Customer contact details captured on the order |
| pricing | OrderPricing | Yes | - | Pricing breakdown |
| paymentStatus | enum | No | "pending" | Payment status |
| paymentMethod | string \| null | No | null | Payment method used |
| paymentReference | string \| null | No | null | External payment transaction ID |
| amountPaid | number \| null | No | - | What payment processing has applied toward the order, in the currency's major unit (>= 0; read-only) |
| orderDate | number | Yes | - | Order placement timestamp |
| requestedTime | number \| null | No | null | Requested pickup/delivery time |
| estimatedReadyTime | number \| null | No | null | Estimated ready time |
| actualReadyTime | number \| null | No | null | Actual ready time (not accepted on create) |
| kitchenTiming | KitchenTiming | No | - | Server-calculated kitchen deadline and lateness for this read (read-only) |
| specialInstructions | string \| null | No | null | Order-level instructions |
| allergies | string[] \| null | No | null | Allergy information |
| tableNumber | string \| null | No | null | Table number for dine-in |
| externalRef | ExternalRef \| null | No | - | External system reference |
| cancelReason | string \| null | No | null | Reason if cancelled |
| notes | string \| null | No | null | Internal staff notes |
| serviceConversationConfigId | string \| null | No | null | AI Powered Services conversation configuration that placed the order. Read-only: set by the server |
| deliveryAddress | MenuDeliveryAddress \| null | No | null | Delivery address for delivery orders |
| shippingAddressId | string \| null | No | - | Saved shipping address reference |
| shippingQuoteId | string \| null | No | null | Delivery quote the order was placed with; set by checkout (read-only) |
| deliveryTrackingUrl | string \| null | No | null | Courier tracking link once a delivery is booked (read-only) |
| tip | number \| null | No | null | Tip amount (>= 0) |
| metadata | object \| null | No | - | Free-form key/value metadata |
| completedAt | number \| null | No | - | When the order first became completed, in ms (read-only) |
| inDiningOrderId | string \| null | No | - | Table tab whose close created this order (read-only) |
| createdAt | number | No | auto-generated | Creation timestamp |
| updatedAt | number | No | auto-generated | Last update timestamp |

### Enums

**MenuOrderType:** `dine_in`, `takeout`, `delivery`, `room_service`

**OrderStatus:**

| Value | Description |
|-------|-------------|
| pending | Order received, not started |
| confirmed | Order confirmed |
| preparing | Kitchen is preparing the order |
| ready | Ready for pickup/delivery |
| shipped | Parcel label bought and tracking assigned; with the carrier |
| out_for_delivery | With the delivery driver |
| completed | Fulfilled |
| cancelled | Cancelled |
| returned | Returned |

**PaymentStatus:**

| Value | Description |
|-------|-------------|
| not_required | No payment is required for this order |
| pending | Payment not processed |
| paid | Payment complete |
| partial | Partial payment received |
| failed | Payment failed |
| refunded | Payment refunded |

### Customer Object (OrderCustomer)

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| customerId | string | No | Customer ID if registered |
| name | string | Yes | Full name (min 1 character) |
| phone | string | No | Phone number |
| email | string (email) | No | Email address |
| address | object | No | Address: `street`, `street2` (nullable, optional), `city`, `state`, `postalCode`, `country` (ISO 3166-1 alpha-2, normalized to upper case), `deliveryInstructions` (optional) |

### Delivery Address Object (MenuDeliveryAddress)

Every field beyond `street` is optional; a courier is only quoted for an address with its street, city, state, postal code and country.

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| street | string | Yes | - | Street address with number/unit |
| street2 | string \| null | No | null | Apartment, suite or unit |
| city | string \| null | No | null | City |
| state | string \| null | No | null | State, province or region |
| postalCode | string \| null | No | null | Postal/ZIP code |
| country | string \| null | No | null | ISO 3166-1 alpha-2 country code, normalized to upper case |
| deliveryInstructions | string \| null | No | null | Instructions for the courier |
| coordinates | object \| null | No | null | `latitude` (-90 to 90) and `longitude` (-180 to 180), when known; never guessed |

### Kitchen Timing Object (KitchenTiming)

Computed by the server for each read; never supplied on create or update.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| dueAt | integer \| null | Yes | Kitchen deadline as a Unix timestamp in milliseconds; null when no deadline applies |
| isLate | boolean | Yes | Whether active kitchen work has passed its deadline at the time of the read |

### External Reference Object (ExternalRef)

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| businessIntegrationConfigurationId | string | Yes | Business integration configuration ID |
| businessIntegrationProvider | enum | Yes | Provider, e.g. `SQUARE`, `TOAST`, `UBER_EATS`, `DOORDASH`, `OTHER` |
| externalId | string | Yes | Record ID in the external system |
| url | string (URL) \| null | No | Direct link to the record |
| syncedAt | number \| null | No | Last sync timestamp |

### Pricing Object (OrderPricing)

`subtotal` and `total` are required; `appliedPricingRules`, `appliedDiscounts`, and `appliedTaxes` default to `[]`; `tax`, `tip`, `shippingAmount`, `discount`, `totalPricingAdjustmentAmount`, `totalDiscountAmount`, and `totalTaxAmount` default to `0`; `currency` defaults to `"USD"` (ISO 4217). Optional subtotals: `subtotalBeforeTax`, `subtotalAfterPricingRules`, `subtotalAfterDiscount`, `subtotalAfterTax`.

### Create Schema

Omits: `id`, `orderNumber`, `createdAt`, `updatedAt`, `creationOrigin`, `actualReadyTime`, `kitchenTiming`, `amountPaid`, `shippingQuoteId`, `deliveryTrackingUrl`, `completedAt`, `inDiningOrderId`, `serviceConversationConfigId`

Changes: `items` use [MenuOrderItemBase](#menuorderitembase) (no IDs or server-set line fields); `cancelReason` defaults to null.

### Update Schema

All create fields except `paymentLinkRequested` are optional; `id` is required. Omitted fields are left unchanged; no defaults are applied. `paymentLinkRequested` applies only when an order is created.

When `items` is given, it is the order's full line list (min 1), each an [UpdateMenuOrderLine](#updatemenuorderline):

- a line with the `id` of one of the order's lines changes that line;
- a line without an `id` is added;
- order lines not listed are removed.

### Validation Rules

| Rule | Error Message |
|------|---------------|
| items minimum 1 | "Order must have at least one item" |
| customer.name minimum 1 | "Customer name is required" |
| update line IDs are unique | "Order line {id} is listed more than once" |
| deliveryAddress.country is ISO 3166-1 alpha-2 | "Country must be an ISO 3166-1 alpha-2 code" |

### Response Example

```json
{
  "id": "order_12345",
  "creationOrigin": "WIIL",
  "paymentLinkRequested": false,
  "locationId": "loc_main",
  "channelId": null,
  "terminalId": null,
  "operatorId": "staff_7",
  "orderNumber": "A-42",
  "type": "takeout",
  "status": "completed",
  "items": [
    {
      "id": "oi_1",
      "menuOrderId": "order_12345",
      "menuItemId": "item_margherita",
      "variantId": "var_large",
      "menuSetId": null,
      "itemName": "Margherita Pizza (Large)",
      "quantity": 1,
      "unitPrice": 19.99,
      "totalPrice": 21.99,
      "specialInstructions": "Well done",
      "customizations": null,
      "modifiers": [
        { "modifierGroupId": "mg_extra_toppings", "modifierOptionId": "mo_cheese", "groupName": "Extra Toppings", "optionName": "Extra Cheese", "quantity": 1, "priceDelta": 2 }
      ],
      "status": "completed",
      "preparationTime": 15,
      "notes": null,
      "requiresAmount": false,
      "roundNumber": null
    }
  ],
  "customerId": "cust_88",
  "customer": { "customerId": "cust_88", "name": "Ada Lovelace", "phone": "+1-555-0100" },
  "pricing": {
    "subtotal": 21.99,
    "appliedPricingRules": [],
    "totalPricingAdjustmentAmount": 0,
    "appliedDiscounts": [],
    "totalDiscountAmount": 0,
    "appliedTaxes": [],
    "totalTaxAmount": 1.76,
    "tax": 1.76,
    "tip": 0,
    "shippingAmount": 0,
    "discount": 0,
    "total": 23.75,
    "currency": "USD"
  },
  "paymentStatus": "paid",
  "paymentMethod": "credit_card",
  "paymentReference": "ch_3Nf...",
  "amountPaid": 23.75,
  "orderDate": 1760000000000,
  "requestedTime": 1760001800000,
  "estimatedReadyTime": 1760001500000,
  "actualReadyTime": 1760001400000,
  "kitchenTiming": { "dueAt": 1760001500000, "isLate": false },
  "specialInstructions": null,
  "allergies": null,
  "tableNumber": null,
  "externalRef": null,
  "cancelReason": null,
  "notes": null,
  "serviceConversationConfigId": "scc_voice_main",
  "deliveryAddress": null,
  "shippingAddressId": null,
  "shippingQuoteId": null,
  "deliveryTrackingUrl": null,
  "tip": null,
  "metadata": null,
  "completedAt": 1760001900000,
  "inDiningOrderId": null,
  "createdAt": 1760000000000,
  "updatedAt": 1760001900000
}
```

---

## MenuOrderItemBase

Order item as submitted on create and update.

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| menuItemId | string | Yes | - | Menu item ordered |
| variantId | string | Yes | - | Menu item variant ordered |
| menuSetId | string \| null | No | - | Menu set the item came from |
| itemName | string | Yes | - | Item name captured at order time |
| quantity | integer | Yes | - | Quantity (> 0) |
| unitPrice | number | Yes | - | Unit price at order time (>= 0) |
| totalPrice | number | Yes | - | Line total (>= 0) |
| specialInstructions | string \| null | No | null | Preparation requests |
| customizations | array \| null | No | null | Customizations: `name` (string), `value` (string), `additionalCost` (number >= 0, default 0) |
| modifiers | AppliedModifier[] \| null | No | - | Selected [modifiers](./modifiers.md#appliedmodifier) |
| status | enum | No | "pending" | Item status (OrderStatus) |
| preparationTime | integer \| null | No | null | Prep time in minutes (> 0) |
| notes | string \| null | No | null | Internal notes |

---

## UpdateMenuOrderLine

A line of an order update's full line list. Carries the [MenuOrderItemBase](#menuorderitembase) fields (`menuItemId` and `variantId` stay required) plus:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | No | ID of the order line this line changes (min 1 character); absent for a new line |

No line defaults are applied to an update line; the server applies them to new lines.

---

## MenuOrderItem

Order item as returned. Extends MenuOrderItemBase with:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | Yes | Order item ID |
| menuOrderId | string | Yes | Parent order ID |
| requiresAmount | boolean | No (default false) | Snapshot of the menu item's [`requiresAmount`](./menu-items.md#businessmenuitem): the line's amount is set by the merchant after ordering (read-only) |
| roundNumber | integer \| null | No | Table tab round the item was sent to the kitchen in (read-only) |

---

## Status Updates

### UpdateMenuOrderStatus Schema

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | Yes | Order ID |
| status | enum | Yes | New order status |
| estimatedReadyTime | number \| null | No | Updated ready time estimate |
| actualReadyTime | number \| null | No | Actual completion time |

Omitted timestamps are left unchanged; no defaults are applied.

```json
{ "id": "order_12345", "status": "ready", "actualReadyTime": 1760001400000 }
```

### Status Workflow

```
pending → confirmed → preparing → ready → completed
                                    │
                              [delivery]
                                    ▼
                           out_for_delivery → completed

Any status → cancelled (with cancelReason)
```

---

## Relationships

```
┌─────────────────┐
│    MenuOrder    │── customerId ──▶ Customer
│                 │── locationId ──▶ Location
│                 │── externalRef ─▶ External system (business integration)
└────────┬────────┘
         │ 1:N
         ▼
┌─────────────────┐
│  MenuOrderItem  │── menuItemId ──▶ BusinessMenuItem
│                 │── variantId ───▶ MenuItemVariant
│                 │── menuSetId ───▶ MenuSet (optional)
└────────┬────────┘
         │ 1:N
         ▼
┌─────────────────┐
│ AppliedModifier │── modifierGroupId / modifierOptionId
└─────────────────┘
```

---

## Usage Examples

### Create a Dine-In Order

```json
{
  "locationId": "loc_main",
  "type": "dine_in",
  "tableNumber": "12",
  "operatorId": "staff_7",
  "customerId": "cust_walkin",
  "items": [
    {
      "menuItemId": "item_ribeye",
      "variantId": "var_12oz",
      "itemName": "Ribeye Steak (12oz)",
      "quantity": 1,
      "unitPrice": 34.99,
      "totalPrice": 34.99,
      "specialInstructions": "Medium-rare"
    }
  ],
  "pricing": { "subtotal": 34.99, "tax": 2.8, "total": 37.79 },
  "paymentStatus": "not_required",
  "orderDate": 1760000000000
}
```

### Create a Delivery Order Synced from a Platform

```json
{
  "locationId": "loc_main",
  "type": "delivery",
  "customerId": "cust_ext_1",
  "customer": {
    "name": "Grace Hopper",
    "phone": "+1-555-0199",
    "address": { "street": "456 Oak Avenue", "city": "Springfield", "state": "IL", "postalCode": "62701", "country": "US", "deliveryInstructions": "Ring twice" }
  },
  "externalRef": {
    "businessIntegrationConfigurationId": "bic_doordash_main",
    "businessIntegrationProvider": "DOORDASH",
    "externalId": "dd_order_789",
    "url": "https://merchant.doordash.com/orders/dd_order_789"
  },
  "items": [
    { "menuItemId": "item_margherita", "variantId": "var_large", "itemName": "Margherita Pizza (Large)", "quantity": 1, "unitPrice": 19.99, "totalPrice": 19.99 }
  ],
  "pricing": { "subtotal": 19.99, "tax": 1.6, "shippingAmount": 3.99, "total": 25.58 },
  "orderDate": 1760000000000,
  "deliveryAddress": {
    "street": "456 Oak Avenue",
    "street2": "Apt 3B",
    "city": "Springfield",
    "state": "IL",
    "postalCode": "62701",
    "country": "US",
    "deliveryInstructions": "Ring twice",
    "coordinates": { "latitude": 39.7817, "longitude": -89.6501 }
  },
  "metadata": { "dasherNote": "Leave at door" }
}
```

### Create a Takeout Order with a Payment Link

```json
{
  "type": "takeout",
  "customerId": "cust_88",
  "customer": { "name": "Ada Lovelace", "phone": "+1-555-0100" },
  "items": [
    { "menuItemId": "item_margherita", "variantId": "var_large", "itemName": "Margherita Pizza (Large)", "quantity": 1, "unitPrice": 19.99, "totalPrice": 19.99 }
  ],
  "pricing": { "subtotal": 19.99, "total": 19.99 },
  "orderDate": 1760000000000,
  "paymentLinkRequested": true
}
```

### Update an Order

```json
{ "id": "order_12345", "tableNumber": "14", "notes": "Moved to patio" }
```

### Replace an Order's Lines

Changes line `oi_1`, adds a new line, and removes every other line of the order.

```json
{
  "id": "order_12345",
  "items": [
    { "id": "oi_1", "menuItemId": "item_margherita", "variantId": "var_large", "itemName": "Margherita Pizza (Large)", "quantity": 2, "unitPrice": 19.99, "totalPrice": 39.98 },
    { "menuItemId": "item_garlic_bread", "variantId": "var_regular", "itemName": "Garlic Bread", "quantity": 1, "unitPrice": 5.5, "totalPrice": 5.5 }
  ]
}
```

---

## Best Practices

1. **Capture item names and prices at order time** - Preserves history if the menu changes.
2. **Record allergies clearly** - Critical for kitchen safety.
3. **Use `not_required` payment status** - For orders that need no payment (e.g., staff meals, comps).
4. **Track external references** - Required for multi-platform reconciliation.
5. **Pick the right order type** - Delivery orders need a delivery address.
