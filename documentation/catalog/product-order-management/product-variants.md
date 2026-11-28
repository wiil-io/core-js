# Product Variants & Axes Domain

This document covers the Product Variants domain: variant axes, axis values, product variants, and their channel mappings.

## Table of Contents

1. [Overview](#overview)
2. [VariantAxis](#variantaxis)
3. [VariantAxisValue](#variantaxisvalue)
4. [ProductVariant](#productvariant)
5. [Channel Mappings](#channel-mappings)
6. [Query Filters](#query-filters)
7. [Relationships](#relationships)
8. [Usage Examples](#usage-examples)
9. [Best Practices](#best-practices)

---

## Overview

The Product Variants domain provides an axis-driven system for managing product variations:

- **VariantAxis** - Axis definitions shared across products (e.g., Size, Color, Material)
- **VariantAxisValue** - Individual values within an axis (e.g., Small, Medium, Large)
- **ProductVariant** - SKU-level variants with axis value selections, identifiers, inventory, and physical attributes

### Key Concepts

**Axes are shared:** Axes like "Size" or "Color" are defined once and reused across products. This keeps variant options consistent across the catalog. A [category](./product-items.md#productcategory) can list suggested axes in `defaultAxisIds`.

**Variants combine axis values:** Each `ProductVariant` maps axis IDs to selected value IDs in `axisValues` (e.g., `{ "axis_size": "val_l", "axis_color": "val_red" }`) and represents a unique SKU.

**Every product has at least one variant:** Products are created together with their variants (see [BusinessProduct](./product-items.md#businessproduct)), and SKU, barcode, stock, weight, and dimensions are set only on variants.

**Draft state:** Variant axes and variants carry the read-only `draft` field described in [Catalog Draft State](./product-items.md#catalog-draft-state).

---

## VariantAxis

Axis definition for product variants.

### Schema Definition

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| name | string | Yes | - | Axis name (e.g., "Size", "Color", "Material"; min 1 character) |
| type | [VariantAxisType](#axis-type-enum-variantaxistype) | Yes | - | Axis rendering type |
| values | [VariantAxisValue](#variantaxisvalue)[] | Yes | - | Available values for this axis (min 1) |
| isActive | boolean | No | true | Whether this axis is active and available for use |
| channelMappings | [VariantAxisChannelMapping](#variantaxischannelmapping)[] \| null | No | - | Per-integration external axis ID mappings |
| draft | [CatalogItemDraftStatus](./product-items.md#catalog-draft-state) \| null | No | - | Pending draft change state (read-only) |
| createdAt | number | No | auto-generated | Creation timestamp |
| updatedAt | number | No | auto-generated | Last update timestamp |

### Axis Type Enum (VariantAxisType)

| Value | Description | Use Case |
|-------|-------------|----------|
| swatch | Color swatch display | Color options with visual preview |
| text | Plain text display | Sizes, materials, text-based options |
| image | Image-based display | Pattern, style, or visual variations |
| numeric | Numeric value display | Storage capacity, memory size |

### Create Schema

Omits: `id`, `createdAt`, `updatedAt`, `draft`

### Update Schema

All create fields are optional; `id` is required. Omitted fields are left unchanged; no defaults are applied.

### Validation Rules

| Rule | Error Message |
|------|---------------|
| name minimum length 1 | Minimum length validation |
| type is a VariantAxisType value | Invalid enum value |
| values minimum 1 item | Minimum length validation |

### Example

```json
{
  "name": "Size",
  "type": "text",
  "values": [
    { "id": "val_xs", "label": "Extra Small (XS)", "sortOrder": 1 },
    { "id": "val_s", "label": "Small (S)", "sortOrder": 2 },
    { "id": "val_m", "label": "Medium (M)", "sortOrder": 3 },
    { "id": "val_l", "label": "Large (L)", "sortOrder": 4 },
    { "id": "val_xl", "label": "Extra Large (XL)", "sortOrder": 5 }
  ],
  "isActive": true,
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_shopify_main",
      "businessIntegrationProvider": "SHOPIFY",
      "externalAxisId": "opt_size"
    }
  ]
}
```

---

## VariantAxisValue

Individual value within a variant axis.

### Schema Definition

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | - | Axis value ID, used in `ProductVariant.axisValues` |
| label | string | Yes | - | Display label (e.g., "Small", "Red", "32GB"; min 1 character); should be unique within the axis |
| swatchColor | string \| null | No | - | Hex color code for `swatch` axes (e.g., "#FF0000") |
| imageId | string \| null | No | - | Image ID for `image` axes |
| numericValue | number \| null | No | - | Numeric value for `numeric` axes |
| sortOrder | integer | No | 0 | Display order within the axis (lower = first) |

### Example: Color Axis with Swatches

```json
{
  "name": "Color",
  "type": "swatch",
  "values": [
    { "id": "val_red", "label": "Red", "swatchColor": "#FF0000", "sortOrder": 1 },
    { "id": "val_blue", "label": "Blue", "swatchColor": "#0000FF", "sortOrder": 2 },
    { "id": "val_green", "label": "Green", "swatchColor": "#00FF00", "sortOrder": 3 },
    { "id": "val_black", "label": "Black", "swatchColor": "#000000", "sortOrder": 4 }
  ]
}
```

### Example: Storage Axis with Numeric Values

```json
{
  "name": "Storage",
  "type": "numeric",
  "values": [
    { "id": "val_128", "label": "128GB", "numericValue": 128, "sortOrder": 1 },
    { "id": "val_256", "label": "256GB", "numericValue": 256, "sortOrder": 2 },
    { "id": "val_512", "label": "512GB", "numericValue": 512, "sortOrder": 3 },
    { "id": "val_1tb", "label": "1TB", "numericValue": 1024, "sortOrder": 4 }
  ]
}
```

---

## ProductVariant

SKU-level variant with axis value selections. Identifiers, inventory, and physical attributes live on the variant; pricing can override the parent product.

### Schema Definition

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| productId | string | Yes | - | Parent product ID |
| axisValues | object (string → string) | Yes | - | Map of axis ID to selected value ID |
| sku | string \| null | No | - | Stock Keeping Unit identifier |
| barcode | string \| null | No | - | Barcode (EAN-13, UPC-A, etc.; format set by the product's `barcodeFormat`) |
| partNumber | string \| null | No | - | Manufacturer part number |
| globalTradeItemNumber | string \| null | No | - | Global Trade Item Number (GTIN) |
| price | number \| null | No | - | Variant price (>= 0); when absent the product's base `price` applies |
| cost | number \| null | No | - | Variant cost (>= 0) |
| compareAtPrice | number \| null | No | - | Compare-at price for sale display (>= 0) |
| stockQuantity | integer \| null | No | - | Variant stock quantity (>= 0) |
| lowStockThreshold | integer \| null | No | - | Variant low stock threshold (>= 0) |
| unitDefinitionId | string \| null | No | - | Inventory unit definition reference |
| inventoryUnit | [InventoryUnit](#inventory-unit-enum) \| null | No | - | Inventory unit for this variant |
| weight | number \| null | No | - | Weight for shipping calculations (> 0) |
| dimensions | [ProductVariantDimensions](#dimensions-object-productvariantdimensions) \| null | No | - | Dimensions for shipping cost estimation |
| imageId | string \| null | No | - | Primary variant image ID |
| imageIds | string[] \| null | No | - | Variant gallery image IDs |
| channelMappings | [ProductVariantChannelMapping](#productvariantchannelmapping)[] \| null | No | - | Per-integration external variant ID mappings |
| isActive | boolean | No | true | Whether the variant is available for sale |
| isDefault | boolean | No | false | Whether this is the default variant for the product |
| orderCount | integer \| null | No | - | Total orders for this variant, all time (>= 0, read-only) |
| recentOrderCount | integer \| null | No | - | Orders in the last 30 days (>= 0, read-only) |
| lastOrderedAt | integer \| null | No | - | Unix timestamp of the last order (> 0, read-only) |
| metadata | object \| null | No | - | Free-form key/value metadata |
| draft | [CatalogItemDraftStatus](./product-items.md#catalog-draft-state) \| null | No | - | Pending draft change state (read-only) |
| createdAt | number | No | auto-generated | Creation timestamp |
| updatedAt | number | No | auto-generated | Last update timestamp |

### Axis Values Object

The `axisValues` field is a map from axis ID to selected value ID:

```json
{
  "axisValues": {
    "axis_size": "val_l",
    "axis_color": "val_red"
  }
}
```

### Dimensions Object (ProductVariantDimensions)

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| length | number | Yes | - | Length (> 0) |
| width | number | Yes | - | Width (> 0) |
| height | number | Yes | - | Height (> 0) |
| unit | enum | No | "inches" | Measurement unit: `inches` or `cm` |

### Pricing Override

`price`, `cost`, and `compareAtPrice` exist on both the product and the variant. A variant without its own `price` (absent or `null`) uses the parent product's base `price`; set a variant `price` when it differs (e.g., larger sizes cost more).

SKU, barcode, stock, weight, and dimensions have no product-level counterpart: they are set per variant only.

### Inventory Unit Enum

| Value | Description |
|-------|-------------|
| each | Single item |
| pack | Small group/package (e.g., 6-pack) |
| box | Boxed items |
| case | Larger shipping case |
| dozen | 12 items |
| pair | Pair (shoes, gloves, etc.) |
| gram | Gram |
| lbs | Pounds |
| kg | Kilogram |
| ml | Milliliter |
| l | Liter |
| m | Meter |
| cm | Centimeter |
| rl | Roll |
| set | Set |
| other | Anything else |

### Create Schema

Omits: `id`, `createdAt`, `updatedAt`, `draft`, `orderCount`, `recentOrderCount`, `lastOrderedAt`

When variants are created together with their product (the `variants` array of the [BusinessProduct create schema](./product-items.md#businessproduct)), each entry also omits `productId`; the server assigns the parent link.

### Update Schema

All create fields are optional; `id` is required. Omitted fields are left unchanged; no defaults are applied.

### Validation Rules

| Rule | Error Message |
|------|---------------|
| productId required | Required validation |
| axisValues required (string-to-string map) | Required validation |
| price, cost, compareAtPrice >= 0 | Non-negative when provided |
| stockQuantity, lowStockThreshold are non-negative integers | Integer / non-negative when provided |
| weight > 0 | Positive when provided |
| dimensions length, width, height > 0 | Positive validation |
| dimensions unit is `inches` or `cm` | Invalid enum value |

### Create Example

```json
{
  "productId": "prod_tshirt",
  "axisValues": {
    "axis_size": "val_l",
    "axis_color": "val_blue"
  },
  "sku": "TSHIRT-L-BLU",
  "barcode": "012345678901",
  "price": 29.99,
  "cost": 12.00,
  "compareAtPrice": 34.99,
  "stockQuantity": 45,
  "lowStockThreshold": 10,
  "inventoryUnit": "each",
  "weight": 0.35,
  "dimensions": { "length": 30, "width": 20, "height": 2, "unit": "cm" },
  "imageId": "img_tshirt_blue_large",
  "isActive": true,
  "isDefault": false,
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_shopify_main",
      "businessIntegrationProvider": "SHOPIFY",
      "externalVariantId": "gid://shopify/ProductVariant/12345",
      "externalProductId": "gid://shopify/Product/67890",
      "externalInventoryItemId": "gid://shopify/InventoryItem/555"
    }
  ],
  "metadata": { "color": "blue" }
}
```

### Response Example

```json
{
  "id": "var_tshirt_l_blu",
  "productId": "prod_tshirt",
  "axisValues": { "axis_size": "val_l", "axis_color": "val_blue" },
  "sku": "TSHIRT-L-BLU",
  "barcode": "012345678901",
  "price": 29.99,
  "cost": 12.00,
  "compareAtPrice": 34.99,
  "stockQuantity": 45,
  "lowStockThreshold": 10,
  "inventoryUnit": "each",
  "weight": 0.35,
  "dimensions": { "length": 30, "width": 20, "height": 2, "unit": "cm" },
  "imageId": "img_tshirt_blue_large",
  "isActive": true,
  "isDefault": false,
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_shopify_main",
      "businessIntegrationProvider": "SHOPIFY",
      "externalVariantId": "gid://shopify/ProductVariant/12345",
      "externalProductId": "gid://shopify/Product/67890",
      "externalInventoryItemId": "gid://shopify/InventoryItem/555"
    }
  ],
  "orderCount": 0,
  "recentOrderCount": 0,
  "lastOrderedAt": null,
  "metadata": { "color": "blue" },
  "draft": { "state": "CREATED" },
  "createdAt": 1760000000000,
  "updatedAt": 1760000000000
}
```

---

## Channel Mappings

Channel mappings link a record to its ID on a connected business integration. Every mapping carries `businessIntegrationConfigurationId` (string, required) and `businessIntegrationProvider` (`BusinessIntegrationProvider` enum, required, e.g. `SHOPIFY`, `SQUARE`, `ETSY`, `OTHER`), plus the entity-specific external IDs. Category and product mappings are documented in [Product Items](./product-items.md#channel-mappings).

### VariantAxisChannelMapping

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| businessIntegrationConfigurationId | string | Yes | Business integration configuration ID |
| businessIntegrationProvider | enum | Yes | Business integration provider |
| externalAxisId | string | Yes | Axis (option) ID in the external platform |

### ProductVariantChannelMapping

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| businessIntegrationConfigurationId | string | Yes | Business integration configuration ID |
| businessIntegrationProvider | enum | Yes | Business integration provider |
| externalVariantId | string | Yes | Variant ID in the external platform |
| externalProductId | string \| null | No | Parent product ID in the external platform |
| externalInventoryItemId | string \| null | No | Inventory item ID in the external platform |

### Example

```json
{
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_shopify_main",
      "businessIntegrationProvider": "SHOPIFY",
      "externalVariantId": "gid://shopify/ProductVariant/12345",
      "externalProductId": "gid://shopify/Product/67890",
      "externalInventoryItemId": "gid://shopify/InventoryItem/555"
    },
    {
      "businessIntegrationConfigurationId": "bic_square_pos",
      "businessIntegrationProvider": "SQUARE",
      "externalVariantId": "SQ_VAR_0001",
      "externalProductId": null
    }
  ]
}
```

---

## Query Filters

core-js exports a filter interface for variant axes only. There is no filter interface for product variants in core-js.

### VariantAxisFilters

| Field | Type | Description |
|-------|------|-------------|
| search | string | Text search across axis name |
| type | [VariantAxisType](#axis-type-enum-variantaxistype) | Filter by axis type |
| isActive | boolean | Filter by active status |

---

## Relationships

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       VARIANT AXIS STRUCTURE                                  │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│   ┌─────────────────┐                                                        │
│   │   VariantAxis   │ (shared, reusable across products)                    │
│   │                 │                                                        │
│   │  - id           │                                                        │
│   │  - name: "Size" │                                                        │
│   │  - type: "text" │                                                        │
│   │  - values[]     │                                                        │
│   │    ├── XS       │                                                        │
│   │    ├── S        │                                                        │
│   │    ├── M        │                                                        │
│   │    ├── L        │                                                        │
│   │    └── XL       │                                                        │
│   │  - channelMappings[] ───▶ External Platforms                             │
│   └────────┬────────┘                                                        │
│            │                                                                  │
│            │ referenced by axis ID / value ID                                 │
│            ▼                                                                  │
│   ┌─────────────────┐                                                        │
│   │ ProductVariant  │ (SKU-level, unique axis value combination)             │
│   │                 │                                                        │
│   │  - productId ───────────▶ BusinessProduct (1:N, at least one)            │
│   │  - axisValues: {│                                                        │
│   │      axis_size: │──────────▶ VariantAxisValue (e.g., "L")                │
│   │      axis_color:│──────────▶ VariantAxisValue (e.g., "Red")              │
│   │    }            │                                                        │
│   │  - sku, barcode │                                                        │
│   │  - price        │ (absent/null = product base price)                     │
│   │  - stockQuantity│                                                        │
│   │  - weight, dimensions                                                    │
│   │  - channelMappings[] ───▶ External Platforms                             │
│   └─────────────────┘                                                        │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Usage Examples

### Create Size Axis

```json
{
  "name": "Size",
  "type": "text",
  "values": [
    { "id": "val_s", "label": "Small", "sortOrder": 1 },
    { "id": "val_m", "label": "Medium", "sortOrder": 2 },
    { "id": "val_l", "label": "Large", "sortOrder": 3 }
  ],
  "isActive": true
}
```

### Create Color Axis with Swatches

```json
{
  "name": "Color",
  "type": "swatch",
  "values": [
    { "id": "val_black", "label": "Black", "swatchColor": "#000000", "sortOrder": 1 },
    { "id": "val_white", "label": "White", "swatchColor": "#FFFFFF", "sortOrder": 2 },
    { "id": "val_navy", "label": "Navy", "swatchColor": "#001F3F", "sortOrder": 3 }
  ],
  "isActive": true
}
```

### Create Variants for Size × Color Combinations

Each object below is a standalone variant create payload for an existing product:

```json
[
  {
    "productId": "prod_polo_shirt",
    "axisValues": { "axis_size": "val_s", "axis_color": "val_black" },
    "sku": "POLO-S-BLK",
    "price": 39.99,
    "stockQuantity": 25,
    "isDefault": true
  },
  {
    "productId": "prod_polo_shirt",
    "axisValues": { "axis_size": "val_m", "axis_color": "val_black" },
    "sku": "POLO-M-BLK",
    "price": 39.99,
    "stockQuantity": 40
  },
  {
    "productId": "prod_polo_shirt",
    "axisValues": { "axis_size": "val_l", "axis_color": "val_black" },
    "sku": "POLO-L-BLK",
    "price": 42.99,
    "stockQuantity": 30
  },
  {
    "productId": "prod_polo_shirt",
    "axisValues": { "axis_size": "val_s", "axis_color": "val_navy" },
    "sku": "POLO-S-NAV",
    "price": 39.99,
    "stockQuantity": 20
  }
]
```

### Update Variant Stock

```json
{
  "id": "var_polo_s_blk",
  "stockQuantity": 5
}
```

### Filter Active Swatch Axes

A `VariantAxisFilters` value:

```json
{
  "type": "swatch",
  "isActive": true
}
```

---

## Best Practices

1. **Define axes once and reuse them** - Create shared axes like "Size" and "Color" once, then reference them from variants' `axisValues` and categories' `defaultAxisIds`.

2. **Use consistent value IDs** - Keep axis value IDs stable so `axisValues` mappings remain valid.

3. **Set sortOrder for values** - Ensure logical display order (e.g., XS → S → M → L → XL).

4. **Use appropriate axis types** - `swatch` for colors, `text` for sizes, `numeric` for storage/memory, `image` for patterns.

5. **Track inventory at variant level** - Each variant carries its own `stockQuantity`; the product's `trackInventory` decides whether it is enforced.

6. **Mark one variant as default** - Ensures predictable UI behavior when displaying products.

7. **Only set variant prices that differ** - Leave `price` unset to use the product's base price.

8. **Include a SKU for every variant** - Essential for inventory tracking and order fulfillment.

9. **Maintain channel mappings** - Keep external axis, variant, and inventory item IDs current for each business integration.
