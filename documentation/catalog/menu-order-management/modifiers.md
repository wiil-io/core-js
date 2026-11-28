# Modifiers Domain

This document covers the Modifiers domain: modifier groups, options, bindings, and applied modifiers.

## Table of Contents

1. [Overview](#overview)
2. [ModifierGroup](#modifiergroup)
3. [ModifierOption](#modifieroption)
4. [ItemModifierBinding](#itemmodifierbinding)
5. [ModifierOptionOverride](#modifieroptionoverride)
6. [AppliedModifier](#appliedmodifier)
7. [Channel Mappings](#channel-mappings)
8. [Relationships](#relationships)
9. [Usage Examples](#usage-examples)
10. [Best Practices](#best-practices)

---

## Overview

The Modifiers domain enables customization options for menu items:

- **ModifierGroup** - Groups of related options (e.g., "Size", "Add-ons", "Sauces")
- **ModifierOption** - Individual options within a group with price adjustments
- **ItemModifierBinding** - Attaches a modifier group to a menu item (optionally a variant) or a menu set, with overrides
- **AppliedModifier** - Captures selected modifiers on order items

Modifier groups as hydrated into menu item responses (`ModifierGroupView`, `ModifierOptionView`) are documented with the [menu item catalog](./menu-catalog.md#modifiergroupview).

Optional text and numeric fields on modifiers are **omitted** when unset; send no value rather than `null` (for example `description`, `maxSelection`, and binding overrides reject `null`).

---

## ModifierGroup

### Schema Definition

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| locationId | string \| null | No | - | Location-specific modifier group |
| name | string | Yes | - | Group name (e.g., "Size", "Add-ons") |
| description | string | No | - | Customer-facing explanation |
| options | ModifierOption[] | Yes | - | Options in this group (min 1) |
| minSelection | integer | No | 0 | Minimum options a customer must select (>= 0) |
| maxSelection | integer | No | - | Maximum options a customer may select (> 0) |
| isRequired | boolean | No | false | Whether a selection is required |
| displayOrder | integer | No | 0 | Zero-based display order among groups |
| channelMappings | array \| null | No | - | Per-integration external group ID mappings |
| isActive | boolean | No | true | Whether the group is available |
| trackStock | boolean | No | false | Whether option stock counts limit orders and availability |
| draft | object \| null | No | - | Pending draft change state `{ state }` (read-only; see [Catalog Draft State](./menu-items.md#catalog-draft-state)) |
| createdAt | number | No | auto-generated | Creation timestamp |
| updatedAt | number | No | auto-generated | Last update timestamp |

### Create Schema

Omits: `id`, `createdAt`, `updatedAt`, `draft`

Changes: `options` items use the [option create schema](#modifieroption) without `modifierGroupId` (assigned by the server).

Adds: `placement` (optional, see [Display Placement](./menu-items.md#display-placement)).

### Update Schema

All create fields optional; `id` required. Omitted fields are left unchanged; no defaults are applied. When `options` is provided (min 1), it replaces the group's options.

### Validation Rules

| Rule | Error Message |
|------|---------------|
| options minimum 1 | "At least one modifier option is required" |
| maxSelection >= minSelection | "maxSelection must be greater than or equal to minSelection" |
| maxSelection <= number of options (create) | "maxSelection cannot exceed the number of provided options" |

### Create Example

```json
{
  "name": "Size",
  "description": "Choose your size",
  "isRequired": true,
  "minSelection": 1,
  "maxSelection": 1,
  "placement": { "placementIntent": { "mode": "BEGINNING" } },
  "options": [
    { "name": "Regular", "priceDelta": 0, "isDefault": true },
    { "name": "Large", "priceDelta": 1.5 }
  ]
}
```

### Response Example

```json
{
  "id": "mg_size",
  "locationId": null,
  "name": "Size",
  "description": "Choose your size",
  "options": [
    {
      "id": "mo_regular",
      "locationId": null,
      "modifierGroupId": "mg_size",
      "name": "Regular",
      "priceDelta": 0,
      "isDefault": true,
      "displayOrder": 0,
      "channelMappings": null,
      "isActive": true,
      "draft": null
    },
    {
      "id": "mo_large",
      "locationId": null,
      "modifierGroupId": "mg_size",
      "name": "Large",
      "priceDelta": 1.5,
      "isDefault": false,
      "displayOrder": 1,
      "channelMappings": null,
      "isActive": true,
      "draft": null
    }
  ],
  "minSelection": 1,
  "maxSelection": 1,
  "isRequired": true,
  "displayOrder": 0,
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_toast_main",
      "businessIntegrationProvider": "TOAST",
      "externalModifierGroupId": "toast_mg_42"
    }
  ],
  "isActive": true,
  "trackStock": false,
  "draft": null,
  "createdAt": 1760000000000,
  "updatedAt": 1760000000000
}
```

---

## ModifierOption

### Schema Definition

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| locationId | string \| null | No | - | Location-specific option |
| modifierGroupId | string | Yes | - | Parent modifier group |
| name | string | Yes | - | Option name (e.g., "Large", "Extra Cheese") |
| description | string | No | - | Customer-facing explanation |
| priceDelta | number | No | 0 | Price adjustment when selected |
| isDefault | boolean | No | false | Whether selected by default |
| displayOrder | integer | No | 0 | Zero-based display order within the group |
| channelMappings | array \| null | No | - | Per-integration external option ID mappings |
| isActive | boolean | No | true | Whether customers may select this option |
| draft | object \| null | No | - | Pending draft change state (read-only) |
| createdAt | number | No | auto-generated | Creation timestamp |
| updatedAt | number | No | auto-generated | Last update timestamp |

### Create Schema

Omits: `id`, `createdAt`, `updatedAt`, `draft`

Adds: `placement` (optional, see [Display Placement](./menu-items.md#display-placement)).

### Update Schema

All create fields optional; `id` required. Omitted fields are left unchanged; no defaults are applied.

### Create Example

```json
{
  "modifierGroupId": "mg_extra_toppings",
  "name": "Extra Cheese",
  "description": "A double layer of mozzarella",
  "priceDelta": 2,
  "placement": { "placementIntent": { "mode": "ABSOLUTE_INDEX" }, "absoluteIndex": 0 },
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_toast_main",
      "businessIntegrationProvider": "TOAST",
      "externalModifierOptionId": "toast_mo_7",
      "externalModifierGroupId": "toast_mg_3"
    }
  ]
}
```

---

## ItemModifierBinding

Attaches a modifier group to exactly one target — a menu item (optionally narrowed to one variant) or a menu set — with optional overrides.

### Schema Definition

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| locationId | string \| null | No | - | Location-specific binding |
| menuItemId | string | Conditional | - | Target menu item (exactly one of menuItemId / menuSetId) |
| menuItemVariantId | string | No | - | Target variant (requires menuItemId) |
| menuSetId | string | Conditional | - | Target menu set (exactly one of menuItemId / menuSetId) |
| modifierGroupId | string | Yes | - | Modifier group to bind |
| isRequiredOverride | boolean | No | - | Override the group's isRequired |
| minSelectionOverride | integer | No | - | Override the group's minSelection (>= 0) |
| maxSelectionOverride | integer | No | - | Override the group's maxSelection (> 0) |
| excludedOptionIds | string[] | No | - | Option IDs hidden on this target |
| optionOverrides | ModifierOptionOverride[] | No | - | Per-option overrides |
| displayOrder | integer | No | 0 | Zero-based order of this group on the target |
| isActive | boolean | No | true | Whether the binding is applied |
| draft | object \| null | No | - | Pending draft change state (read-only) |
| createdAt | number | No | auto-generated | Creation timestamp |
| updatedAt | number | No | auto-generated | Last update timestamp |

### Create Schema

Omits: `id`, `createdAt`, `updatedAt`, `draft`

Adds: `placement` (optional) - position of the modifier group among the bound target's modifier groups; takes precedence over `displayOrder` (see [Display Placement](./menu-items.md#display-placement)).

### Update Schema

All create fields optional; `id` required. Omitted fields are left unchanged; no defaults are applied. `placement` is accepted and repositions the binding.

### Validation Rules

These rules are checked on binding records.

| Rule | Error Message |
|------|---------------|
| Exactly one of menuItemId or menuSetId | "Exactly one of menuItemId or menuSetId is required" |
| menuItemVariantId requires menuItemId | "menuItemVariantId can only be provided when menuItemId is set" |
| maxSelectionOverride >= minSelectionOverride | "maxSelectionOverride must be greater than or equal to minSelectionOverride" |

### Create Example

```json
{
  "menuItemId": "item_margherita",
  "modifierGroupId": "mg_extra_toppings",
  "minSelectionOverride": 0,
  "maxSelectionOverride": 3,
  "excludedOptionIds": ["mo_anchovy"],
  "optionOverrides": [{ "modifierOptionId": "mo_cheese", "priceDeltaOverride": 1.5 }],
  "placement": { "placementIntent": { "mode": "BEGINNING" } }
}
```

---

## ModifierOptionOverride

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| modifierOptionId | string | Yes | Target modifier option ID |
| priceDeltaOverride | number | No | Override price adjustment |
| isDefaultOverride | boolean | No | Override default selection |
| displayOrderOverride | integer | No | Override display order |

---

## AppliedModifier

A modifier selected on a [menu order item](./menu-orders.md#menuorderitembase), preserving names and pricing at order time.

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| modifierGroupId | string | No | - | Internal modifier group ID |
| modifierOptionId | string | No | - | Internal modifier option ID |
| externalModifierGroupId | string | No | - | External platform group ID |
| externalModifierOptionId | string | No | - | External platform option ID |
| groupName | string | Yes | - | Modifier group name |
| optionName | string | Yes | - | Modifier option name |
| quantity | integer | No | 1 | Quantity (> 0) |
| priceDelta | number | No | 0 | Price adjustment applied |

```json
{
  "modifierGroupId": "mg_extra_toppings",
  "modifierOptionId": "mo_cheese",
  "groupName": "Extra Toppings",
  "optionName": "Extra Cheese",
  "quantity": 1,
  "priceDelta": 2
}
```

---

## Channel Mappings

Every mapping carries `businessIntegrationConfigurationId` (string) and `businessIntegrationProvider` (enum, e.g. `SQUARE`, `TOAST`, `CLOVER`, `UBER_EATS`, `DOORDASH`, `OTHER`), plus:

| Mapping | External ID fields |
|---------|--------------------|
| Modifier group | `externalModifierGroupId` (required) |
| Modifier option | `externalModifierOptionId` (required), `externalModifierGroupId` (optional, nullable) |

---

## Relationships

```
┌──────────────────┐   1:N   ┌──────────────────┐
│  ModifierGroup   │────────▶│  ModifierOption  │
└────────┬─────────┘         └──────────────────┘
         │ N:1
┌────────┴─────────────┐
│ ItemModifierBinding  │──▶ BusinessMenuItem (+ optional MenuItemVariant)
│                      │──▶ or MenuSet
└──────────────────────┘
```

---

## Usage Examples

### Update a group's options

```json
{
  "id": "mg_size",
  "options": [
    { "name": "Regular", "isDefault": true },
    { "name": "Large", "priceDelta": 1.5 },
    { "name": "Family", "priceDelta": 4 }
  ]
}
```

### Bind a group to a menu set

```json
{
  "menuSetId": "set_burger_combo",
  "modifierGroupId": "mg_drink_choice",
  "isRequiredOverride": true
}
```

---

## Best Practices

1. **Set selection limits** - Use `minSelection` / `maxSelection` to guide choices.
2. **Override at the binding** - Use binding overrides and `excludedOptionIds` instead of duplicating groups.
3. **Mark default options** - Set `isDefault: true` on recommended options.
4. **Use placement for ordering** - Prefer `placement` over manual `displayOrder` values when inserting.
5. **Enable `trackStock` deliberately** - Option stock counts only apply while the group tracks stock.
