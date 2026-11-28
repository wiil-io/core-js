# Menu Items Domain

This document covers the Menu Items domain: categories, menu items, and variants.

## Table of Contents

1. [Overview](#overview)
2. [Catalog Draft State](#catalog-draft-state)
3. [MenuCategory](#menucategory)
4. [BusinessMenuItem](#businessmenuitem)
5. [MenuItemVariant](#menuitemvariant)
6. [Display Placement](#display-placement)
7. [Channel Mappings](#channel-mappings)
8. [Relationships](#relationships)
9. [Best Practices](#best-practices)

---

## Overview

The Menu Items domain provides the foundational schemas for organizing restaurant menus:

- **MenuCategory** - Logical groupings for menu items (e.g., Appetizers, Main Course)
- **BusinessMenuItem** - Individual menu items with descriptive, dietary, and availability details
- **MenuItemVariant** - Size/option variations of a menu item. **Prices live on variants**; a menu item has no price of its own.

Menu item endpoints return the [MenuItemCatalog](./menu-catalog.md) representation: the menu item together with its variants, price range, and modifier groups.

---

## Catalog Draft State

Categories, menu items, and variants (as well as menu sets, pricing rules, and modifiers) may carry a pending change from a working draft. Responses expose only its state:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| state | enum | Yes | `CREATED` (created in the draft, not live until published), `UPDATED` (live; the draft holds pending content), `DELETED` (live; publishing deletes it) |

`draft` is read-only, `null` or absent when the item has no pending change, and is never accepted on create or update.

---

## MenuCategory

Categories organize menu items into logical groups for navigation and display.

### Schema Definition

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| name | string | Yes | - | Category name (min 1 character) |
| channelMappings | array \| null | No | - | Per-integration external category ID mappings |
| description | string \| null | No | - | Category description |
| displayOrder | integer \| null | No | - | Display order in listings (lower = first) |
| isDefault | boolean | No | false | Whether this is the default category |
| draft | object \| null | No | - | Pending draft change state (read-only) |
| createdAt | number | No | auto-generated | Creation timestamp |
| updatedAt | number | No | auto-generated | Last update timestamp |

### Create Schema

Omits: `id`, `createdAt`, `updatedAt`, `draft`

Adds: `placement` (optional, see [Display Placement](#display-placement)).

### Update Schema

All fields optional except `id` (required). Omitted fields are left unchanged; no defaults are applied. `placement` is accepted and repositions the category.

### Validation Rules

| Rule | Error Message |
|------|---------------|
| name minimum length 1 | "Category name is required" |

### Create Example

```json
{
  "name": "Appetizers",
  "description": "Start your meal with our delicious appetizers",
  "placement": { "placementIntent": { "mode": "BEGINNING" } },
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_square_main",
      "businessIntegrationProvider": "SQUARE",
      "externalCategoryId": "SQ_CAT_123"
    }
  ]
}
```

### Response Example

```json
{
  "id": "cat_appetizers",
  "name": "Appetizers",
  "description": "Start your meal with our delicious appetizers",
  "displayOrder": 0,
  "isDefault": false,
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_square_main",
      "businessIntegrationProvider": "SQUARE",
      "externalCategoryId": "SQ_CAT_123"
    }
  ],
  "draft": null,
  "createdAt": 1760000000000,
  "updatedAt": 1760000000000
}
```

---

## BusinessMenuItem

Represents an individual menu item with complete details for ordering, display, and integration. Prices are set on the item's [variants](#menuitemvariant).

### Schema Definition

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| name | string | Yes | - | Item name (min 1 character) |
| description | string \| null | No | - | Detailed item description |
| imageUrl | string (URL) \| null | No | - | Public image URL |
| modifierGroupIds | string[] | No | [] | Modifier groups attachable to this item |
| taxRuleIds | string[] \| null | No | - | Tax rules applicable to this item |
| categoryId | string | Yes | - | Parent category reference |
| category | MenuCategory \| null | No | - | Resolved category (read-only) |
| ingredients | string[] \| null | No | - | Primary ingredients |
| allergens | string[] \| null | No | - | Allergens present (e.g., "nuts", "dairy") |
| dietaryTags | string[] \| null | No | - | Dietary tags (e.g., "vegan", "gluten-free") |
| isAlcoholic | boolean \| null | No | false | Whether the item is alcoholic |
| requiresAmount | boolean | No | false | The amount is entered at the time of sale: variant prices stay 0 and the merchant confirms the amount on each order. Set on the item, not its variants |
| nutritionalInfo | object \| null | No | - | Calories and macronutrients per serving |
| isAvailable | boolean | No | true | Real-time availability status |
| preparationTime | integer \| null | No | - | Estimated prep time in minutes (> 0) |
| isActive | boolean | No | true | Whether the item appears in the menu |
| trackStock | boolean | No | false | Whether variant stock counts limit orders and availability |
| channelMappings | array \| null | No | - | Per-integration external item ID mappings |
| displayOrder | integer \| null | No | - | Display order within category |
| dayParts | array \| null | No | - | Recurring availability dayparts |
| orderCount | integer \| null | No | - | Total orders for this item (read-only) |
| recentOrderCount | integer \| null | No | - | Orders in the last 30 days (read-only) |
| lastOrderedAt | number \| null | No | - | Timestamp of the last order (read-only) |
| metadata | object \| null | No | - | Free-form key/value metadata |
| draft | object \| null | No | - | Pending draft change state (read-only) |
| createdAt | number | No | auto-generated | Creation timestamp |
| updatedAt | number | No | auto-generated | Last update timestamp |

### Daypart Object (MenuItemDaypart)

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | string | Yes | Daypart name (e.g., "Breakfast", "Lunch") |
| startTime | string | Yes | Start time in HH:MM format |
| endTime | string | Yes | Exclusive end time in HH:MM format; `24:00` ends at midnight |
| daysOfWeek | string[] | No | Active days `"0"`-`"6"` (0 = Sunday), at least one; omitted means every day |

### Nutritional Info Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| calories | number \| null | No | Calories per serving |
| protein | number \| null | No | Protein in grams |
| carbs | number \| null | No | Carbohydrates in grams |
| fat | number \| null | No | Fat in grams |

### Create Schema

Omits: `id`, `createdAt`, `updatedAt`, `category`, `orderCount`, `recentOrderCount`, `lastOrderedAt`, `draft`

Changes: `categoryId` becomes optional (nullable).

Adds:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| variants | array | Yes (min 1) | Variants to create with this item, each a [MenuItemVariant create payload](#menuitemvariant) without `menuItemId` |
| placement | object | No | Position among the category's items (see [Display Placement](#display-placement)) |

On success, creation returns the [MenuItemCatalog](./menu-catalog.md) representation of the created item.

### Update Schema

All create fields except `variants` are optional; `id` is required. Omitted fields are left unchanged; no defaults are applied. Variants are managed through the variant endpoints. `placement` is accepted and repositions the item.

Adds:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| category | string \| null | No | Category to move the item to, by name or ID; resolved by the server. Alternative to `categoryId` |

### Validation Rules

| Rule | Error Message |
|------|---------------|
| name minimum length 1 | "Menu item name is required" |
| imageUrl is a URL | Invalid URL |
| preparationTime > 0 | Must be a positive integer |
| variants minimum length 1 | "A menu item must have at least one variant" |
| daypart time format | "Invalid time format (HH:MM)" / "Invalid time format (HH:MM or 24:00)" |

### Create Example

```json
{
  "name": "Margherita Pizza",
  "description": "Classic Italian pizza with fresh mozzarella and basil",
  "categoryId": "cat_pizza",
  "imageUrl": "https://cdn.example.com/menu/margherita.jpg",
  "modifierGroupIds": ["mg_extra_toppings"],
  "taxRuleIds": ["tax_food_sales"],
  "ingredients": ["flour", "tomatoes", "mozzarella", "basil", "olive oil"],
  "allergens": ["gluten", "dairy"],
  "dietaryTags": ["vegetarian"],
  "nutritionalInfo": { "calories": 850, "protein": 35, "carbs": 95, "fat": 32 },
  "preparationTime": 15,
  "dayParts": [{ "name": "Dinner", "startTime": "16:00", "endTime": "24:00" }],
  "placement": { "placementIntent": { "mode": "END" } },
  "variants": [
    { "name": "Small (10\")", "price": 12.99, "isDefault": true },
    { "name": "Medium (12\")", "price": 16.99 },
    { "name": "Large (14\")", "price": 19.99 }
  ]
}
```

### Update Example

```json
{
  "id": "item_margherita",
  "isAvailable": false,
  "allergens": ["gluten", "dairy", "sesame"],
  "category": "Chef's Specials"
}
```

An item priced at the time of sale (for example, market-price fish) sets `requiresAmount` and keeps its variant prices at 0:

```json
{
  "name": "Market Fish",
  "categoryId": "cat_mains",
  "requiresAmount": true,
  "variants": [{ "name": "Whole", "price": 0, "isDefault": true }]
}
```

---

## MenuItemVariant

Variants represent sizes, portions, or configurations of a menu item, each with its own price.

### Schema Definition

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| menuItemId | string | Yes | - | Parent menu item reference |
| variantChannelMappings | array \| null | No | - | Per-integration external variant ID mappings |
| name | string | Yes | - | Variant name (e.g., "Small", "Large") |
| description | string \| null | No | - | Variant description |
| price | number | Yes | - | Variant price (>= 0) |
| isAvailable | boolean | No | true | Whether the variant can be ordered |
| isActive | boolean | No | true | Whether the variant appears in the menu |
| isDefault | boolean | No | false | Whether this is the default selection |
| orderCount | integer \| null | No | - | Total orders for this variant (read-only) |
| recentOrderCount | integer \| null | No | - | Orders in the last 30 days (read-only) |
| lastOrderedAt | number \| null | No | - | Timestamp of the last order (read-only) |
| metadata | object \| null | No | - | Free-form key/value metadata |
| draft | object \| null | No | - | Pending draft change state (read-only) |
| createdAt | number | No | auto-generated | Creation timestamp |
| updatedAt | number | No | auto-generated | Last update timestamp |

### Create Schema

Omits: `id`, `createdAt`, `updatedAt`, `orderCount`, `recentOrderCount`, `lastOrderedAt`, `draft`

### Update Schema

All fields optional except `id` (required). Omitted fields are left unchanged; no defaults are applied.

### Validation Rules

| Rule | Error Message |
|------|---------------|
| name minimum length 1 | "Menu item variant name is required" |
| price >= 0 | Non-negative validation |

### Create Example

```json
{
  "menuItemId": "item_margherita",
  "name": "Family (18\")",
  "description": "Great for sharing",
  "price": 26.99,
  "variantChannelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_doordash_main",
      "businessIntegrationProvider": "DOORDASH",
      "externalVariantId": "dd_var_family",
      "externalMenuItemId": "dd_item_margherita"
    }
  ]
}
```

### Response Example

```json
{
  "id": "var_family",
  "menuItemId": "item_margherita",
  "name": "Family (18\")",
  "description": "Great for sharing",
  "price": 26.99,
  "isAvailable": true,
  "isActive": true,
  "isDefault": false,
  "variantChannelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_doordash_main",
      "businessIntegrationProvider": "DOORDASH",
      "externalVariantId": "dd_var_family",
      "externalMenuItemId": "dd_item_margherita"
    }
  ],
  "orderCount": 0,
  "recentOrderCount": 0,
  "lastOrderedAt": null,
  "metadata": null,
  "draft": { "state": "CREATED" },
  "createdAt": 1760000000000,
  "updatedAt": 1760000000000
}
```

---

## Display Placement

Category, menu item, modifier group, modifier option, modifier binding, and menu pricing rule create (and update) payloads accept an optional `placement` that positions the record among its siblings. When given, it takes precedence over `displayOrder`.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| placementIntent.mode | enum | Yes | `BEGINNING`, `END`, `KEEP_CURRENT`, `BEFORE_ITEM`, `AFTER_ITEM`, `ABSOLUTE_INDEX` |
| anchorItemId | string \| null | No | Sibling ID; required for `BEFORE_ITEM` / `AFTER_ITEM`, otherwise omit or null |
| absoluteIndex | integer \| null | No | Zero-based index; required for `ABSOLUTE_INDEX`, otherwise omit or null |

```json
{ "placementIntent": { "mode": "AFTER_ITEM" }, "anchorItemId": "item_pepperoni" }
```

---

## Channel Mappings

Channel mappings link a record to its ID on a connected business integration (POS or delivery platform). Every mapping carries the integration identity:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| businessIntegrationConfigurationId | string | Yes | Business integration configuration ID |
| businessIntegrationProvider | enum | Yes | Provider, e.g. `SQUARE`, `TOAST`, `CLOVER`, `UBER_EATS`, `DOORDASH`, `WOLT`, `BOLT_FOOD`, `OTHER` |

plus the entity-specific external IDs:

| Mapping | Field | External ID fields |
|---------|-------|--------------------|
| Category | `channelMappings` | `externalCategoryId` (required) |
| Menu item | `channelMappings` | `externalMenuItemId` (required), `externalCategoryId` (optional, nullable) |
| Variant | `variantChannelMappings` | `externalVariantId` (required), `externalMenuItemId` (optional, nullable) |

---

## Relationships

```
┌─────────────────┐
│  MenuCategory   │
└────────┬────────┘
         │ 1:N (categoryId)
         ▼
┌─────────────────┐      modifierGroupIds / bindings
│BusinessMenuItem │ ───────────────────────────────▶ ModifierGroup
└────────┬────────┘
         │ 1:N (menuItemId), at least one
         ▼
┌─────────────────┐
│MenuItemVariant  │  (carries the price)
└─────────────────┘
```

---

## Best Practices

1. **Price on variants** - Every item has at least one variant; even single-option items use one variant for the price.
2. **Mark one variant as default** - Gives predictable selection in ordering flows.
3. **Use placement for ordering** - Prefer `placement` over manual `displayOrder` values when inserting.
4. **Keep allergens and dietary tags current** - Critical for customer safety and AI filtering.
5. **Enable `trackStock` deliberately** - Variant stock counts only limit orders while the item tracks stock.
