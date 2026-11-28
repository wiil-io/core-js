# Product Pricing Rules Domain

This document provides comprehensive documentation for the Product Pricing Rules domain, covering product-specific discounts, promotions, and conditional pricing.

## Table of Contents

1. [Overview](#overview)
2. [ProductPricingRule](#productpricingrule)
3. [Conditions](#conditions)
4. [Display Order Placement](#display-order-placement)
5. [Catalog Draft State](#catalog-draft-state)
6. [Channel Mappings](#channel-mappings)
7. [Filters](#filters)
8. [Relationships](#relationships)
9. [Usage Examples](#usage-examples)
10. [Best Practices](#best-practices)

---

## Overview

The Product Pricing Rules domain enables conditional pricing and promotions for products:

- **Time-based promotions** - Flash sales, holiday specials
- **Channel-specific pricing** - Different prices per sales channel
- **Customer group targeting** - VIP discounts, loyalty rewards
- **Product set integration** - Pricing rules linked to specific sets

### Key Features

- Flexible condition matching (channel, time, customer segment)
- Effective date ranges for scheduled promotions
- Location-specific rules via `locationId`
- External platform synchronization
- Draft awareness - responses expose any pending working-draft change via `draft`

---

## ProductPricingRule

Defines a pricing rule with conditions and associated discount.

### Schema Definition

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| locationId | string \| null | No | - | Location-specific rule; null applies to all locations |
| name | string | Yes | - | Rule name (1-120 characters) |
| channelMappings | array \| null | No | - | Per-integration external rule ID mappings (see [Channel Mappings](#channel-mappings)) |
| discountId | string | Yes | - | Discount rule applied when the condition matches (min 1 character) |
| condition | object | Yes | - | [Conditions](#conditions) for rule application |
| effectiveFrom | integer | No | - | Inclusive start timestamp in Unix milliseconds (non-negative) |
| effectiveTo | integer | No | - | Inclusive end timestamp in Unix milliseconds (non-negative) |
| isActive | boolean | No | true | Whether rule is active |
| metadata | object \| null | No | - | Free-form key/value metadata |
| draft | object \| null | No | - | Pending draft change state (read-only, see [Catalog Draft State](#catalog-draft-state)) |
| createdAt | number | No | auto-generated | Unix timestamp of creation |
| updatedAt | number | No | auto-generated | Unix timestamp of last update |

### Create Schema

Omits: `id`, `createdAt`, `updatedAt`, `draft`

Adds optional `placement` field for display ordering (see [Display Order Placement](#display-order-placement)).

### Update Schema

All fields optional except `id` (required). Omitted fields are left unchanged; no defaults are applied. `placement` is also accepted.

### Validation Rules

| Rule | Error Message |
|------|---------------|
| name length 1-120 | Length validation |
| discountId minimum 1 | Required validation |
| effectiveFrom / effectiveTo non-negative integers | Number validation |
| effectiveTo >= effectiveFrom | "effectiveTo must be greater than or equal to effectiveFrom" |

### Example (Create)

```json
{
  "name": "Summer Electronics Sale",
  "discountId": "discount_15pct_id",
  "condition": {
    "productSetId": "electronics_set_id",
    "channel": "ALL",
    "daysOfWeek": [0, 1, 2, 3, 4, 5, 6],
    "startMinute": 0,
    "endMinute": 1439
  },
  "effectiveFrom": 1717200000000,
  "effectiveTo": 1725148800000,
  "isActive": true,
  "metadata": { "campaign": "summer-2024" },
  "placement": { "placementIntent": { "mode": "BEGINNING" } }
}
```

### Example (Response)

```json
{
  "id": "rule_summer_electronics",
  "createdAt": 1717000000000,
  "updatedAt": 1717100000000,
  "locationId": null,
  "name": "Summer Electronics Sale",
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_shopify_main",
      "businessIntegrationProvider": "SHOPIFY",
      "externalPricingRuleId": "gid://shopify/DiscountAutomaticNode/1"
    }
  ],
  "discountId": "discount_15pct_id",
  "condition": {
    "productSetId": "electronics_set_id",
    "daysOfWeek": [0, 1, 2, 3, 4, 5, 6],
    "startMinute": 0,
    "endMinute": 1439,
    "channel": "ALL"
  },
  "effectiveFrom": 1717200000000,
  "effectiveTo": 1725148800000,
  "isActive": true,
  "metadata": { "campaign": "summer-2024" },
  "draft": null
}
```

---

## Conditions

### Product Pricing Rule Condition Schema

Extends the common pricing rule condition with product set targeting.

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| productSetId | string | Yes | - | Product set ID this rule applies to (min 1 character) |
| daysOfWeek | integer[] | No | [] | Days of week (0=Sunday, 6=Saturday) |
| startMinute | integer | No | - | Start minute of day (0-1439) |
| endMinute | integer | No | - | End minute of day (0-1439) |
| customerSegmentIds | string[] | No | - | Target customer segment IDs |
| channel | enum | No | "ALL" | Target channel for rule |

### Pricing Channel Enum

| Value | Description |
|-------|-------------|
| ALL | Applies to all channels |
| DIRECT | Direct sales (in-person, phone) |
| ONLINE | Online orders (web, app) |
| PHONE | Phone orders |
| WALK_IN | Walk-in customers |

### Validation Rules

| Rule | Error Message |
|------|---------------|
| productSetId minimum 1 | Required validation |
| daysOfWeek values 0-6 | Valid day of week range |
| startMinute 0-1439 | Valid minute of day |
| endMinute 0-1439 | Valid minute of day |
| endMinute >= startMinute | "endMinute must be greater than or equal to startMinute" |

### Time Calculation

Minutes of day calculation:
- `startMinute: 0` = 00:00 (midnight)
- `startMinute: 540` = 09:00 (9 AM)
- `startMinute: 720` = 12:00 (noon)
- `startMinute: 1020` = 17:00 (5 PM)
- `endMinute: 1439` = 23:59 (end of day)

Formula: `minutes = (hours * 60) + minutes`

### Example Conditions

**All-Day Sale:**
```json
{
  "productSetId": "summer_collection_id",
  "channel": "ALL",
  "daysOfWeek": [0, 1, 2, 3, 4, 5, 6],
  "startMinute": 0,
  "endMinute": 1439
}
```

**Weekday Online Sale (9 AM - 6 PM):**
```json
{
  "productSetId": "clearance_items_id",
  "channel": "ONLINE",
  "daysOfWeek": [1, 2, 3, 4, 5],
  "startMinute": 540,
  "endMinute": 1080
}
```

**VIP Customer Discount:**
```json
{
  "productSetId": "premium_products_id",
  "channel": "ALL",
  "customerSegmentIds": ["segment_vip_id", "segment_gold_id"]
}
```

**Weekend Flash Sale:**
```json
{
  "productSetId": "featured_products_id",
  "channel": "ALL",
  "daysOfWeek": [0, 6],
  "startMinute": 600,
  "endMinute": 1200
}
```

---

## Display Order Placement

Create (and update) payloads accept an optional `placement` that positions the rule among its siblings.

### Schema Definition

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| placementIntent.mode | enum | Yes | `BEGINNING`, `END`, `KEEP_CURRENT`, `BEFORE_ITEM`, `AFTER_ITEM`, `ABSOLUTE_INDEX` |
| anchorItemId | string \| null | No | Sibling rule ID; required for `BEFORE_ITEM` / `AFTER_ITEM`, otherwise omit or null |
| absoluteIndex | integer \| null | No | Zero-based index (non-negative); required for `ABSOLUTE_INDEX`, otherwise omit or null |

### Validation Rules

| Rule | Error Message |
|------|---------------|
| anchorItemId required for BEFORE_ITEM / AFTER_ITEM | "anchorItemId is required for BEFORE_ITEM and AFTER_ITEM" |
| anchorItemId null for other modes | "anchorItemId must be null unless mode is BEFORE_ITEM or AFTER_ITEM" |
| absoluteIndex required for ABSOLUTE_INDEX | "absoluteIndex is required for ABSOLUTE_INDEX" |
| absoluteIndex null for other modes | "absoluteIndex must be null unless mode is ABSOLUTE_INDEX" |

### Example

```json
{
  "placement": {
    "placementIntent": { "mode": "AFTER_ITEM" },
    "anchorItemId": "rule_summer_sale_id"
  }
}
```

---

## Catalog Draft State

Pricing rules may carry a pending change from a working draft. Responses expose only its state:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| state | enum | Yes | `CREATED` (created in the draft, not live until published), `UPDATED` (live; the draft holds pending content), `DELETED` (live; publishing deletes it) |

`draft` is read-only, `null` or absent when the rule has no pending change, and is never accepted on create or update.

```json
{ "draft": { "state": "UPDATED" } }
```

---

## Channel Mappings

### Pricing Rule Channel Mapping

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| businessIntegrationConfigurationId | string | Yes | Business integration configuration ID |
| businessIntegrationProvider | enum | Yes | Provider, e.g. `SHOPIFY`, `ETSY`, `SQUARE`, `ZOHO_COMMERCE`, `LIGHTSPEED`, `OTHER` |
| externalPricingRuleId | string | Yes | Rule ID in the external platform |

### Example

```json
{
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_shopify_main",
      "businessIntegrationProvider": "SHOPIFY",
      "externalPricingRuleId": "discount_abc123"
    },
    {
      "businessIntegrationConfigurationId": "bic_square_main",
      "businessIntegrationProvider": "SQUARE",
      "externalPricingRuleId": "promo_xyz789"
    }
  ]
}
```

---

## Filters

`ProductPricingRuleFilters` - filter options for listing product pricing rules.

| Field | Type | Description |
|-------|------|-------------|
| search | string | Text search across rule name |
| locationId | string | Filter by location |
| channel | enum | Filter by pricing channel (see [Pricing Channel Enum](#pricing-channel-enum)) |
| isActive | boolean | Filter by active status |

### Example

```json
{
  "isActive": true,
  "channel": "ONLINE"
}
```

---

## Relationships

```
┌─────────────────────────────────────────────────────────────────┐
│                  PRICING RULE STRUCTURE                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│   ┌──────────────────┐                                          │
│   │ProductPricingRule│                                          │
│   │                  │                                          │
│   │  - locationId ──────────▶ Location                          │
│   │  - discountId ──────────▶ Discount Rule                     │
│   │  - channelMappings ─────▶ Business Integration              │
│   │  - condition     │                                          │
│   └────────┬─────────┘                                          │
│            │                                                     │
│            │ contains                                            │
│            ▼                                                     │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │         ProductPricingRuleCondition                      │   │
│   │                                                          │   │
│   │  - productSetId ───────────▶ ProductSet                  │   │
│   │  - channel (ALL, DIRECT, ONLINE, PHONE, WALK_IN)        │   │
│   │  - customerSegmentIds[] ───▶ CustomerSegment[]           │   │
│   │  - daysOfWeek[]                                          │   │
│   │  - startMinute, endMinute                                │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│   Rule Application Logic:                                        │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │  1. Filter active rules                                  │   │
│   │  2. Filter by effectiveFrom/To date range               │   │
│   │  3. Match condition criteria:                            │   │
│   │     - Channel matches order channel                      │   │
│   │     - Customer in target segment                         │   │
│   │     - Current day/time matches                           │   │
│   │     - Products in productSetId                           │   │
│   │  4. Apply discount from discountId                       │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Usage Examples

### Summer Sale Promotion

```json
{
  "name": "Summer Sale - 20% Off",
  "discountId": "discount_20pct_id",
  "condition": {
    "productSetId": "summer_collection_id",
    "channel": "ALL",
    "daysOfWeek": [0, 1, 2, 3, 4, 5, 6]
  },
  "effectiveFrom": 1717200000000,
  "effectiveTo": 1725148800000,
  "isActive": true
}
```

### Flash Sale (Limited Hours)

```json
{
  "name": "Flash Sale - 12 Hour Special",
  "discountId": "discount_30pct_id",
  "condition": {
    "productSetId": "flash_sale_items_id",
    "channel": "ONLINE",
    "daysOfWeek": [5],
    "startMinute": 360,
    "endMinute": 1080
  },
  "effectiveFrom": 1699660800000,
  "effectiveTo": 1699747200000,
  "isActive": true
}
```

### VIP Member Discount

```json
{
  "name": "VIP Members - 15% Off Everything",
  "discountId": "discount_15pct_id",
  "condition": {
    "productSetId": "all_products_id",
    "channel": "ALL",
    "customerSegmentIds": ["segment_vip_id"]
  },
  "isActive": true
}
```

### Online-Only Discount

```json
{
  "name": "Online Exclusive - Free Shipping",
  "discountId": "discount_free_shipping_id",
  "condition": {
    "productSetId": "shippable_products_id",
    "channel": "ONLINE"
  },
  "isActive": true
}
```

### Weekend Special

```json
{
  "name": "Weekend Special - 10% Off",
  "discountId": "discount_10pct_id",
  "condition": {
    "productSetId": "featured_products_id",
    "channel": "ALL",
    "daysOfWeek": [0, 6],
    "startMinute": 0,
    "endMinute": 1439
  },
  "isActive": true
}
```

### Limited-Time Launch Promotion

```json
{
  "name": "New Product Launch - Early Bird Discount",
  "discountId": "discount_25pct_id",
  "condition": {
    "productSetId": "new_arrivals_id",
    "channel": "ALL"
  },
  "effectiveFrom": 1699833600000,
  "effectiveTo": 1700438400000,
  "isActive": true
}
```

### Deactivate a Rule (Update)

```json
{
  "id": "rule_summer_electronics",
  "isActive": false
}
```

---

## Best Practices

1. **Use effective dates for scheduled promotions** - Enables set-and-forget campaign management without manual activation. Timestamps are Unix milliseconds.

2. **Create product sets for targeting** - Group products into sets for precise rule targeting rather than individual products.

3. **Consider channel-specific pricing** - Online vs in-store pricing may differ; use channel conditions appropriately.

4. **Test rule combinations** - Ensure multiple active rules don't conflict or create unexpected discounts.

5. **Use clear rule names** - Clear names help staff understand which promotions are active.

6. **Use customer segments for loyalty programs** - Enables tiered pricing without complex logic.

7. **Set reasonable time windows** - Account for time zones when setting startMinute/endMinute.

8. **Maintain channel mappings** - Keep external platform rule IDs synchronized for consistent pricing.

9. **Monitor rule effectiveness** - Track which rules drive sales to optimize future promotions.

10. **Plan rule hierarchy** - Use `placement` to order rules and determine which take precedence when multiple rules match.
