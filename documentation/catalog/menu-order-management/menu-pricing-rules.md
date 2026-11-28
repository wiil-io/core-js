# Menu Pricing Rules Domain

This document covers menu pricing rules: discounts applied to a menu set's members when schedule, customer segment, and sales channel conditions match.

## Table of Contents

1. [Overview](#overview)
2. [MenuPricingRule](#menupricingrule)
3. [Condition](#condition)
4. [Channel Mappings](#channel-mappings)
5. [Relationships](#relationships)
6. [Usage Examples](#usage-examples)
7. [Best Practices](#best-practices)

---

## Overview

A menu pricing rule links a **discount rule** (`discountId`) to a **menu set** (`condition.menuSetId`). When an order matches the rule's condition, the discount applies to the set's members.

- **Schedules** - Eligible weekdays and a minute-of-day window (e.g., happy hour)
- **Customer segments** - Restrict to specific customer segments
- **Sales channel** - Restrict to one pricing channel or allow all
- **Effective dates** - Optional start/end timestamps for scheduled campaigns
- **Location scope** - Optional `locationId`; when null the rule applies across the organization

---

## MenuPricingRule

### Schema Definition

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| locationId | string \| null | No | - | Location restriction; null applies across the organization |
| name | string | Yes | - | Rule name (1-120 characters) |
| channelMappings | array \| null | No | - | Per-integration external rule ID mappings |
| discountId | string | Yes | - | Discount rule applied when the condition matches |
| condition | MenuPricingRuleCondition | Yes | - | Menu set, schedule, segment, and channel eligibility |
| effectiveFrom | integer \| null | No | - | Inclusive start timestamp (Unix seconds) |
| effectiveTo | integer \| null | No | - | Inclusive end timestamp (Unix seconds) |
| isActive | boolean | No | true | Whether the rule is evaluated |
| draft | object \| null | No | - | Pending draft change state `{ state }` (read-only; see [Catalog Draft State](./menu-items.md#catalog-draft-state)) |
| createdAt | number | No | auto-generated | Creation timestamp |
| updatedAt | number | No | auto-generated | Last update timestamp |

### Create Schema

Omits: `id`, `createdAt`, `updatedAt`, `draft`

Adds: `placement` (optional) - position among the menu pricing rules (see [Display Placement](./menu-items.md#display-placement)).

### Update Schema

All create fields optional; `id` required. Omitted fields are left unchanged; no defaults are applied. `placement` is accepted and repositions the rule.

### Validation Rules

| Rule | Error Message |
|------|---------------|
| name length 1-120 | Length validation |
| discountId minimum length 1 | Length validation |
| effectiveTo >= effectiveFrom (on rule records) | "effectiveTo must be greater than or equal to effectiveFrom" |

---

## Condition

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| menuSetId | string | Yes | - | Menu set whose members are eligible |
| daysOfWeek | integer[] | No | [] | Eligible weekdays 0-6 (0 = Sunday); empty means every day |
| startMinute | integer | No | - | Start minute after midnight (0-1439) |
| endMinute | integer | No | - | End minute after midnight (0-1439); cannot precede startMinute |
| customerSegmentIds | string[] | No | - | Eligible customer segment IDs |
| channel | enum | No | "ALL" | Eligible sales channel |

### Validation Rules

| Rule | Error Message |
|------|---------------|
| endMinute >= startMinute | "endMinute must be greater than or equal to startMinute" |

### PricingChannel Enum

| Value | Description |
|-------|-------------|
| ALL | Every channel |
| DIRECT | Direct orders |
| ONLINE | Online orders (web/app) |
| PHONE | Phone orders |
| WALK_IN | Walk-in orders |

---

## Channel Mappings

Each mapping carries `businessIntegrationConfigurationId` (string), `businessIntegrationProvider` (enum, e.g. `SQUARE`, `TOAST`, `CLOVER`, `UBER_EATS`, `DOORDASH`, `OTHER`), and `externalPricingRuleId` (string).

---

## Relationships

```
┌─────────────────┐ discountId          ┌──────────────┐
│ MenuPricingRule │────────────────────▶│ DiscountRule │
│                 │ condition.menuSetId ┌──────────────┐
│                 │────────────────────▶│   MenuSet    │
└─────────────────┘                     └──────────────┘
```

---

## Usage Examples

### Weekday Happy Hour (create)

Applies `disc_20pct` to the "Happy Hour Pizzas" set Monday-Friday, 16:00-18:00, for online orders.

```json
{
  "name": "Happy Hour Pizza Deal",
  "discountId": "disc_20pct",
  "condition": {
    "menuSetId": "set_happy_hour_pizzas",
    "daysOfWeek": [1, 2, 3, 4, 5],
    "startMinute": 960,
    "endMinute": 1080,
    "channel": "ONLINE"
  },
  "effectiveFrom": 1760000000,
  "effectiveTo": 1767225599,
  "placement": { "placementIntent": { "mode": "END" } }
}
```

### Response

```json
{
  "id": "rule_happy_hour",
  "locationId": null,
  "name": "Happy Hour Pizza Deal",
  "channelMappings": null,
  "discountId": "disc_20pct",
  "condition": {
    "menuSetId": "set_happy_hour_pizzas",
    "daysOfWeek": [1, 2, 3, 4, 5],
    "startMinute": 960,
    "endMinute": 1080,
    "channel": "ONLINE"
  },
  "effectiveFrom": 1760000000,
  "effectiveTo": 1767225599,
  "isActive": true,
  "draft": null,
  "createdAt": 1760000000000,
  "updatedAt": 1760000000000
}
```

### VIP Segment, Any Day (create)

```json
{
  "name": "VIP Combo Discount",
  "discountId": "disc_vip_5off",
  "condition": { "menuSetId": "set_family_pizza", "customerSegmentIds": ["seg_vip"] }
}
```

### Deactivate (update)

```json
{ "id": "rule_happy_hour", "isActive": false }
```

---

## Best Practices

1. **Scope with a dedicated menu set** - The set defines exactly which items a rule discounts.
2. **Use effective dates for campaigns** - Schedule start and end instead of toggling manually.
3. **Express times in minutes** - `startMinute`/`endMinute` are minutes after midnight (16:00 = 960).
4. **Check overlapping rules** - Make sure rules on the same set do not stack unexpectedly.
