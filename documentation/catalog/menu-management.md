# Menu Management System Overview

This document is a high-level overview of the Menu Management system. Detailed schema documentation lives in the [menu-order-management](./menu-order-management/) directory.

## Table of Contents

1. [Overview](#overview)
2. [Architecture](#architecture)
3. [Domain Aggregates](#domain-aggregates)
4. [Schema Relationships](#schema-relationships)
5. [External Integrations](#external-integrations)
6. [Catalog Drafts](#catalog-drafts)
7. [Best Practices](#best-practices)
8. [Quick Reference](#quick-reference)

---

## Overview

The Menu Management system manages restaurant and food service menus and orders. It supports:

- **Categories and items** with dietary, allergen, nutrition, and daypart details
- **Variant-based pricing** - every menu item has at least one priced variant
- **Modifier groups** for customizations and add-ons, attached per item, variant, or set
- **Menu sets/bundles** with fixed or sum-of-items pricing
- **Pricing rules** that apply discounts to a menu set on a schedule, segment, or channel
- **Orders** for dine-in, takeout, and delivery
- **Business integrations** (POS and delivery platforms) via channel mappings and external references
- **Location scope** where the domain supports it: orders, modifiers, bindings, and pricing rules carry an optional `locationId`

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                        MENU MANAGEMENT SYSTEM                        │
├─────────────────────────────────────────────────────────────────────┤
│  ┌──────────────┐    ┌──────────────────┐    ┌──────────────────┐   │
│  │   Category   │───▶│  Business Menu   │───▶│  Menu Item       │   │
│  │              │    │      Item        │    │  Variant (price) │   │
│  └──────────────┘    └────────┬─────────┘    └──────────────────┘   │
│                               │                                      │
│                               ▼                                      │
│                      ┌──────────────────┐    ┌──────────────────┐   │
│                      │  Item Modifier   │───▶│  Modifier Groups │   │
│                      │    Bindings      │    │    & Options     │   │
│                      └──────────────────┘    └──────────────────┘   │
│                                                                      │
│  ┌──────────────┐    ┌──────────────────┐    ┌──────────────────┐   │
│  │  Menu Sets   │◀───│  Pricing Rules   │    │   Menu Orders    │   │
│  │  (Bundles)   │    │  (Promotions)    │    │   (Fulfillment)  │   │
│  └──────────────┘    └──────────────────┘    └──────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Domain Aggregates

### [Menu Items](./menu-order-management/menu-items.md)

| Schema | Description |
|--------|-------------|
| MenuCategory | Logical groupings for menu items |
| BusinessMenuItem | Menu items with descriptive, dietary, and availability details |
| MenuItemVariant | Size/option variations; carries the price |

### [Menu Item Catalog](./menu-order-management/menu-catalog.md)

| Schema | Description |
|--------|-------------|
| MenuItemCatalog | The representation menu item endpoints return: item + variants + price range + modifier groups |
| ModifierGroupView / ModifierOptionView | Modifier groups hydrated into the item, with binding overrides merged |

### [Modifiers](./menu-order-management/modifiers.md)

| Schema | Description |
|--------|-------------|
| ModifierGroup | Groups of related options (e.g., "Size", "Add-ons") |
| ModifierOption | Individual options with price adjustments |
| ItemModifierBinding | Attaches a group to a menu item/variant or menu set |
| ModifierOptionOverride | Per-option overrides within a binding |
| AppliedModifier | Selected modifiers on order items |

### [Menu Sets](./menu-order-management/menu-sets.md)

| Schema | Description |
|--------|-------------|
| MenuSet | Bundle configuration with pricing and targeting modes |
| MenuSetItem | Explicit members (menu item + variant) |
| MenuSetSelector | Dynamic member matching criteria |

### [Menu Pricing Rules](./menu-order-management/menu-pricing-rules.md)

| Schema | Description |
|--------|-------------|
| MenuPricingRule | Links a discount rule to a menu set under a condition |
| MenuPricingRuleCondition | Menu set, weekdays, minute window, customer segments, channel |

### [Menu Orders](./menu-order-management/menu-orders.md)

| Schema | Description |
|--------|-------------|
| MenuOrder | Order with items, customer, pricing, payment, and fulfillment |
| MenuOrderItemBase | Order item as submitted |
| MenuOrderItem | Order item as returned |
| UpdateMenuOrderLine | A line of an order update's full line list (with `id` to change a line, without to add one) |
| MenuDeliveryAddress | Delivery address of a delivery order |
| KitchenTiming | Server-calculated kitchen deadline and lateness (read-only) |
| UpdateMenuOrderStatus | Status transition payload |

---

## Schema Relationships

```
                    ┌─────────────────┐
                    │  MenuCategory   │
                    └────────┬────────┘
                             │ 1:N
                             ▼
                    ┌─────────────────┐      ┌─────────────────────┐
                    │BusinessMenuItem │◀─────│ ItemModifierBinding │
                    └────────┬────────┘      └──────────┬──────────┘
                             │ 1:N (min 1)              │ N:1
                             ▼                          ▼
                    ┌─────────────────┐      ┌─────────────────────┐
                    │ MenuItemVariant │      │   ModifierGroup     │──1:N──▶ ModifierOption
                    └─────────────────┘      └─────────────────────┘
                             ▲
             items[] (item + variant)
                             │
┌─────────────────┐ menuSetId ┌─────────────┐
│ MenuPricingRule │──────────▶│   MenuSet   │
└─────────────────┘           └─────────────┘

┌─────────────────┐
│   MenuOrder     │── items[] reference menu items, variants, and sets
└─────────────────┘
```

---

## External Integrations

Records synchronized with a POS or delivery platform carry **channel mappings**. Every mapping identifies the business integration and the record's external ID:

| Field | Type | Description |
|-------|------|-------------|
| businessIntegrationConfigurationId | string | Business integration configuration ID |
| businessIntegrationProvider | enum | Provider, e.g. `SQUARE`, `TOAST`, `CLOVER`, `LIGHTSPEED`, `UBER_EATS`, `DOORDASH`, `WOLT`, `BOLT_FOOD`, `OTHER` |

| Entity | Mapping field | External ID fields |
|--------|---------------|--------------------|
| MenuCategory | channelMappings | externalCategoryId |
| BusinessMenuItem | channelMappings | externalMenuItemId, externalCategoryId? |
| MenuItemVariant | variantChannelMappings | externalVariantId, externalMenuItemId? |
| ModifierGroup | channelMappings | externalModifierGroupId |
| ModifierOption | channelMappings | externalModifierOptionId, externalModifierGroupId? |
| MenuSet | channelMappings | externalMenuSetId |
| MenuPricingRule | channelMappings | externalPricingRuleId |

### External Reference (Orders)

Orders imported from or synced with an external platform carry `externalRef`:

```json
{
  "externalRef": {
    "businessIntegrationConfigurationId": "bic_doordash_main",
    "businessIntegrationProvider": "DOORDASH",
    "externalId": "dd_order_12345",
    "url": "https://merchant.doordash.com/orders/dd_order_12345",
    "syncedAt": 1760000000000
  }
}
```

---

## Catalog Drafts

Catalog records (categories, items, variants, modifier groups/options, bindings, sets, and pricing rules) may hold a pending change from a working draft. Responses expose it as `draft: { "state": "CREATED" | "UPDATED" | "DELETED" }` (or `null`); it is read-only and never accepted in requests. See [Catalog Draft State](./menu-order-management/menu-items.md#catalog-draft-state).

---

## Best Practices

1. **Price on variants** - Every item needs at least one variant; mark one `isDefault`.
2. **Use placement when inserting** - Categories, items, modifier groups/options, modifier bindings, and menu pricing rules accept a create-time `placement`.
3. **Keep allergens and dietary tags current** - Critical for customer safety and AI filtering.
4. **Override at the binding** - Use binding overrides rather than duplicating modifier groups.
5. **Capture names and prices on orders** - Order items preserve them even if the menu changes.
6. **Scope pricing rules with menu sets** - The set defines exactly which items a rule discounts.
7. **Use effective dates for campaigns** - Schedule promotions instead of toggling them manually.

---

## Quick Reference

### Enums

| Enum | Values |
|------|--------|
| MenuOrderType | dine_in, takeout, delivery |
| OrderStatus | pending, confirmed, preparing, ready, out_for_delivery, completed, cancelled, returned |
| PaymentStatus | not_required, pending, paid, partial, failed, refunded |
| MenuSetPricingMode | FIXED, SUM_OF_ITEMS |
| MenuSetTargetingMode | EXPLICIT, SELECTOR |
| PricingChannel | ALL, DIRECT, ONLINE, PHONE, WALK_IN |
| CatalogItemDraftState | CREATED, UPDATED, DELETED |
| DisplayOrderPositionMode | BEGINNING, END, KEEP_CURRENT, BEFORE_ITEM, AFTER_ITEM, ABSOLUTE_INDEX |
