# Product Management System Overview

This document provides a high-level overview of the Product Management system. For detailed schema documentation, see the domain-specific files in the [product-order-management](./product-order-management/) directory.

## Table of Contents

1. [Overview](#overview)
2. [Architecture](#architecture)
3. [Domain Aggregates](#domain-aggregates)
4. [Schema Relationships](#schema-relationships)
5. [External Integrations](#external-integrations)
6. [Best Practices](#best-practices)
7. [Quick Reference](#quick-reference)

---

## Overview

The Product Management system provides a flexible, scalable solution for managing retail products and inventory. It supports:

- **Multi-location products** with location-specific configurations
- **External platform integrations** (Shopify, Square, Etsy, etc.) via business integration channel mappings
- **Variant-based inventory** with axis-driven configurations (Size, Color, Material); SKU, barcode, stock, weight, and dimensions live on variants
- **Attribute bindings and values** linking categories and products to attribute definitions
- **Product sets/bundles** with flexible pricing modes
- **Pricing rules** for promotions and conditional discounts
- **Order management** with variant-level line items, price lists, and shipping tracking
- **Working-draft state** exposed on catalog items through the read-only `draft` field
- **Free-form metadata** on categories, products, variants, sets, pricing rules, and orders
- **Ordering analytics** with order counts and activity tracking
- **Hierarchical categories** with parent-child relationships and inherited settings

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                      PRODUCT MANAGEMENT SYSTEM                        │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌──────────────┐    ┌──────────────────┐    ┌──────────────────┐  │
│  │   Product    │───▶│    Business      │───▶│    Product       │  │
│  │   Category   │    │     Product      │    │     Variant      │  │
│  └──────────────┘    └──────────────────┘    └──────────────────┘  │
│         │                    │                        │             │
│         ▼                    ▼                        ▼             │
│  ┌──────────────┐    ┌──────────────────┐    ┌──────────────────┐  │
│  │  Attribute   │    │    Attribute     │    │   Variant Axes   │  │
│  │   Bindings   │    │     Values       │    │  (Size, Color)   │  │
│  └──────────────┘    └──────────────────┘    └──────────────────┘  │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │      Channel Mappings (category, product, variant, axis)      │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                      │
│  ┌──────────────┐    ┌──────────────────┐    ┌──────────────────┐  │
│  │ Product Sets │    │  Pricing Rules   │    │  Product Orders  │  │
│  │  (Bundles)   │    │  (Promotions)    │    │   (Fulfillment)  │  │
│  └──────────────┘    └──────────────────┘    └──────────────────┘  │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Domain Aggregates

The Product Management system is organized into distinct domain aggregates, each with dedicated documentation:

### [Product Items](./product-order-management/product-items.md)

Core product structure: categories, products, attribute bindings and values, and channel mappings.

| Schema | Description |
|--------|-------------|
| CategoryAttributeBinding | Links categories to attribute definitions with required/display order settings |
| ProductAttributeValue | Product-level attribute values |
| ProductCategory | Hierarchical groupings with attribute bindings, default axes, and business rules |
| ProductCategoryChannelMapping | Per-integration external category ID |
| BusinessProduct | Products with pricing, classification, inventory settings, shipping, and tax details |
| ProductAxisBindingInput | Variant axis bound to a product at creation, with its display order |
| ProductChannelMapping | Per-integration external product ID (and optional external category ID) |

**Key Features:**

- Hierarchical category organization with parent-child relationships
- Category-to-attribute bindings with required/display order settings
- Product create requires `categoryId` and at least one variant, optionally binds variant axes through `axisBindings`, and returns a ProductDisplay
- `requiresAmount` products whose amount is entered at the time of sale (price stays 0; the merchant confirms the amount on each order)
- Product-level inventory settings (`trackInventory`, `reorderPoint`, `leadTime`, `supplierId`); stock quantities live on variants
- Channel mappings for categories and products
- Shipping class and HS code on products; weight and dimensions on variants
- Ordering analytics (orderCount, recentOrderCount, lastOrderedAt)
- Tax rules and margin targets
- `metadata` and read-only `draft` state

---

### [Product Variants & Axes](./product-order-management/product-variants.md)

Axis-driven variant system for complex product configurations.

| Schema | Description |
|--------|-------------|
| VariantAxis | Shared axis definitions (Size, Color, Material) |
| VariantAxisValue | Individual values within an axis (Small, Medium, Large) |
| VariantAxisChannelMapping | Per-integration external axis ID |
| ProductVariant | SKU-level variants with axis value selections, identifiers, inventory, and physical attributes |
| ProductVariantDimensions | Variant length, width, height, and unit |
| ProductVariantChannelMapping | Per-integration external variant, product, and inventory item IDs |

**Key Features:**
- Multiple axis types (swatch, text, image, numeric)
- Per-axis value definitions with display order
- Variants select axis values through an `axisValues` map (axis ID → value ID)
- Variant-level SKU, barcode, stock, weight, and dimensions; variant price falls back to the product's base price
- Ordering analytics per variant
- Channel mappings and read-only `draft` state on axes and variants

---

### [Product Catalog](./product-order-management/product-catalog.md)

Read-optimized display schemas for rendering products with their variants.

| Schema | Description |
|--------|-------------|
| ProductVariantDisplay | ProductVariant with resolved stock status |
| ProductDisplay | BusinessProduct with variants, price range, and variant-selection flag |

**Key Features:**
- Denormalized structure for fast rendering
- Pre-computed price ranges
- Stock status resolution (in_stock, low_stock, out_of_stock, discontinued)
- Returned by product creation

---

### [Product Sets](./product-order-management/product-sets.md)

Bundled products (kits, packages, deals).

| Schema | Description |
|--------|-------------|
| ProductSet | Bundle configuration with pricing and targeting modes |
| ProductSetItem | Products included in a set |
| ProductSetSelector | Dynamic product matching criteria |
| ProductSetChannelMapping | Per-integration external product set ID |

**Key Features:**
- Fixed or sum-of-items pricing
- Explicit or selector-based targeting
- Variant-level specificity
- Optional and required items
- `metadata` and read-only `draft` state

---

### [Product Orders](./product-order-management/product-orders.md)

Order management for retail/product sales.

| Schema | Description |
|--------|-------------|
| ProductOrder | Complete order with items, pricing, payment, and fulfillment |
| ProductOrderItem | Order line item with `id` and `productOrderId` |
| ProductOrderItemBase | Line item fields without IDs, including the read-only `requiresAmount` snapshot |
| CreateProductOrderItem | Line item schema clients send on create and for new items on update |
| ProductOrderCommercialTerms | Read-only commercial terms resolved by the server when the order is placed |

**Key Features:**
- Every line item references a product variant (`variantId` is required)
- Optional `paymentLinkRequested` on create to send the customer a payment link
- Read-only `creationOrigin`, `commercialTerms`, `amountPaid`, `shippingQuoteId`, and per-item `requiresAmount`
- Location, channel, terminal, and operator attribution
- Price list (`priceListId`) and per-item price entry tracking
- Read-only resolved `customer` details, plus saved `shippingAddressId` references
- Payment status tracking, including `not_required`
- Shipping and delivery tracking
- External reference to the originating business integration
- `metadata` on orders and items

---

### [Product Pricing Rules](./product-order-management/product-pricing-rules.md)

Conditional pricing and promotions.

| Schema | Description |
|--------|-------------|
| ProductPricingRule | Pricing rule with condition and discount reference |
| ProductPricingRuleCondition | Matching criteria for rule application |

**Key Features:**
- Time-based promotions (effective dates, days of week, time of day)
- Channel-specific pricing
- Customer segment targeting
- Product set integration
- `metadata` and read-only `draft` state

---

## Schema Relationships

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           SCHEMA RELATIONSHIPS                               │
└─────────────────────────────────────────────────────────────────────────────┘

 ┌────────────────────┐                     ┌──────────────────┐
 │CategoryAttribute   │                     │   VariantAxis    │
 │    Binding         │                     │  (values[])      │
 └────────┬───────────┘                     └────────┬─────────┘
          │ attributeBindings[]                      │
          ▼                                          │ defaultAxisIds[]
        ┌─────────────────┐                          │
        │ ProductCategory │ ◀────────────────────────┤
        │  - parentId     │                          │
        │  - channelMappings                         │
        └────────┬────────┘                          │
                 │ 1:N (categoryId)                  │
                 ▼                                   │
        ┌─────────────────┐                          │
        │BusinessProduct  │                          │
        │  - attributes   │                          │
        │  - channelMappings                         │
        └────────┬────────┘                          │
                 │ 1:N (productId), at least one     │
                 ▼                                   │
        ┌─────────────────┐   axisValues             │
        │ ProductVariant  │ ◀────────────────────────┘
        │  - sku, stock   │   (axisId → valueId)
        │  - channelMappings
        └────────┬────────┘
                 │
     ┌───────────┼──────────────────────┐
     │           │                      │
     ▼           ▼                      ▼
┌──────────┐ ┌─────────────────┐ ┌─────────────────┐
│ProductSet│ │ ProductDisplay  │ │  ProductOrder   │
│ (items[])│ │ (variants[])    │ │ (items[] with   │
└────┬─────┘ └─────────────────┘ │  variantId)     │
     │                           └─────────────────┘
     │ condition.productSetId
     ▼
┌──────────────────┐
│ProductPricingRule│
└──────────────────┘
```

---

## External Integrations

The system integrates with external platforms through channel mappings. Every mapping identifies the integration with:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| businessIntegrationConfigurationId | string | Yes | Business integration configuration ID |
| businessIntegrationProvider | enum | Yes | `BusinessIntegrationProvider` value (e.g., `SHOPIFY`, `SQUARE`, `ETSY`) |

plus the entity's external ID fields.

### Supported Patterns

| Entity | Channel Mapping Field | External ID Fields |
|--------|----------------------|--------------------|
| ProductCategory | channelMappings | externalCategoryId |
| BusinessProduct | channelMappings | externalProductId, externalCategoryId (optional, nullable) |
| VariantAxis | channelMappings | externalAxisId |
| ProductVariant | channelMappings | externalVariantId, externalProductId (optional, nullable), externalInventoryItemId (optional, nullable) |
| ProductSet | channelMappings | externalProductSetId |
| ProductPricingRule | channelMappings | externalPricingRuleId |

### Channel Mapping Flow

```
┌─────────────────┐     ┌──────────────────┐     ┌──────────────────┐
│ Internal Product│────▶│ Channel Mappings │────▶│ External Platform│
│     System      │     │   (per entity)   │     │ (Shopify, Square)│
└─────────────────┘     └──────────────────┘     └──────────────────┘
```

### External Reference (Orders)

For orders imported or synced from a business integration:

```json
{
  "externalRef": {
    "businessIntegrationConfigurationId": "bic_shopify_main",
    "businessIntegrationProvider": "SHOPIFY",
    "externalId": "shopify_order_12345",
    "url": "https://shop.myshopify.com/admin/orders/12345",
    "syncedAt": 1699900000
  }
}
```

`url` and `syncedAt` are optional and nullable.

---

## Best Practices

### Product Structure

1. **Create products with their variants** - Every product requires at least one variant, even single-option products, for a consistent ordering flow and SKU tracking.

2. **Define axes once and reuse them** - Share axis definitions across products for consistent variant configurations.

3. **Set explicit display orders** - Use `displayOrder` or create-time `placement` for consistent product presentation across platforms.

4. **Use descriptive axis value labels** - Include relevant details (e.g., "Small (S)" instead of just "Small").

### Variants

5. **Keep SKU-level data on variants** - Set SKU, barcode, stock, weight, and dimensions per variant; leave variant `price` unset to use the product's base price.

6. **Set one variant as default** - Ensures predictable UI behavior when displaying products.

7. **Track inventory at variant level** - Each SKU should have its own stock quantity for accurate fulfillment.

### Orders

8. **Capture item names at order time** - Preserves accuracy even if products are renamed later.

9. **Reference the exact variant** - Every order item carries `variantId` so inventory and pricing resolve to the right SKU.

10. **Track external references** - Essential for multi-platform order reconciliation.

### Pricing Rules

11. **Use effective dates for scheduled promotions** - Enables set-and-forget campaign management.

12. **Scope rules deliberately** - Combine product set, schedule, channel, and customer segment conditions so rules apply only where intended.

13. **Test rule combinations** - Ensure rules don't conflict or stack unexpectedly.

---

## Quick Reference

### Enums

| Enum | Values |
|------|--------|
| BarcodeFormat | UPC_A, UPC_E, EAN_13, EAN_8, CODE_128, CODE_39, ITF_14, QR |
| BusinessIntegrationProvider | SQUARE, TOAST, CLOVER, HUBSPOT, HIGHLEVEL, SALESFORCE, SHOPIFY, ETSY, ZOHO, ZOHO_BOOKINGS, ZOHO_COMMERCE, LIGHTSPEED, MEWS, CLOUDBEDS, STRIPE, STRIPE_CONNECT, OPENTABLE, UBER_EATS, WOLT, BOLT_FOOD, DOORDASH, ZEN_PLANNER, QUICKBOOKS_ONLINE, XERO, EASYPOST, SHIPPO, UBER_DIRECT, TERMINAL_AFRICA, CHOWDECK, DOORDASH_DRIVE, OTHER |
| CatalogItemDraftState | CREATED, UPDATED, DELETED |
| CategoryLocationScope | inherited, local |
| OrderStatus | pending, confirmed, preparing, ready, shipped, out_for_delivery, completed, cancelled, returned |
| PaymentStatus | not_required, pending, paid, partial, failed, refunded |
| CatalogTransactionCreationOrigin | WIIL, EXTERNAL, UNKNOWN |
| PaymentTerms | immediate, net_7, net_15, net_30, net_45, net_60, net_90, custom |
| ProductSetPricingMode | FIXED, SUM_OF_ITEMS |
| ProductSetTargetingMode | EXPLICIT, SELECTOR |
| PricingChannel | ALL, DIRECT, ONLINE, PHONE, WALK_IN |
| VariantAxisType | swatch, text, image, numeric |
| StockStatus | in_stock, low_stock, out_of_stock, discontinued |
| InventoryUnit | each, pack, box, case, dozen, pair, gram, lbs, kg, ml, l, m, cm, rl, set, other |

### Filter Interfaces

core-js exports filter interfaces only; it does not define pagination or sorting types for these domains.

| Interface | Documented In |
|-----------|---------------|
| ProductCategoryFilters | [Product Items](./product-order-management/product-items.md#query-filters) |
| VariantAxisFilters | [Product Variants & Axes](./product-order-management/product-variants.md#query-filters) |
| ProductSetFilters | [Product Sets](./product-order-management/product-sets.md) |
| ProductPricingRuleFilters | [Product Pricing Rules](./product-order-management/product-pricing-rules.md) |
| ProductOrderFilters | [Product Orders](./product-order-management/product-orders.md) |
