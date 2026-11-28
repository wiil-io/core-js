# Product Catalog Domain

This document covers the read-optimized product display schemas used to render products together with their variants.

## Table of Contents

1. [Overview](#overview)
2. [ProductVariantDisplay](#productvariantdisplay)
3. [ProductDisplay](#productdisplay)
4. [Relationships](#relationships)
5. [Usage Examples](#usage-examples)
6. [Best Practices](#best-practices)

---

## Overview

The Product Catalog domain provides two read-optimized, denormalized display schemas:

- **ProductVariantDisplay** - A [ProductVariant](./product-variants.md#productvariant) with its resolved `stockStatus`
- **ProductDisplay** - A [BusinessProduct](./product-items.md#businessproduct) with its variants (as `ProductVariantDisplay`), a computed `priceRange`, and `isVariantSelectable`

`ProductDisplay` is also the representation returned when a product is created (see [BusinessProduct create response](./product-items.md#create-response)).

### Key Features

- **Denormalized structure** - Product and variants in one object
- **Pre-computed price range** - Min/max price across active variants
- **Stock status resolution** - Availability status resolved per variant
- **Same base fields** - Every `BusinessProduct` and `ProductVariant` field (including `metadata` and the read-only `draft`) is present on the display schemas

---

## ProductVariantDisplay

Extended variant schema with resolved stock status for display.

### Schema Definition

Inherits all fields from [ProductVariant](./product-variants.md#productvariant) (`id`, `productId`, `axisValues`, `sku`, `price`, `stockQuantity`, `channelMappings`, `metadata`, `draft`, etc.) plus:

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| stockStatus | [StockStatus](#stock-status-enum) | Yes | - | Resolved stock status for this variant |

### Stock Status Enum

| Value | Description |
|-------|-------------|
| in_stock | Variant is available for purchase |
| low_stock | Variant stock is low |
| out_of_stock | Variant is out of stock |
| discontinued | Variant is discontinued |

`stockStatus` is resolved server-side from the product's inventory tracking setting (`trackInventory`) and the variant's current stock.

### Example

```json
{
  "id": "var_polo_l_blu",
  "productId": "prod_polo",
  "axisValues": {
    "axis_size": "val_l",
    "axis_color": "val_blue"
  },
  "sku": "POLO-L-BLU",
  "price": 42.99,
  "stockQuantity": 8,
  "lowStockThreshold": 10,
  "isActive": true,
  "isDefault": false,
  "metadata": null,
  "draft": null,
  "stockStatus": "low_stock"
}
```

---

## ProductDisplay

Extended product schema with variants and computed price range.

### Schema Definition

Inherits all fields from [BusinessProduct](./product-items.md#businessproduct) (`id`, `name`, `price`, `requiresAmount`, `categoryId`, `category`, `trackInventory`, `channelMappings`, `metadata`, `draft`, etc.) plus:

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| variants | [ProductVariantDisplay](#productvariantdisplay)[] | Yes | - | Product variants with resolved stock status (min 1) |
| priceRange | object \| null | No | - | Min/max price across active variants; null if no variants have pricing |
| isVariantSelectable | boolean | No | true | Whether the product requires variant selection in the UI; false for single-variant products |

### Price Range Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| min | number | Yes | Minimum price across all active variants (>= 0) |
| max | number | Yes | Maximum price across all active variants (>= 0) |

### Validation Rules

| Rule | Error Message |
|------|---------------|
| variants minimum 1 | "Every product must have at least one variant" |
| priceRange.min, priceRange.max >= 0 | Non-negative validation |

### Example

```json
{
  "id": "prod_polo",
  "name": "Classic Polo Shirt",
  "description": "Premium cotton polo shirt with embroidered logo",
  "price": 39.99,
  "skuPattern": "POLO-{size}-{color}",
  "categoryId": "cat_mens",
  "category": {
    "id": "cat_mens",
    "name": "Men's Clothing",
    "isDefault": false
  },
  "brand": "StyleCo",
  "requiresAmount": false,
  "trackInventory": true,
  "isActive": true,
  "displayOrder": 1,
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_shopify_main",
      "businessIntegrationProvider": "SHOPIFY",
      "externalProductId": "gid://shopify/Product/1001",
      "externalCategoryId": null
    }
  ],
  "metadata": { "vendor": "StyleCo Wholesale" },
  "draft": null,
  "variants": [
    {
      "id": "var_polo_s_blk",
      "productId": "prod_polo",
      "axisValues": { "axis_size": "val_s", "axis_color": "val_black" },
      "sku": "POLO-S-BLK",
      "price": 39.99,
      "stockQuantity": 25,
      "lowStockThreshold": 5,
      "isActive": true,
      "isDefault": true,
      "stockStatus": "in_stock"
    },
    {
      "id": "var_polo_m_blk",
      "productId": "prod_polo",
      "axisValues": { "axis_size": "val_m", "axis_color": "val_black" },
      "sku": "POLO-M-BLK",
      "price": null,
      "stockQuantity": 40,
      "lowStockThreshold": 5,
      "isActive": true,
      "isDefault": false,
      "stockStatus": "in_stock"
    },
    {
      "id": "var_polo_l_blk",
      "productId": "prod_polo",
      "axisValues": { "axis_size": "val_l", "axis_color": "val_black" },
      "sku": "POLO-L-BLK",
      "price": 42.99,
      "stockQuantity": 0,
      "lowStockThreshold": 5,
      "isActive": true,
      "isDefault": false,
      "channelMappings": [
        {
          "businessIntegrationConfigurationId": "bic_shopify_main",
          "businessIntegrationProvider": "SHOPIFY",
          "externalVariantId": "gid://shopify/ProductVariant/2003",
          "externalInventoryItemId": "gid://shopify/InventoryItem/3003"
        }
      ],
      "stockStatus": "out_of_stock"
    }
  ],
  "priceRange": {
    "min": 39.99,
    "max": 42.99
  },
  "isVariantSelectable": true
}
```

---

## Relationships

```
┌─────────────────────────────────────────────────────────────────┐
│                  PRODUCT DISPLAY STRUCTURE                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│   ProductDisplay                                                 │
│   ├── (BusinessProduct fields)                                   │
│   │   ├── id, name, description, price                           │
│   │   ├── categoryId, category (resolved ProductCategory)        │
│   │   ├── brand, trackInventory, isActive                        │
│   │   └── channelMappings, metadata, draft                       │
│   │                                                              │
│   ├── variants: ProductVariantDisplay[]  (min 1)                 │
│   │   ├── (ProductVariant fields)                                │
│   │   │   ├── productId, axisValues                              │
│   │   │   ├── sku, barcode, price                                │
│   │   │   ├── stockQuantity, lowStockThreshold                   │
│   │   │   └── weight, dimensions, channelMappings                │
│   │   └── stockStatus: in_stock | low_stock |                    │
│   │                    out_of_stock | discontinued               │
│   │                                                              │
│   ├── priceRange: { min, max } | null                            │
│   │                                                              │
│   └── isVariantSelectable: boolean                               │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Usage Examples

### Single-Variant Product

A product with one variant does not need a variant picker:

```json
{
  "id": "prod_gift_card_box",
  "name": "Gift Box",
  "price": 9.99,
  "requiresAmount": false,
  "categoryId": "cat_accessories",
  "trackInventory": false,
  "isActive": true,
  "variants": [
    {
      "id": "var_gift_box",
      "productId": "prod_gift_card_box",
      "axisValues": {},
      "sku": "GIFT-BOX",
      "isActive": true,
      "isDefault": true,
      "stockStatus": "in_stock"
    }
  ],
  "priceRange": { "min": 9.99, "max": 9.99 },
  "isVariantSelectable": false
}
```

### Price Display Logic

When displaying prices in the UI:

1. If `priceRange` is present and `priceRange.min === priceRange.max`: display a single price
2. If `priceRange` is present and `priceRange.min !== priceRange.max`: display a range (e.g., "$39.99 - $42.99")
3. If `priceRange` is null or absent: display the product's base `price`
4. For a selected variant: display its `price`, or the product's base `price` when the variant has none

### Stock Display Logic

```javascript
// Display stock status indicators
const getStockIndicator = (variant) => {
  switch (variant.stockStatus) {
    case "in_stock":
      return { text: "In Stock", color: "green" };
    case "low_stock":
      return { text: "Low Stock", color: "orange" };
    case "out_of_stock":
      return { text: "Out of Stock", color: "red" };
    case "discontinued":
      return { text: "Discontinued", color: "gray" };
  }
};
```

### Filtering Available Products

```javascript
// products: ProductDisplay[]
// Keep only active products with at least one purchasable variant
const availableProducts = products.filter(product =>
  product.isActive &&
  product.variants.some(v =>
    v.isActive &&
    v.stockStatus !== "out_of_stock" &&
    v.stockStatus !== "discontinued"
  )
);
```

---

## Best Practices

1. **Use `priceRange` for listings** - Show a price or range from `priceRange` in product lists; fall back to the base `price` when it is null.

2. **Rely on server-resolved `stockStatus`** - Use `stockStatus` for availability indicators instead of recomputing from `stockQuantity`.

3. **Respect `isVariantSelectable`** - Skip the variant picker for single-variant products and use the default variant.

4. **Sort by displayOrder** - Order products by `displayOrder` ascending within their category.

5. **Filter inactive items** - Hide products and variants where `isActive` is false.

6. **Handle unavailable variants gracefully** - Hide or disable `out_of_stock` and `discontinued` variants in the UI.

7. **Consider low_stock visibility** - Show "Low Stock" indicators to manage customer expectations.

8. **Cache display data** - The denormalized structure is well suited to caching.
