# Menu Sets Domain

This document covers the Menu Sets domain: bundles, combos, and deals built from menu items.

## Table of Contents

1. [Overview](#overview)
2. [MenuSet](#menuset)
3. [MenuSetItem](#menusetitem)
4. [MenuSetSelector](#menusetselector)
5. [Channel Mappings](#channel-mappings)
6. [Relationships](#relationships)
7. [Usage Examples](#usage-examples)
8. [Best Practices](#best-practices)

---

## Overview

A menu set groups menu item variants into a bundle with its own pricing:

- **Pricing modes** - A fixed set price, or the sum of the members' prices
- **Targeting modes** - Explicitly listed members, or a selector that matches catalog items
- **Variant-level membership** - Explicit members reference a specific menu item variant

Menu sets belong to the organization's menu catalog; they are not location-specific.

---

## MenuSet

### Schema Definition

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| code | string \| null | No | - | Stable internal code for integration matching (min 1 character) |
| name | string | Yes | - | Menu set name (min 1 character) |
| description | string \| null | No | - | Menu set description |
| channelMappings | array \| null | No | - | Per-integration external set ID mappings |
| targetingMode | enum | No | "EXPLICIT" | How the set selects its members |
| pricingMode | enum | No | "SUM_OF_ITEMS" | How the set price is resolved |
| fixedPrice | number \| null | No | - | Set price when pricingMode is FIXED (>= 0) |
| items | MenuSetItem[] \| null | No | - | Explicit members (EXPLICIT targeting) |
| selector | MenuSetSelector \| null | No | - | Selector definition (SELECTOR targeting) |
| isActive | boolean | No | true | Whether the set is active |
| imageUrl | string (URL) \| null | No | - | Public image URL |
| imageUrls | string (URL)[] \| null | No | - | Public image URLs |
| displayOrder | integer \| null | No | - | Display order in catalog |
| metadata | object \| null | No | - | Free-form key/value metadata |
| draft | object \| null | No | - | Pending draft change state `{ state }` (read-only; see [Catalog Draft State](./menu-items.md#catalog-draft-state)) |
| createdAt | number | No | auto-generated | Creation timestamp |
| updatedAt | number | No | auto-generated | Last update timestamp |

### Enums

**MenuSetPricingMode:**

| Value | Description |
|-------|-------------|
| FIXED | The set has a fixed price regardless of member prices |
| SUM_OF_ITEMS | The set price is the sum of member prices |

**MenuSetTargetingMode:**

| Value | Description |
|-------|-------------|
| EXPLICIT | The set includes explicitly listed members |
| SELECTOR | The set includes catalog items matching the selector |

### Create Schema

Omits: `id`, `createdAt`, `updatedAt`, `draft`

### Update Schema

All create fields optional; `id` required. Omitted fields are left unchanged; no defaults are applied.

### Validation Rules

These rules are checked on menu set records.

| Rule | Error Message |
|------|---------------|
| name minimum length 1 | "Menu set name is required" |
| fixedPrice required when pricingMode is FIXED | "fixedPrice is required when pricingMode is FIXED" |
| fixedPrice null/omitted when pricingMode is SUM_OF_ITEMS | "fixedPrice must be null or omitted when pricingMode is SUM_OF_ITEMS" |
| items required when targetingMode is EXPLICIT | "items is required when targetingMode is EXPLICIT" |
| selector null/omitted when targetingMode is EXPLICIT | "selector must be null or omitted when targetingMode is EXPLICIT" |
| selector required when targetingMode is SELECTOR | "selector is required when targetingMode is SELECTOR" |
| items empty when targetingMode is SELECTOR | "items must be empty when targetingMode is SELECTOR" |
| unique menuItemId + menuItemVariantId | "Duplicate menuItemId + menuItemVariantId combination is not allowed in a menu set" |
| imageUrl / imageUrls are URLs | Invalid URL |

### Response Example

```json
{
  "id": "set_family_pizza",
  "code": "FAMILY-PIZZA",
  "name": "Family Pizza Deal",
  "description": "Two large pizzas, breadsticks, and a 2-liter drink",
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_clover_main",
      "businessIntegrationProvider": "CLOVER",
      "externalMenuSetId": "clv_combo_9"
    }
  ],
  "targetingMode": "EXPLICIT",
  "pricingMode": "FIXED",
  "fixedPrice": 34.99,
  "items": [
    { "menuItemId": "item_margherita", "menuItemVariantId": "var_large", "quantity": 2, "isRequired": true, "displayOrder": 0 },
    { "menuItemId": "item_breadsticks", "menuItemVariantId": "var_regular", "quantity": 1, "isRequired": true, "displayOrder": 1 }
  ],
  "selector": null,
  "isActive": true,
  "imageUrl": "https://cdn.example.com/menu/family-deal.jpg",
  "imageUrls": null,
  "displayOrder": 1,
  "metadata": null,
  "draft": null,
  "createdAt": 1760000000000,
  "updatedAt": 1760000000000
}
```

---

## MenuSetItem

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| menuItemId | string | Yes | - | Menu item included in the set |
| menuItemVariantId | string | Yes | - | Variant of that menu item included in the set |
| quantity | integer | Yes | - | Quantity in the set (> 0) |
| isRequired | boolean | No | true | Whether the member is required |
| displayOrder | integer \| null | No | - | Display order inside the set |

---

## MenuSetSelector

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| menuItemIdsAny | string[] | No | [] | Matches any of these menu items (max 5000) |
| menuItemIdsAll | string[] | No | [] | Requires all of these menu items (max 5000) |
| allMenuItems | boolean | No | false | Matches every catalog menu item |
| quantityExact | integer | No | - | Requires exactly this matched quantity (> 0) |
| quantityMin | integer | No | - | Requires at least this matched quantity (>= 0) |
| quantityMax | integer | No | - | Caps the matched quantity (> 0) |

### Validation Rules

| Rule | Error Message |
|------|---------------|
| exactly one selector mode | "Exactly one of menuItemIdsAny, menuItemIdsAll, or allMenuItems must be set" |
| quantityExact excludes min/max | "quantityExact cannot be combined with quantityMin or quantityMax" |
| quantityMax >= quantityMin | "quantityMax must be greater than or equal to quantityMin" |

```json
{ "menuItemIdsAny": ["item_wings", "item_nachos", "item_rings"], "quantityExact": 3 }
```

---

## Channel Mappings

Each mapping carries `businessIntegrationConfigurationId` (string), `businessIntegrationProvider` (enum, e.g. `SQUARE`, `TOAST`, `CLOVER`, `UBER_EATS`, `DOORDASH`, `OTHER`), and `externalMenuSetId` (string).

---

## Relationships

```
┌─────────────┐  items[] / selector  ┌──────────────────┐  ┌─────────────────┐
│   MenuSet   │─────────────────────▶│ BusinessMenuItem │─▶│ MenuItemVariant │
└──────┬──────┘                      └──────────────────┘  └─────────────────┘
       │ condition.menuSetId
       ▼
┌─────────────────┐
│ MenuPricingRule │
└─────────────────┘
```

Modifier groups can be attached to a set with an [ItemModifierBinding](./modifiers.md#itemmodifierbinding) (`menuSetId`).

---

## Usage Examples

### Fixed-Price Combo (create)

```json
{
  "name": "Lunch Combo",
  "description": "Sandwich, chips, and drink",
  "pricingMode": "FIXED",
  "fixedPrice": 12.99,
  "items": [
    { "menuItemId": "item_turkey_sandwich", "menuItemVariantId": "var_6inch", "quantity": 1 },
    { "menuItemId": "item_chips", "menuItemVariantId": "var_regular", "quantity": 1 },
    { "menuItemId": "item_soda", "menuItemVariantId": "var_medium", "quantity": 1 }
  ],
  "metadata": { "campaign": "weekday-lunch" }
}
```

### Selector Bundle (create)

```json
{
  "name": "Any Three Appetizers",
  "targetingMode": "SELECTOR",
  "pricingMode": "SUM_OF_ITEMS",
  "selector": { "menuItemIdsAny": ["item_wings", "item_nachos", "item_rings", "item_sticks"], "quantityExact": 3 }
}
```

### Update

```json
{ "id": "set_family_pizza", "fixedPrice": 32.99, "isActive": true }
```

---

## Best Practices

1. **Use FIXED pricing for combos** - Gives customers a clear value proposition.
2. **Use `code` for integrations** - A stable identifier for idempotent external matching.
3. **Avoid duplicate members** - Each menu item/variant pair appears only once per set.
4. **Reference active variants** - Every explicit member points to a specific variant.
