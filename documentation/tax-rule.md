# Tax Rule Overview

This document provides comprehensive documentation for the Tax Rule system, covering tax configurations for order pricing including percentage and fixed amount taxes.

## Table of Contents

1. [Overview](#overview)
2. [TaxRule](#taxrule)
   - [Fields](#fields)
   - [Channel Mappings](#channel-mappings)
   - [Create Request](#create-request)
   - [Update Request](#update-request)
3. [Tax Calculation](#tax-calculation)
4. [Validation Rules](#validation-rules)
5. [Enums](#enums)
6. [Query Options](#query-options)
7. [Relationships](#relationships)
8. [Best Practices](#best-practices)
9. [Quick Reference](#quick-reference)

---

## Overview

The Tax Rule system manages tax configurations for order pricing. It provides:

- **Multiple tax types** supporting percentage and fixed amount taxes
- **Flexible scoping** for order-level, item-level, service-level, or delivery-level taxes
- **Catalog targeting** limiting eligibility to a catalog family (menu, product, service, or set)
- **Inclusive/exclusive pricing** supporting tax-inclusive and tax-exclusive models
- **Compound taxes** for taxes calculated on top of other taxes
- **Time-based validity** with effective date ranges
- **Priority-based application** for correct tax calculation order
- **Channel mappings** linking a rule to its tax IDs in external integration platforms

**Use Cases:**
- Sales tax configuration by jurisdiction
- VAT/GST tax setup for international commerce
- Catalog-specific tax rates (e.g., reduced rate for menu/food items)
- Location-specific tax rules
- Compound tax scenarios (e.g., provincial + federal)

See also: [Discount Rule Overview](./discount-rule.md).

---

## TaxRule

Defines tax configurations for orders (`TaxRuleSchema`).

### Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | - | Unique identifier for the tax rule |
| createdAt | number | No | - | Creation timestamp (Unix milliseconds) |
| updatedAt | number | No | - | Last modification timestamp (Unix milliseconds) |
| locationId | string \| null | No | - | Optional location restriction; null applies across the organization |
| name | string | Yes | - | Merchant-readable tax rule name (1-100 chars) |
| scope | [TaxScope](#taxscope) | No | `ORDER` | Transaction component to which the tax applies |
| rateType | [TaxRateType](#taxratetype) | No | `PERCENTAGE` | Whether `rateValue` is a percentage or fixed monetary amount |
| rateValue | number | Yes | - | Non-negative tax rate; percentage values cannot exceed 100 |
| currency | string | No | `USD` | ISO 4217 currency code used for fixed tax amounts (exactly 3 chars) |
| catalogScope | [TaxCatalogScope](#taxcatalogscope) | No | `ALL` | Catalog family eligible for this tax rule |
| externalTaxId | string | No | - | Legacy external tax identifier managed by integrations (not nullable) |
| isInclusive | boolean | No | `false` | Whether displayed prices already include this tax |
| priority | integer | No | `0` | Evaluation priority (non-negative); lower values are evaluated first |
| isCompound | boolean | No | `false` | Whether this tax is calculated on amounts that already include earlier taxes |
| effectiveFrom | integer \| null | No | - | Optional inclusive start timestamp in Unix milliseconds (non-negative) |
| effectiveTo | integer \| null | No | - | Optional inclusive end timestamp in Unix milliseconds (non-negative) |
| isActive | boolean | No | `true` | Whether the rule is eligible for evaluation |
| channelMappings | [TaxRuleChannelMapping](#channel-mappings)[] \| null | No | - | External tax rule ID mappings per integration channel |

> Fields with a default may be omitted from input; the parsed output always contains them with the default applied.

### Example

```json
{
  "id": "tax_abc123xyz",
  "createdAt": 1704000000000,
  "updatedAt": 1704000000000,
  "locationId": "loc_california",
  "name": "California State Sales Tax",
  "scope": "ORDER",
  "rateType": "PERCENTAGE",
  "rateValue": 7.25,
  "currency": "USD",
  "catalogScope": "ALL",
  "externalTaxId": "ext_ca_sales_tax",
  "isInclusive": false,
  "priority": 0,
  "isCompound": false,
  "effectiveFrom": 1704067200000,
  "effectiveTo": null,
  "isActive": true,
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_square_main",
      "businessIntegrationProvider": "SQUARE",
      "externalTaxId": "sq_tax_ca_state"
    }
  ]
}
```

### VAT Example (Inclusive)

```json
{
  "id": "tax_vat_uk",
  "locationId": "loc_uk",
  "name": "UK VAT Standard Rate",
  "scope": "ORDER",
  "rateType": "PERCENTAGE",
  "rateValue": 20,
  "currency": "GBP",
  "catalogScope": "ALL",
  "isInclusive": true,
  "priority": 0,
  "isCompound": false,
  "isActive": true
}
```

### Reduced Rate Catalog Tax Example

```json
{
  "id": "tax_food_reduced",
  "locationId": "loc_eu",
  "name": "Reduced VAT - Menu Items",
  "scope": "ITEM",
  "rateType": "PERCENTAGE",
  "rateValue": 5,
  "currency": "EUR",
  "catalogScope": "MENU",
  "isInclusive": true,
  "priority": 0,
  "isCompound": false,
  "isActive": true
}
```

### Compound Tax Example

```json
{
  "id": "tax_compound_001",
  "locationId": "loc_canada_qc",
  "name": "Quebec Provincial Sales Tax (QST)",
  "scope": "ORDER",
  "rateType": "PERCENTAGE",
  "rateValue": 9.975,
  "currency": "CAD",
  "catalogScope": "ALL",
  "isInclusive": false,
  "priority": 10,
  "isCompound": true,
  "isActive": true
}
```

### Channel Mappings

`channelMappings` links a tax rule to the tax IDs it has in external integration platforms, one entry per integration channel (`TaxRuleChannelMappingSchema`). The field is optional and nullable on the record; on update, `null` clears it.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| businessIntegrationConfigurationId | string | Yes | Business integration configuration ID for this mapping |
| businessIntegrationProvider | BusinessIntegrationProvider | Yes | Business integration provider for this mapping |
| externalTaxId | string | Yes | External tax rule ID for this specific channel |

`BusinessIntegrationProvider` values: `SQUARE`, `TOAST`, `CLOVER`, `HUBSPOT`, `HIGHLEVEL`, `SALESFORCE`, `SHOPIFY`, `ETSY`, `ZOHO`, `ZOHO_BOOKINGS`, `ZOHO_COMMERCE`, `LIGHTSPEED`, `MEWS`, `CLOUDBEDS`, `STRIPE`, `STRIPE_CONNECT`, `OPENTABLE`, `UBER_EATS`, `WOLT`, `BOLT_FOOD`, `DOORDASH`, `ZEN_PLANNER`, `QUICKBOOKS_ONLINE`, `XERO`, `EASYPOST`, `SHIPPO`, `UBER_DIRECT`, `TERMINAL_AFRICA`, `CHOWDECK`, `DOORDASH_DRIVE`, `OTHER`.

The top-level `externalTaxId` field is a legacy single external identifier; `channelMappings` holds per-channel IDs.

```json
{
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_square_main",
      "businessIntegrationProvider": "SQUARE",
      "externalTaxId": "sq_tax_ca_state"
    },
    {
      "businessIntegrationConfigurationId": "bic_shopify_store",
      "businessIntegrationProvider": "SHOPIFY",
      "externalTaxId": "shopify_tax_ca_state"
    }
  ]
}
```

### Create Request

`CreateTaxRuleSchema` accepts every [TaxRule field](#fields) except `id`, `createdAt`, and `updatedAt`, with the same types, defaults, and constraints, plus an optional `placement` block:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| placement | CreateDisplayOrderPlacement | No | Optional placement for display ordering |

`placement` fields:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| placementIntent.mode | `BEGINNING` \| `END` \| `KEEP_CURRENT` \| `BEFORE_ITEM` \| `AFTER_ITEM` \| `ABSOLUTE_INDEX` | Yes | Positioning mode |
| anchorItemId | string \| null | No | Anchor item for relative positioning; required for `BEFORE_ITEM` / `AFTER_ITEM`, must be null or omitted otherwise |
| absoluteIndex | integer \| null | No | Non-negative index for `ABSOLUTE_INDEX` mode; must be null or omitted otherwise |

Only `name` and `rateValue` are required. Omitted defaulted fields (`scope`, `rateType`, `currency`, `catalogScope`, `isInclusive`, `priority`, `isCompound`, `isActive`) receive their defaults.

`CreateTaxRuleSchema` applies the [validation rules](#validation-rules): a `PERCENTAGE` rate cannot exceed 100, and `effectiveTo` cannot precede `effectiveFrom` when both are set.

#### Create Request Example

```json
{
  "locationId": "loc_new_york",
  "name": "New York State Sales Tax",
  "scope": "ORDER",
  "rateType": "PERCENTAGE",
  "rateValue": 8.875,
  "isInclusive": false,
  "priority": 0,
  "isCompound": false,
  "isActive": true,
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_square_main",
      "businessIntegrationProvider": "SQUARE",
      "externalTaxId": "sq_tax_ny_state"
    }
  ],
  "placement": {
    "placementIntent": { "mode": "END" }
  }
}
```

### Update Request

`UpdateTaxRuleSchema` is a partial update:

- **`id`** (string) is required: the unique identifier of the tax rule to update.
- **Every other field is optional**, and **no defaults are applied**: an omitted field stays absent from the parsed payload, so it is left unchanged.
- **Defaulted fields** (`scope`, `rateType`, `currency`, `catalogScope`, `isInclusive`, `priority`, `isCompound`, `isActive`) accept a value but **not `null`**.
- **Nullable fields** (`locationId`, `effectiveFrom`, `effectiveTo`, `channelMappings`) accept `null` to clear the stored value.
- `name`, `rateValue`, and `externalTaxId` accept a value but not `null`.
- **`placement` is accepted on update**, with the same shape as on create.
- The [validation rules](#validation-rules) are not applied to the update payload, which carries only the changed fields; the service checks them against the stored rule with the change applied.

#### Update Request Example

```json
{
  "id": "tax_abc123xyz",
  "rateValue": 7.5,
  "effectiveTo": null,
  "channelMappings": null,
  "placement": {
    "placementIntent": { "mode": "BEFORE_ITEM" },
    "anchorItemId": "tax_vat_uk"
  }
}
```

---

## Tax Calculation

### Application Order

```
┌─────────────────────────────────────────────────────────────────────┐
│                      TAX APPLICATION ORDER                           │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   1. Filter Active Taxes                                            │
│      - isActive = true                                              │
│      - Current time within effectiveFrom/effectiveTo                │
│      - Matches location (if locationId specified)                   │
│      - Matches catalogScope for the item's catalog family           │
│                                                                      │
│   2. Sort by Priority                                               │
│      - Lower priority values are evaluated first                    │
│      - Affects compound tax calculations                            │
│                                                                      │
│   3. Calculate Non-Compound Taxes                                   │
│      - isCompound = false                                           │
│      - Calculate on base amount (subtotal)                          │
│                                                                      │
│   4. Calculate Compound Taxes                                       │
│      - isCompound = true                                            │
│      - Calculate on (subtotal + non-compound taxes)                 │
│                                                                      │
│   5. Sum All Tax Amounts                                            │
│      - Total tax = sum of all individual taxes                      │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Calculation by Type

```
┌─────────────────────────────────────────────────────────────────────┐
│                      TAX CALCULATION                                 │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   PERCENTAGE TAX (Exclusive)                                        │
│   ┌─────────────────────────────────────────────────────────────┐  │
│   │ taxAmount = applicableAmount × (rateValue / 100)             │  │
│   │                                                              │  │
│   │ Example: 8% tax on $100 order                                │  │
│   │ taxAmount = $100 × 0.08 = $8                                │  │
│   │ Total = $100 + $8 = $108                                    │  │
│   └─────────────────────────────────────────────────────────────┘  │
│                                                                      │
│   PERCENTAGE TAX (Inclusive)                                        │
│   ┌─────────────────────────────────────────────────────────────┐  │
│   │ taxAmount = displayPrice - (displayPrice / (1 + rate/100))   │  │
│   │                                                              │  │
│   │ Example: 20% VAT inclusive on £120 displayed price          │  │
│   │ netAmount = £120 / 1.20 = £100                              │  │
│   │ taxAmount = £120 - £100 = £20                               │  │
│   │ Total displayed = £120 (tax already included)               │  │
│   └─────────────────────────────────────────────────────────────┘  │
│                                                                      │
│   FIXED TAX                                                         │
│   ┌─────────────────────────────────────────────────────────────┐  │
│   │ taxAmount = rateValue (per applicable unit)                  │  │
│   │                                                              │  │
│   │ Example: $2.50 fixed tax per order                          │  │
│   │ taxAmount = $2.50                                           │  │
│   └─────────────────────────────────────────────────────────────┘  │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Compound Tax Behavior

```
┌─────────────────────────────────────────────────────────────────────┐
│                    COMPOUND TAX CALCULATION                          │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   NON-COMPOUND (isCompound = false)                                 │
│   ┌─────────────────────────────────────────────────────────────┐  │
│   │ Order Subtotal: $100                                         │  │
│   │                                                              │  │
│   │ Federal Tax (5%): $100 × 0.05 = $5.00                       │  │
│   │ State Tax (8%):   $100 × 0.08 = $8.00                       │  │
│   │                                                              │  │
│   │ Total Tax: $5.00 + $8.00 = $13.00                           │  │
│   │ Order Total: $100 + $13.00 = $113.00                        │  │
│   └─────────────────────────────────────────────────────────────┘  │
│                                                                      │
│   COMPOUND (isCompound = true for State Tax)                        │
│   ┌─────────────────────────────────────────────────────────────┐  │
│   │ Order Subtotal: $100                                         │  │
│   │                                                              │  │
│   │ Federal Tax (5%, priority 0): $100 × 0.05 = $5.00           │  │
│   │ State Tax (8%, compound, priority 10):                       │  │
│   │   Base = $100 + $5.00 = $105.00                             │  │
│   │   Tax = $105.00 × 0.08 = $8.40                              │  │
│   │                                                              │  │
│   │ Total Tax: $5.00 + $8.40 = $13.40                           │  │
│   │ Order Total: $100 + $13.40 = $113.40                        │  │
│   └─────────────────────────────────────────────────────────────┘  │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Inclusive vs Exclusive

```
┌─────────────────────────────────────────────────────────────────────┐
│                    INCLUSIVE VS EXCLUSIVE TAX                        │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   EXCLUSIVE (isInclusive = false) - Common in US                    │
│   ┌─────────────────────────────────────────────────────────────┐  │
│   │ Product Price:  $100.00                                      │  │
│   │ Sales Tax (8%): + $8.00                                      │  │
│   │ ─────────────────────────                                    │  │
│   │ Customer Pays:  $108.00                                      │  │
│   │                                                              │  │
│   │ Tax is ADDED to the displayed price                         │  │
│   └─────────────────────────────────────────────────────────────┘  │
│                                                                      │
│   INCLUSIVE (isInclusive = true) - Common in EU (VAT)               │
│   ┌─────────────────────────────────────────────────────────────┐  │
│   │ Product Price:  £120.00 (displayed, tax included)            │  │
│   │ Net Price:      £100.00                                      │  │
│   │ VAT (20%):      £20.00 (already in price)                    │  │
│   │ ─────────────────────────                                    │  │
│   │ Customer Pays:  £120.00                                      │  │
│   │                                                              │  │
│   │ Tax is INCLUDED in the displayed price                      │  │
│   └─────────────────────────────────────────────────────────────┘  │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Validation Rules

`TaxRuleSchema` and `CreateTaxRuleSchema` include built-in refinements:

### Percentage Value Limit

```json
{
  "rule": "percentage_rate_limit",
  "when": {
    "rateType": "PERCENTAGE",
    "rateValue": { "greaterThan": 100 }
  },
  "error": "rateValue cannot exceed 100 for percentage taxes"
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

> **Note:** Zod 4 drops object-level refinements on `.omit()` and `.partial()`, so core-js applies these two checks explicitly to `TaxRuleSchema` and `CreateTaxRuleSchema`. `UpdateTaxRuleSchema` does not apply them, because an update carries only the fields it changes (for example `effectiveTo` without `effectiveFrom`); the service checks the stored rule with the change applied. The date range check runs only when both `effectiveFrom` and `effectiveTo` are non-null.

### Field Constraints

| Field | Constraint |
|-------|------------|
| name | 1-100 characters |
| currency | Exactly 3 characters (ISO 4217) |
| rateValue | Non-negative number; at most 100 when `rateType` is `PERCENTAGE` |
| priority | Non-negative integer |
| effectiveFrom | Non-negative integer or null |
| effectiveTo | Non-negative integer or null; not before `effectiveFrom` |

---

## Enums

Enum values are sent on the wire exactly as shown (upper case).

### TaxScope

| Value | Description |
|-------|-------------|
| ORDER | Applied to entire order subtotal |
| ITEM | Applied to specific item(s) |
| SERVICE | Applied to service charges |
| DELIVERY | Applied to the delivery amount |

### TaxRateType

| Value | Description |
|-------|-------------|
| PERCENTAGE | Percentage of applicable amount |
| FIXED | Fixed currency amount |

### TaxCatalogScope

| Value | Description |
|-------|-------------|
| ALL | All catalog families |
| ROOM | Room catalog items |
| RENTAL | Rental catalog items |
| MENU | Menu catalog items |
| PRODUCT | Product catalog items |
| SERVICE | Service catalog items |
| SET | Set catalog items |
| MEMBERSHIP | Membership plans |

---

## Query Options

core-js defines a filter interface for tax rule queries (`TaxRuleFilters`); it does not define sorting or pagination types.

### Filters

| Field | Type | Description |
|-------|------|-------------|
| search | string | Text search across tax name |
| locationId | string | Filter by business location ID |
| scope | [TaxScope](#taxscope) | Filter by tax scope |
| rateType | [TaxRateType](#taxratetype) | Filter by tax rate type |
| catalogScope | [TaxCatalogScope](#taxcatalogscope) | Filter by catalog scope |
| isInclusive | boolean | Filter by inclusive status |
| isActive | boolean | Filter by active status |

All filter fields are optional.

### Query Example

```json
{
  "isActive": true,
  "scope": "ORDER",
  "rateType": "PERCENTAGE"
}
```

---

## Relationships

```
┌─────────────────────────────────────────────────────────────────────┐
│                      TAX RULE RELATIONSHIPS                          │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   ┌──────────────────┐         ┌──────────────────────────┐        │
│   │     Location     │         │   Business Integration   │        │
│   │   (optional)     │         │      Configuration       │        │
│   └────────┬─────────┘         └────────────┬─────────────┘        │
│            │ N:1                            │ channelMappings[]    │
│            ▼                                ▼                      │
│   ┌──────────────────┐         ┌──────────────────────────┐        │
│   │     TaxRule      │         │   DisplayOrder Placement │        │
│   │                  │         │        (optional)        │        │
│   │  - name          │────────►│                          │        │
│   │  - scope         │  has    │  - placementIntent.mode  │        │
│   │  - rateType      │         │  - anchorItemId          │        │
│   │  - rateValue     │         │  - absoluteIndex         │        │
│   │  - isInclusive   │         └──────────────────────────┘        │
│   │  - isCompound    │                                              │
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
│   │  - appliedTaxes[]        │                                      │
│   │  - totalTaxAmount        │                                      │
│   │  - total                 │                                      │
│   └──────────────────────────┘                                      │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Key Relationships

| From | To | Relationship | Description |
|------|----|--------------|-------------|
| TaxRule | Location | N:1 | Optional location-specific tax (`locationId`) |
| TaxRule | Business integration configuration | N:N | Per-channel external IDs via `channelMappings` |
| TaxRule | DisplayOrderPlacement | 1:1 | Optional UI display ordering (create and update) |
| TaxRule | Order pricing | N:N | Taxes applied to orders are captured as `AppliedTax` entries in `appliedTaxes[]`, referencing the rule via `taxRuleId` |

---

## Best Practices

### Tax Configuration

1. **Set correct priorities** - Use priority to control tax calculation order. Lower priority values are evaluated first, which affects compound tax calculations.

2. **Understand inclusive vs exclusive** - Choose isInclusive based on regional requirements. EU typically uses inclusive (VAT), US typically uses exclusive (sales tax).

3. **Configure compound taxes correctly** - Set isCompound=true only when taxes should be calculated on top of other taxes (e.g., certain provincial taxes).

4. **Use effective dates** - Set effectiveFrom and effectiveTo when tax rates change to ensure historical accuracy.

### Location Management

5. **Create location-specific rules** - Different jurisdictions have different tax rates. Create separate rules for each location.

6. **Track external IDs per channel** - Use channelMappings to correlate a rule with its tax ID in each integration channel; externalTaxId is a legacy single identifier.

7. **Handle nexus requirements** - Create tax rules for all jurisdictions where you have tax nexus obligations.

### Catalog Taxation

8. **Use catalogScope appropriately** - Use catalogScope to apply different tax rates to different catalog families (e.g., MENU vs. PRODUCT).

9. **Configure reduced rates** - Some jurisdictions have reduced rates for essentials. Create catalog-specific rules for these.

10. **Handle tax exemptions** - Use a 0% rate rule for tax-exempt catalog families rather than skipping tax calculation.

### Maintenance

11. **Deactivate rather than delete** - Set isActive=false instead of deleting for historical tracking and audit purposes.

12. **Update for rate changes** - When tax rates change, create new rules with effectiveFrom dates rather than modifying existing rules.

13. **Audit regularly** - Tax compliance requirements change. Review tax rules periodically.

14. **Send only changed fields on update** - Update payloads apply no defaults; send `null` only for nullable fields you intend to clear.

---

## Quick Reference

### Common Tax Rates

| Region | Tax Type | Typical Rate | Inclusive |
|--------|----------|--------------|-----------|
| US (State) | Sales Tax | 4-10% | No |
| UK | VAT | 20% | Yes |
| EU | VAT | 17-27% | Yes |
| Canada | GST | 5% | No |
| Canada | PST/HST | 0-15% | No |
| Australia | GST | 10% | Yes |

### Tax Scenarios

| Scenario | Configuration |
|----------|---------------|
| US Sales Tax | rateType: PERCENTAGE, isInclusive: false, isCompound: false |
| EU VAT | rateType: PERCENTAGE, isInclusive: true, isCompound: false |
| Canada GST+PST | Two rules: GST (priority 0), PST compound (priority 10, isCompound: true) |
| Reduced Food Rate | scope: ITEM, catalogScope: MENU, lower rateValue |
| Fixed Per-Order Fee | rateType: FIXED, scope: ORDER |
| Delivery Tax | scope: DELIVERY |
