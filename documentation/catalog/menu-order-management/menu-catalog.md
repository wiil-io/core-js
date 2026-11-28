# Menu Item Catalog

This document covers `MenuItemCatalog`, the representation every menu item endpoint returns: the menu item together with its variants, resolved price range, and hydrated modifier groups.

## Table of Contents

1. [MenuItemCatalog](#menuitemcatalog)
2. [ModifierGroupView](#modifiergroupview)
3. [ModifierOptionView](#modifieroptionview)
4. [Example](#example)
5. [Price Display](#price-display)

---

## MenuItemCatalog

### Schema Definition

Inherits every field of [BusinessMenuItem](./menu-items.md#businessmenuitem) (a menu item has no price of its own), including `requiresAmount` and `taxRuleIds`, plus:

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| variants | MenuItemVariant[] | Yes | - | The item's [variants](./menu-items.md#menuitemvariant) (at least one); prices live here |
| priceRange | object \| null | No | - | Resolved min/max price across variants |
| isVariantSelectable | boolean | No | true | Whether the item uses variant selection |
| modifierGroups | ModifierGroupView[] | No | [] | Modifier groups with binding overrides merged |

### Price Range Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| min | number | Yes | Minimum price across variants (>= 0) |
| max | number | Yes | Maximum price across variants (>= 0) |

### Validation Rules

| Rule | Error Message |
|------|---------------|
| variants minimum 1 | "Every menu item must have at least one variant" |

---

## ModifierGroupView

A modifier group as attached to the item, with the binding's overrides already applied.

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | - | Modifier group ID |
| name | string | Yes | - | Group name |
| description | string | No | - | Group description |
| displayOrder | integer | No | 0 | Display order (>= 0) |
| channelMappings | array \| null | No | - | [Modifier group channel mappings](./modifiers.md#channel-mappings) |
| isActive | boolean | No | true | Whether the group is active |
| isRequired | boolean | No | false | Whether a selection is required |
| minSelection | integer | No | 0 | Minimum selections |
| maxSelection | integer | No | - | Maximum selections (> 0) |
| options | ModifierOptionView[] | No | [] | Options in this group |

## ModifierOptionView

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | - | Modifier option ID |
| name | string | Yes | - | Option name |
| description | string | No | - | Option description |
| priceDelta | number | No | 0 | Price adjustment |
| isDefault | boolean | No | false | Whether selected by default |
| displayOrder | integer | No | 0 | Display order (>= 0) |
| channelMappings | array \| null | No | - | [Modifier option channel mappings](./modifiers.md#channel-mappings) |
| isActive | boolean | No | true | Whether the option can be selected |

---

## Example

```json
{
  "id": "item_margherita",
  "name": "Margherita Pizza",
  "description": "Classic Italian pizza with fresh mozzarella and basil",
  "imageUrl": "https://cdn.example.com/menu/margherita.jpg",
  "modifierGroupIds": ["mg_extra_toppings"],
  "taxRuleIds": ["tax_food_sales"],
  "categoryId": "cat_pizza",
  "category": {
    "id": "cat_pizza",
    "name": "Pizza",
    "description": null,
    "displayOrder": 2,
    "isDefault": false,
    "channelMappings": null,
    "draft": null
  },
  "ingredients": ["flour", "tomatoes", "mozzarella", "basil"],
  "allergens": ["gluten", "dairy"],
  "dietaryTags": ["vegetarian"],
  "isAlcoholic": false,
  "requiresAmount": false,
  "nutritionalInfo": null,
  "isAvailable": true,
  "preparationTime": 15,
  "isActive": true,
  "trackStock": false,
  "channelMappings": null,
  "displayOrder": 1,
  "dayParts": null,
  "orderCount": 42,
  "recentOrderCount": 9,
  "lastOrderedAt": 1760000000000,
  "metadata": null,
  "draft": null,
  "variants": [
    {
      "id": "var_small",
      "menuItemId": "item_margherita",
      "name": "Small (10\")",
      "price": 12.99,
      "isAvailable": true,
      "isActive": true,
      "isDefault": true
    },
    {
      "id": "var_large",
      "menuItemId": "item_margherita",
      "name": "Large (14\")",
      "price": 19.99,
      "isAvailable": true,
      "isActive": true,
      "isDefault": false
    }
  ],
  "priceRange": { "min": 12.99, "max": 19.99 },
  "isVariantSelectable": true,
  "modifierGroups": [
    {
      "id": "mg_extra_toppings",
      "name": "Extra Toppings",
      "displayOrder": 0,
      "isActive": true,
      "isRequired": false,
      "minSelection": 0,
      "maxSelection": 3,
      "options": [
        { "id": "mo_cheese", "name": "Extra Cheese", "priceDelta": 2, "isDefault": false, "displayOrder": 0, "isActive": true },
        { "id": "mo_basil", "name": "Fresh Basil", "priceDelta": 0.5, "isDefault": false, "displayOrder": 1, "isActive": true }
      ]
    }
  ]
}
```

---

## Price Display

- Show `priceRange.min` – `priceRange.max` when the range differs, otherwise the single price.
- When `priceRange` is absent, derive the price from `variants` (prefer the variant with `isDefault: true`).
- Add `priceDelta` of selected modifier options to the selected variant's price.
- When `requiresAmount` is true, the variant prices are 0 and the amount is confirmed by the merchant on each order; show the item as priced at the time of sale rather than as free.
