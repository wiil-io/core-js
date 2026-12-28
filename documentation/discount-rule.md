# Discount Rule Overview

This document provides comprehensive documentation for the Discount Rule system, covering discount configurations for order pricing including percentage and fixed amount discounts.

## Table of Contents

1. [Overview](#overview)
2. [DiscountRule](#discountrule)
   - [Fields](#fields)
   - [Channel Mappings](#channel-mappings)
   - [Create Request](#create-request)
   - [Update Request](#update-request)
3. [Discount Calculation](#discount-calculation)
4. [Validation Rules](#validation-rules)
5. [Enums](#enums)
6. [Query Options](#query-options)
7. [Relationships](#relationships)
8. [Best Practices](#best-practices)
9. [Quick Reference](#quick-reference)

---

## Overview

The Discount Rule system manages discount configurations for order pricing. It provides:

- **Multiple discount types** supporting percentage and fixed amount discounts
- **Flexible scoping** for order-level, item-level, shipping-level, or set-level discounts
- **Catalog targeting** limiting eligibility to a catalog family (menu, product, service, or set)
- **Promo code support** with usage limits
- **Customer targeting** with segments and first-order restrictions
- **Time-based validity** with effective date ranges
- **Stackable discounts** with priority-based evaluation order
- **Channel mappings** linking a rule to its discount IDs in external integration platforms

**Use Cases:**
- Promotional campaigns with percentage discounts
- Fixed amount coupons for customer acquisition
- Catalog-specific sales events
- First-order customer incentives
- Loyalty program rewards

See also: [Tax Rule Overview](./tax-rule.md).

---

## DiscountRule

Defines discount configurations for orders (`DiscountRuleSchema`).

### Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | - | Unique identifier for the discount rule |
| createdAt | number | No | - | Creation timestamp (Unix milliseconds) |
| updatedAt | number | No | - | Last modification timestamp (Unix milliseconds) |
| locationId | string \| null | No | - | Optional location restriction; null applies across the organization |
| name | string | Yes | - | Merchant-readable discount rule name (1-100 chars) |
| code | string | No | - | Optional customer- or merchant-entered discount code |
| scope | [DiscountScope](#discountscope) | No | `ORDER` | Transaction component to which the discount applies |
| type | [DiscountType](#discounttype) | No | `PERCENTAGE` | Whether `value` is a percentage or fixed monetary amount |
| value | number | Yes | - | Non-negative discount value; percentage values cannot exceed 100 |
| currency | string | No | `USD` | ISO 4217 currency code used for fixed discounts (exactly 3 chars) |
| catalogScope | [DiscountCatalogScope](#discountcatalogscope) | No | `ALL` | Catalog family eligible for this discount |
| externalDiscountId | string \| null | No | - | Legacy external discount identifier managed by integrations |
| minSubtotal | number \| null | No | - | Minimum qualifying subtotal (non-negative); null means no minimum |
| customerSegment | string \| null | No | - | Optional customer segment required to qualify |
| firstOrderOnly | boolean | No | `false` | Whether only a customer's first order qualifies |
| maxUses | integer \| null | No | - | Optional organization-wide usage limit (positive integer) |
| maxUsesPerCustomer | integer \| null | No | - | Optional usage limit per customer (positive integer) |
| isStackable | boolean | No | `true` | Whether this discount may combine with other discounts |
| priority | integer | No | `0` | Evaluation priority (non-negative); lower values are evaluated first |
| effectiveFrom | integer \| null | No | - | Optional inclusive start timestamp in Unix milliseconds (non-negative) |
| effectiveTo | integer \| null | No | - | Optional inclusive end timestamp in Unix milliseconds (non-negative) |
| isActive | boolean | No | `true` | Whether the rule is eligible for evaluation |
| channelMappings | [DiscountRuleChannelMapping](#channel-mappings)[] \| null | No | - | External discount rule ID mappings per integration channel |

> Fields with a default may be omitted from input; the parsed output always contains them with the default applied.

### Example

```json
{
  "id": "disc_abc123xyz",
  "createdAt": 1717100000000,
  "updatedAt": 1717100000000,
  "locationId": "loc_downtown",
  "name": "Summer Sale 20% Off",
  "code": "SUMMER20",
  "scope": "ORDER",
  "type": "PERCENTAGE",
  "value": 20,
  "currency": "USD",
  "catalogScope": "ALL",
  "externalDiscountId": null,
  "minSubtotal": 50.00,
  "customerSegment": "loyalty_gold",
  "firstOrderOnly": false,
  "maxUses": 1000,
  "maxUsesPerCustomer": 3,
  "isStackable": false,
  "priority": 10,
  "effectiveFrom": 1717200000000,
  "effectiveTo": 1719878400000,
  "isActive": true,
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_square_main",
      "businessIntegrationProvider": "SQUARE",
      "externalDiscountId": "sq_disc_summer20"
    }
  ]
}
```

### Fixed Amount Discount Example

```json
{
  "id": "disc_fixed_001",
  "name": "$10 Off First Order",
  "code": "WELCOME10",
  "scope": "ORDER",
  "type": "FIXED",
  "value": 10.00,
  "currency": "USD",
  "catalogScope": "ALL",
  "minSubtotal": 25.00,
  "firstOrderOnly": true,
  "maxUsesPerCustomer": 1,
  "isStackable": true,
  "priority": 5,
  "isActive": true
}
```

### Catalog-Specific Discount Example

```json
{
  "id": "disc_cat_001",
  "locationId": "loc_main",
  "name": "Products 15% Off",
  "scope": "ITEM",
  "type": "PERCENTAGE",
  "value": 15,
  "currency": "USD",
  "catalogScope": "PRODUCT",
  "externalDiscountId": "ext_promo_products",
  "isStackable": true,
  "priority": 20,
  "effectiveFrom": 1717200000000,
  "effectiveTo": 1717804800000,
  "isActive": true
}
```

### Channel Mappings

`channelMappings` links a discount rule to the discount IDs it has in external integration platforms, one entry per integration channel (`DiscountRuleChannelMappingSchema`). The field is optional and nullable on the record; on update, `null` clears it.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| businessIntegrationConfigurationId | string | Yes | Business integration configuration ID for this mapping |
| businessIntegrationProvider | BusinessIntegrationProvider | Yes | Business integration provider for this mapping |
| externalDiscountId | string | Yes | External discount rule ID for this specific channel |

`BusinessIntegrationProvider` values: `SQUARE`, `TOAST`, `CLOVER`, `HUBSPOT`, `HIGHLEVEL`, `SALESFORCE`, `SHOPIFY`, `ETSY`, `ZOHO`, `ZOHO_BOOKINGS`, `ZOHO_COMMERCE`, `LIGHTSPEED`, `MEWS`, `CLOUDBEDS`, `STRIPE`, `STRIPE_CONNECT`, `OPENTABLE`, `UBER_EATS`, `WOLT`, `BOLT_FOOD`, `DOORDASH`, `ZEN_PLANNER`, `QUICKBOOKS_ONLINE`, `XERO`, `EASYPOST`, `SHIPPO`, `UBER_DIRECT`, `TERMINAL_AFRICA`, `CHOWDECK`, `DOORDASH_DRIVE`, `OTHER`.

The top-level `externalDiscountId` field is a legacy single external identifier; `channelMappings` holds per-channel IDs.

```json
{
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_square_main",
      "businessIntegrationProvider": "SQUARE",
      "externalDiscountId": "sq_disc_summer20"
    },
    {
      "businessIntegrationConfigurationId": "bic_shopify_store",
      "businessIntegrationProvider": "SHOPIFY",
      "externalDiscountId": "gid://shopify/DiscountCodeNode/1057371"
    }
  ]
}
```

### Create Request

`CreateDiscountRuleSchema` accepts every [DiscountRule field](#fields) except `id`, `createdAt`, and `updatedAt`, with the same types, defaults, and constraints, plus an optional `placement` block:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| placement | CreateDisplayOrderPlacement | No | Optional placement for display ordering (create only) |

`placement` fields:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| placementIntent.mode | `BEGINNING` \| `END` \| `KEEP_CURRENT` \| `BEFORE_ITEM` \| `AFTER_ITEM` \| `ABSOLUTE_INDEX` | Yes | Positioning mode |
| anchorItemId | string \| null | No | Anchor item for relative positioning; required for `BEFORE_ITEM` / `AFTER_ITEM`, must be null or omitted otherwise |
| absoluteIndex | integer \| null | No | Non-negative index for `ABSOLUTE_INDEX` mode; must be null or omitted otherwise |

Only `name` and `value` are required. Omitted defaulted fields (`scope`, `type`, `currency`, `catalogScope`, `firstOrderOnly`, `isStackable`, `priority`, `isActive`) receive their defaults.

#### Create Request Example

```json
{
  "name": "Black Friday 30% Off",
  "code": "BLACKFRIDAY30",
  "scope": "ORDER",
  "type": "PERCENTAGE",
  "value": 30,
  "minSubtotal": 100.00,
  "maxUses": 5000,
  "maxUsesPerCustomer": 1,
  "isStackable": false,
  "priority": 0,
  "effectiveFrom": 1732348800000,
  "effectiveTo": 1732521600000,
  "isActive": true,
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_square_main",
      "businessIntegrationProvider": "SQUARE",
      "externalDiscountId": "sq_disc_bf30"
    }
  ],
  "placement": {
    "placementIntent": { "mode": "BEGINNING" }
  }
}
```

### Update Request

`UpdateDiscountRuleSchema` is a partial update:

- **`id`** (string) is required: the unique identifier of the discount rule to update.
- **Every other field is optional**, and **no defaults are applied**: an omitted field stays absent from the parsed payload, so it is left unchanged.
- **Defaulted fields** (`scope`, `type`, `currency`, `catalogScope`, `firstOrderOnly`, `isStackable`, `priority`, `isActive`) accept a value but **not `null`**.
- **Nullable fields** (`locationId`, `externalDiscountId`, `minSubtotal`, `customerSegment`, `maxUses`, `maxUsesPerCustomer`, `effectiveFrom`, `effectiveTo`, `channelMappings`) accept `null` to clear the stored value.
- `name`, `code`, and `value` accept a value but not `null`.
- **`placement` is not part of the update schema**: display placement is set on create only, and a `placement` key sent on update is stripped.

#### Update Request Example

```json
{
  "id": "disc_abc123xyz",
  "value": 25,
  "customerSegment": null,
  "effectiveTo": null,
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_square_main",
      "businessIntegrationProvider": "SQUARE",
      "externalDiscountId": "sq_disc_summer25"
    }
  ]
}
```

---

## Discount Calculation

### Application Order

```
┌─────────────────────────────────────────────────────────────────────┐
│                    DISCOUNT APPLICATION ORDER                        │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   1. Filter Active Discounts                                        │
│      - isActive = true                                              │
│      - Current time within effectiveFrom/effectiveTo                │
│      - Usage limits not exceeded                                    │
│                                                                      │
│   2. Validate Eligibility                                           │
│      - Check minSubtotal requirement                                │
│      - Check customerSegment match                                  │
│      - Check firstOrderOnly restriction                             │
│      - Check maxUsesPerCustomer limit                               │
│      - Check catalogScope matches the item's catalog family         │
│                                                                      │
│   3. Sort by Priority                                               │
│      - Lower priority values are evaluated first                    │
│                                                                      │
│   4. Apply Discounts                                                │
│      - If isStackable = false, only one discount applies            │
│      - If isStackable = true, multiple discounts can stack          │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Calculation by Type

```
┌─────────────────────────────────────────────────────────────────────┐
│                    DISCOUNT CALCULATION                              │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   PERCENTAGE DISCOUNT                                               │
│   ┌─────────────────────────────────────────────────────────────┐  │
│   │ discountAmount = applicableAmount × (value / 100)            │  │
│   │                                                              │  │
│   │ Example: 20% off $150 order                                  │  │
│   │ discountAmount = $150 × 0.20 = $30                          │  │
│   └─────────────────────────────────────────────────────────────┘  │
│                                                                      │
│   FIXED DISCOUNT                                                    │
│   ┌─────────────────────────────────────────────────────────────┐  │
│   │ discountAmount = min(value, applicableAmount)                │  │
│   │                                                              │  │
│   │ Example: $10 off $150 order                                  │  │
│   │ discountAmount = min($10, $150) = $10                       │  │
│   └─────────────────────────────────────────────────────────────┘  │
│                                                                      │
│   SCOPE APPLICATION                                                 │
│   - ORDER: Applied to entire order subtotal                        │
│   - ITEM: Applied to specific item(s)                              │
│   - SHIPPING: Applied to the shipping amount                       │
│   - SET: Applied to a set                                          │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Stacking Behavior

```
┌─────────────────────────────────────────────────────────────────────┐
│                    STACKING BEHAVIOR                                 │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   NON-STACKABLE (isStackable = false)                               │
│   ┌─────────────────────────────────────────────────────────────┐  │
│   │ Order Subtotal: $100                                         │  │
│   │                                                              │  │
│   │ Discount A (priority 0): 20% off = $20                      │  │
│   │ Discount B (priority 5): $15 off = $15  ← NOT APPLIED       │  │
│   │                                                              │  │
│   │ Final: $100 - $20 = $80                                     │  │
│   └─────────────────────────────────────────────────────────────┘  │
│                                                                      │
│   STACKABLE (isStackable = true)                                    │
│   ┌─────────────────────────────────────────────────────────────┐  │
│   │ Order Subtotal: $100                                         │  │
│   │                                                              │  │
│   │ Discount A (priority 0): 20% off = $20                      │  │
│   │ Discount B (priority 5): $15 off = $15  ← APPLIED           │  │
│   │                                                              │  │
│   │ Final: $100 - $20 - $15 = $65                               │  │
│   └─────────────────────────────────────────────────────────────┘  │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Validation Rules

`DiscountRuleSchema` includes built-in refinements:

### Percentage Value Limit

```json
{
  "rule": "percentage_value_limit",
  "when": {
    "type": "PERCENTAGE",
    "value": { "greaterThan": 100 }
  },
  "error": "value cannot exceed 100 for percentage discounts"
}
```

### Date Range Validation

Checked only when both `effectiveFrom` and `effectiveTo` are non-null.

```json
{
  "rule": "effective_date_range",
  "when": {
    "effectiveFrom": { "notNull": true },
    "effectiveTo": { "notNull": true, "lessThanField": "effectiveFrom" }
  },
  "error": "effectiveTo must be greater than or equal to effectiveFrom"
}
```

> **Note:** These two refinements are defined on `DiscountRuleSchema`. `CreateDiscountRuleSchema` and `UpdateDiscountRuleSchema` are derived from it with `.omit()`, which in Zod 4 drops object-level refinements, so core-js does not apply these two checks when parsing create or update payloads. Clients should still respect them.

### Field Constraints

| Field | Constraint |
|-------|------------|
| name | 1-100 characters |
| currency | Exactly 3 characters (ISO 4217) |
| value | Non-negative number; at most 100 when `type` is `PERCENTAGE` |
| minSubtotal | Non-negative number or null |
| priority | Non-negative integer |
| maxUses | Positive integer or null |
| maxUsesPerCustomer | Positive integer or null |
| effectiveFrom | Non-negative integer or null |
| effectiveTo | Non-negative integer or null; not before `effectiveFrom` |

---

## Enums

Enum values are sent on the wire exactly as shown (upper case).

### DiscountScope

| Value | Description |
|-------|-------------|
| ORDER | Applied to entire order subtotal |
| ITEM | Applied to specific item(s) |
| SHIPPING | Applied to the shipping amount |
| SET | Applied to a set |

### DiscountType

| Value | Description |
|-------|-------------|
| PERCENTAGE | Percentage of applicable amount |
| FIXED | Fixed currency amount |

### DiscountCatalogScope

| Value | Description |
|-------|-------------|
| ALL | All catalog families |
| MENU | Menu catalog items |
| PRODUCT | Product catalog items |
| SERVICE | Service catalog items |
| SET | Set catalog items |

---

## Query Options

core-js defines a filter interface for discount rule queries (`DiscountRuleFilters`); it does not define sorting or pagination types.

### Filters

| Field | Type | Description |
|-------|------|-------------|
| search | string | Text search across discount name and code |
| locationId | string | Filter by business location ID |
| code | string | Filter by discount code |
| scope | [DiscountScope](#discountscope) | Filter by discount scope |
| type | [DiscountType](#discounttype) | Filter by discount type |
| catalogScope | [DiscountCatalogScope](#discountcatalogscope) | Filter by catalog scope |
| isStackable | boolean | Filter by stackable status |
| isActive | boolean | Filter by active status |

All filter fields are optional.

### Query Example

```json
{
  "isActive": true,
  "scope": "ORDER",
  "type": "PERCENTAGE"
}
```

---

## Relationships

```
┌─────────────────────────────────────────────────────────────────────┐
│                    DISCOUNT RULE RELATIONSHIPS                       │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   ┌──────────────────┐         ┌──────────────────────────┐        │
│   │     Location     │         │   Business Integration   │        │
│   │   (optional)     │         │      Configuration       │        │
│   └────────┬─────────┘         └────────────┬─────────────┘        │
│            │ N:1                            │ channelMappings[]    │
│            ▼                                ▼                      │
│   ┌──────────────────┐         ┌──────────────────────────┐        │
│   │   DiscountRule   │         │   DisplayOrder Placement │        │
│   │                  │         │   (create only, optional)│        │
│   │  - name          │────────►│                          │        │
│   │  - code          │  has    │  - placementIntent.mode  │        │
│   │  - scope         │         │  - anchorItemId          │        │
│   │  - type          │         │  - absoluteIndex         │        │
│   │  - value         │         └──────────────────────────┘        │
│   │  - priority      │                                              │
│   │  - channel-      │                                              │
│   │    Mappings[]    │                                              │
│   └────────┬─────────┘                                              │
│            │                                                         │
│            │ applied to                                              │
│            ▼                                                         │
│   ┌──────────────────────────┐                                      │
│   │      Order pricing       │                                      │
│   │                          │                                      │
│   │  - subtotal              │                                      │
│   │  - appliedDiscounts[]    │                                      │
│   │  - totalDiscountAmount   │                                      │
│   │  - total                 │                                      │
│   └──────────────────────────┘                                      │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Key Relationships

| From | To | Relationship | Description |
|------|----|--------------|-------------|
| DiscountRule | Location | N:1 | Optional location-specific discount (`locationId`) |
| DiscountRule | Business integration configuration | N:N | Per-channel external IDs via `channelMappings` |
| DiscountRule | DisplayOrderPlacement | 1:1 | Optional UI display ordering, set on create only |
| DiscountRule | Order pricing | N:N | Discounts applied to orders are captured as `AppliedDiscount` entries in `appliedDiscounts[]`, referencing the rule via `discountRuleId` |

---

## Best Practices

### Discount Configuration

1. **Set meaningful priorities** - Use priority to control the evaluation order. Lower priority values are evaluated first.

2. **Use minSubtotal wisely** - Set minimum subtotal requirements to protect margins on small orders.

3. **Configure usage limits** - Set maxUses and maxUsesPerCustomer to prevent abuse and control promotion costs.

4. **Plan effective dates** - Always set effectiveFrom and effectiveTo for time-limited promotions to ensure automatic expiration.

### Stacking Strategy

5. **Be intentional with stacking** - Set isStackable=false for major promotions to prevent excessive discounts.

6. **Layer stackable discounts** - Use priority to ensure stackable discounts apply in the correct order.

7. **Test discount combinations** - Verify that stackable discount combinations don't result in unexpected totals.

### Code Management

8. **Use unique codes** - Ensure promo codes are unique and memorable for marketing campaigns.

9. **Track external IDs per channel** - Use channelMappings to correlate a rule with its discount ID in each integration channel; externalDiscountId is a legacy single identifier.

10. **Segment effectively** - Use customerSegment to target discounts to specific customer groups.

### Maintenance

11. **Deactivate rather than delete** - Set isActive=false instead of deleting for historical tracking.

12. **Monitor usage** - Track usage against maxUses to know when promotions are exhausted.

13. **Review expired discounts** - Periodically review and clean up expired discounts.

14. **Send only changed fields on update** - Update payloads apply no defaults; send `null` only for nullable fields you intend to clear.

---

## Quick Reference

### Discount Types

| Type | Value Example | Result on $100 Order |
|------|---------------|----------------------|
| PERCENTAGE | 20 | $20 discount |
| FIXED | 15.00 | $15 discount |

### Common Patterns

| Use Case | Configuration |
|----------|---------------|
| Site-wide sale | scope: ORDER, isStackable: false |
| Promo code | code: "SAVE10", maxUsesPerCustomer: 1 |
| First order | firstOrderOnly: true, maxUsesPerCustomer: 1 |
| Product catalog sale | scope: ITEM, catalogScope: PRODUCT |
| Free/discounted shipping | scope: SHIPPING |
| VIP discount | customerSegment: "vip", isStackable: true |
