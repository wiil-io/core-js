# Product Items Domain

This document covers the Product Items domain: categories, products, attribute bindings and values, and channel mappings. Product variants and variant axes are documented in [Product Variants & Axes](./product-variants.md); the read-optimized product representation is documented in [Product Catalog](./product-catalog.md).

## Table of Contents

1. [Overview](#overview)
2. [Enums](#enums)
3. [Catalog Draft State](#catalog-draft-state)
4. [Attribute Bindings and Values](#attribute-bindings-and-values)
5. [ProductCategory](#productcategory)
6. [BusinessProduct](#businessproduct)
7. [Display Placement](#display-placement)
8. [Channel Mappings](#channel-mappings)
9. [Query Filters](#query-filters)
10. [Relationships](#relationships)
11. [Usage Examples](#usage-examples)
12. [Best Practices](#best-practices)

---

## Overview

The Product Items domain provides the foundational schemas for organizing and managing retail products:

- **ProductCategory** - Hierarchical groupings with attribute bindings, default axes, channel mappings, and business rules
- **BusinessProduct** - Individual products with pricing, classification, inventory settings, shipping, and tax configuration
- **CategoryAttributeBinding / ProductAttributeValue** - Building blocks that link categories and products to attribute definitions
- **Channel Mappings** - Links to external IDs on connected business integrations (e.g., Shopify, Square)

**SKU-level data lives on variants.** SKU, barcode, stock quantity, low-stock threshold, weight, and dimensions are set on each [ProductVariant](./product-variants.md#productvariant), not on the product. Every product has at least one variant.

### Key Features

- Nested category hierarchy with parent-child relationships
- Category-level attribute bindings and product-level attribute values
- Multi-channel synchronization through business integration channel mappings
- Product-level inventory settings (tracking flag, reorder point, lead time, supplier)
- Tax and shipping class integration
- Product tagging and search optimization
- Free-form `metadata` and read-only working-draft state (`draft`) on categories and products

---

## Enums

### CategoryLocationScope

Determines whether a category is inherited or local.

| Value | Description |
|-------|-------------|
| inherited | Category is inherited from parent organization |
| local | Category is local to specific location |

### BarcodeFormat

Supported barcode formats for variant barcodes.

| Value | Description |
|-------|-------------|
| UPC_A | 12-digit Universal Product Code |
| UPC_E | 8-digit compressed UPC |
| EAN_13 | 13-digit European Article Number |
| EAN_8 | 8-digit EAN |
| CODE_128 | High-density alphanumeric barcode |
| CODE_39 | Alphanumeric barcode |
| ITF_14 | Interleaved 2 of 5 for shipping |
| QR | Quick Response 2D code |

### CatalogItemDraftState

See [Catalog Draft State](#catalog-draft-state).

| Value | Description |
|-------|-------------|
| CREATED | The item was created in the draft and is not live until the draft is published |
| UPDATED | The item is live; the draft holds its pending content |
| DELETED | The item is live; publishing the draft deletes it |

---

## Catalog Draft State

Categories, products, variants, and variant axes (as well as product sets and pricing rules) may carry a pending change from a working draft. Responses expose only its state through the `draft` field (`CatalogItemDraftStatus`):

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| state | enum | Yes | `CREATED`, `UPDATED`, or `DELETED` (see [CatalogItemDraftState](#catalogitemdraftstate)) |

`draft` is read-only: it is `null` or absent when the item has no pending change, and it is omitted from the create and update schemas.

---

## Attribute Bindings and Values

These schemas reference attribute definitions by ID. The attribute definition records themselves are not part of core-js.

### CategoryAttributeBinding

Links a category to an attribute definition with category-specific settings.

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| attributeDefId | string | Yes | - | Attribute definition ID |
| required | boolean | No | false | Whether the attribute is required for products in this category |
| displayOrder | integer | No | 0 | Display order for this attribute in the category (lower = first) |

### ProductAttributeValue

Stores an attribute value on a product.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| attributeDefId | string | Yes | Attribute definition ID |
| value | string \| number \| boolean | Yes | Attribute value; its type should match the attribute definition |

---

## ProductCategory

Categories organize products into a hierarchical structure with support for attribute bindings, channel mappings, and business rules.

### Schema Definition

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| parentId | string \| null | No | - | Parent category ID for nested hierarchy; null for root categories |
| name | string | Yes | - | Category name; trimmed, at least 1 character after trimming |
| slug | string \| null | No | - | URL-friendly slug for SEO and deep linking (min 1 character when set) |
| description | string \| null | No | - | Category description |
| channelMappings | [ProductCategoryChannelMapping](#productcategorychannelmapping)[] \| null | No | - | Per-integration external category ID mappings |
| iconId | string \| null | No | - | Icon image ID for navigation menus |
| heroImageId | string \| null | No | - | Hero/banner image ID for landing pages |
| displayOrder | integer \| null | No | - | Display order in catalog (lower = first) |
| isDefault | boolean | No | false | Whether this is the default category for uncategorized products |
| attributeBindings | [CategoryAttributeBinding](#categoryattributebinding)[] \| null | No | - | Attribute bindings for products in this category |
| defaultAxisIds | string[] \| null | No | - | Default [variant axis](./product-variants.md#variantaxis) IDs (e.g., Size, Color) |
| defaultChannelIds | string[] \| null | No | - | Default channel IDs inherited by products in this category |
| taxClassId | string \| null | No | - | Tax class ID for products in this category |
| targetMargin | number \| null | No | - | Target profit margin, 0 to 1 |
| ageRestricted | boolean \| null | No | - | Whether products in this category are age-restricted |
| requireImage | boolean \| null | No | - | Whether products must have an image before publishing |
| locationScope | [CategoryLocationScope](#categorylocationscope) \| null | No | - | Location inheritance scope |
| metadata | object \| null | No | - | Free-form key/value metadata |
| draft | [CatalogItemDraftStatus](#catalog-draft-state) \| null | No | - | Pending draft change state (read-only) |
| createdAt | number | No | auto-generated | Creation timestamp |
| updatedAt | number | No | auto-generated | Last update timestamp |

### Create Schema

Omits: `id`, `createdAt`, `updatedAt`, `draft`

Adds: `placement` (optional, see [Display Placement](#display-placement)).

### Update Schema

All create fields are optional; `id` is required. Omitted fields are left unchanged; no defaults are applied. `placement` is also accepted.

### Validation Rules

| Rule | Error Message |
|------|---------------|
| name is trimmed and has minimum length 1 | "Category name is required" |
| slug minimum length 1 (when set) | Minimum length validation |
| targetMargin between 0 and 1 | Range validation |
| displayOrder is an integer | Integer validation |
| channelMappings use the business integration shape | Legacy `channelId` mappings are rejected |

### Create Example

```json
{
  "name": "Electronics",
  "slug": "electronics",
  "description": "Smartphones, laptops, and accessories",
  "parentId": null,
  "attributeBindings": [
    { "attributeDefId": "attr_voltage_id", "required": false, "displayOrder": 1 },
    { "attributeDefId": "attr_warranty_id", "required": true, "displayOrder": 2 }
  ],
  "defaultAxisIds": ["axis_color_id", "axis_storage_id"],
  "defaultChannelIds": ["channel_web_id"],
  "taxClassId": "tax_electronics_id",
  "targetMargin": 0.35,
  "ageRestricted": false,
  "requireImage": true,
  "placement": { "placementIntent": { "mode": "END" } },
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_shopify_main",
      "businessIntegrationProvider": "SHOPIFY",
      "externalCategoryId": "gid://shopify/Collection/123"
    }
  ],
  "metadata": { "importedFrom": "shopify" }
}
```

### Response Example

```json
{
  "id": "cat_electronics",
  "parentId": null,
  "name": "Electronics",
  "slug": "electronics",
  "description": "Smartphones, laptops, and accessories",
  "displayOrder": 3,
  "isDefault": false,
  "attributeBindings": [
    { "attributeDefId": "attr_voltage_id", "required": false, "displayOrder": 1 },
    { "attributeDefId": "attr_warranty_id", "required": true, "displayOrder": 2 }
  ],
  "defaultAxisIds": ["axis_color_id", "axis_storage_id"],
  "taxClassId": "tax_electronics_id",
  "targetMargin": 0.35,
  "ageRestricted": false,
  "requireImage": true,
  "locationScope": null,
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_shopify_main",
      "businessIntegrationProvider": "SHOPIFY",
      "externalCategoryId": "gid://shopify/Collection/123"
    }
  ],
  "metadata": { "importedFrom": "shopify" },
  "draft": { "state": "UPDATED" },
  "createdAt": 1760000000000,
  "updatedAt": 1760000000000
}
```

---

## BusinessProduct

Represents an individual product with details for ordering, inventory settings, shipping, tax, and multi-channel commerce. SKU, barcode, stock, and physical attributes are set on the product's [variants](./product-variants.md#productvariant).

### Schema Definition

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| channelMappings | [ProductChannelMapping](#productchannelmapping)[] \| null | No | - | Per-integration external product ID mappings |
| name | string | Yes | - | Product name (min 1 character) |
| description | string \| null | No | - | Detailed product description |
| imageUrl | string (URL) \| null | No | - | Primary image URL |
| imageUrls | string (URL)[] \| null | No | - | Product gallery image URLs |
| tags | string[] \| null | No | - | Product tags for search and filtering |
| price | number | Yes | - | Base price (>= 0); variants without their own price inherit it |
| cost | number \| null | No | - | Cost of goods for margin calculation (>= 0) |
| compareAtPrice | number \| null | No | - | Original price for sale/strikethrough display (>= 0) |
| skuPattern | string \| null | No | - | SKU template for generating variant SKUs (e.g., `PROD-{size}-{color}`) |
| barcodeFormat | [BarcodeFormat](#barcodeformat) \| null | No | - | Barcode format used for variant barcodes |
| isAlcoholic | boolean \| null | No | false | Whether the product is alcoholic (triggers age verification) |
| requiresAmount | boolean | No | false | The amount is entered at the time of sale: `price` stays 0 and the merchant confirms the amount on each order. Applies to the product as a whole, not per variant |
| categoryId | string | Yes | - | Category this product belongs to |
| category | [ProductCategory](#productcategory) \| null | No | - | Resolved category (read-only) |
| brand | string \| null | No | - | Brand or manufacturer name |
| brandId | string \| null | No | - | Brand ID |
| trackInventory | boolean | No | false | Whether inventory tracking is enabled; when true, variant stock quantities are enforced |
| stockedAt | integer \| null | No | - | Unix timestamp (seconds) when stock was last received or updated |
| reorderPoint | integer \| null | No | - | Inventory threshold that should trigger replenishment (>= 0) |
| leadTime | integer \| null | No | - | Supplier lead time in days (>= 0) |
| supplierId | string \| null | No | - | Preferred supplier ID |
| shippingClassId | string \| null | No | - | Shipping class ID |
| HSCode | string \| null | No | - | Harmonized System Code for customs |
| attributes | [ProductAttributeValue](#productattributevalue)[] \| null | No | - | Product attribute values |
| taxRuleIds | string[] \| null | No | - | Tax rule IDs (override category tax settings) |
| isActive | boolean | No | true | Whether the product is available for sale |
| displayOrder | integer \| null | No | - | Display order within its category |
| orderCount | integer \| null | No | - | Total orders, all time (>= 0, read-only) |
| recentOrderCount | integer \| null | No | - | Orders in the last 30 days (>= 0, read-only) |
| lastOrderedAt | integer \| null | No | - | Unix timestamp of the last order (> 0, read-only) |
| metadata | object \| null | No | - | Free-form key/value metadata |
| draft | [CatalogItemDraftStatus](#catalog-draft-state) \| null | No | - | Pending draft change state (read-only) |
| createdAt | number | No | auto-generated | Creation timestamp |
| updatedAt | number | No | auto-generated | Last update timestamp |

### Create Schema

Omits: `id`, `createdAt`, `updatedAt`, `category`, `draft`, `orderCount`, `recentOrderCount`, `lastOrderedAt`

`categoryId` remains required.

Adds:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| variants | array | Yes (min 1) | Variants to create with this product, each a [ProductVariant create payload](./product-variants.md#productvariant) without `productId`; the parent link is assigned by the server |
| axisBindings | [ProductAxisBindingInput](#productaxisbindinginput)[] \| null | No | Variant axes that apply to this product, each with its display order on the product. Accepted only at creation |
| placement | object | No | Position among the category's products (see [Display Placement](#display-placement)) |

#### ProductAxisBindingInput

Binds the product being created to an organization-level [variant axis](./product-variants.md#variantaxis).

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| axisId | string | Yes | - | Reference to `VariantAxis.id` |
| displayOrder | integer | No | 0 | Display order for this axis on the product; lower numbers appear first |

### Create Response

On success, product creation returns the [ProductDisplay](./product-catalog.md#productdisplay) representation: the persisted product with its created `variants` (each with a resolved `stockStatus`), the computed `priceRange`, and `isVariantSelectable`.

### Update Schema

All create fields except `variants` and `axisBindings` are optional; `id` is required. Omitted fields are left unchanged; no defaults are applied. Variants and axis bindings are accepted only at creation; variants are then managed through the product variant schemas, not through a product update. `placement` is also accepted.

### Validation Rules

| Rule | Error Message |
|------|---------------|
| name minimum length 1 | "Product name is required" |
| price, cost, compareAtPrice >= 0 | Non-negative validation |
| imageUrl / imageUrls are URLs | Invalid URL |
| reorderPoint, leadTime are non-negative integers | Integer / non-negative validation |
| categoryId required on create | Required validation |
| variants minimum length 1 (create) | "A product must have at least one variant" |
| axisBindings[].axisId required; displayOrder is an integer (create) | Required / integer validation |

### Create Example

```json
{
  "name": "Wireless Bluetooth Headphones",
  "description": "Premium noise-cancelling wireless headphones with 30-hour battery life",
  "price": 149.99,
  "categoryId": "cat_electronics",
  "skuPattern": "WBH-2024-{color}",
  "barcodeFormat": "UPC_A",
  "trackInventory": true,
  "requiresAmount": false,
  "placement": { "placementIntent": { "mode": "BEGINNING" } },
  "axisBindings": [
    { "axisId": "axis_color_id", "displayOrder": 0 }
  ],
  "variants": [
    {
      "axisValues": { "axis_color_id": "value_black_id" },
      "sku": "WBH-2024-BLK",
      "barcode": "012345678901",
      "stockQuantity": 150,
      "lowStockThreshold": 20,
      "weight": 0.55,
      "dimensions": { "length": 8.5, "width": 7.0, "height": 3.5, "unit": "inches" },
      "isDefault": true
    },
    {
      "axisValues": { "axis_color_id": "value_white_id" },
      "sku": "WBH-2024-WHT",
      "barcode": "012345678918",
      "stockQuantity": 80,
      "lowStockThreshold": 20,
      "weight": 0.55,
      "dimensions": { "length": 8.5, "width": 7.0, "height": 3.5, "unit": "inches" }
    }
  ]
}
```

### Record Example

A `BusinessProduct` record (without variants; see [ProductDisplay](./product-catalog.md#productdisplay) for the representation that includes them):

```json
{
  "id": "prod_wbh_2024",
  "name": "Wireless Bluetooth Headphones",
  "description": "Premium noise-cancelling wireless headphones with 30-hour battery life",
  "imageUrl": "https://cdn.example.com/products/wbh-2024-blk.jpg",
  "imageUrls": [
    "https://cdn.example.com/products/wbh-2024-blk-front.jpg",
    "https://cdn.example.com/products/wbh-2024-blk-side.jpg"
  ],
  "tags": ["wireless", "bluetooth", "noise-cancelling", "headphones"],
  "price": 149.99,
  "cost": 65.00,
  "compareAtPrice": 199.99,
  "skuPattern": "WBH-2024-{color}",
  "barcodeFormat": "UPC_A",
  "isAlcoholic": false,
  "requiresAmount": false,
  "categoryId": "cat_electronics",
  "category": {
    "id": "cat_electronics",
    "name": "Electronics",
    "isDefault": false,
    "draft": null
  },
  "brand": "AudioTech",
  "brandId": "brand_audiotech_id",
  "trackInventory": true,
  "stockedAt": 1759900000,
  "reorderPoint": 50,
  "leadTime": 14,
  "supplierId": "supplier_audio_corp_id",
  "shippingClassId": "shipping_standard_id",
  "HSCode": "8518.30.20",
  "taxRuleIds": ["tax_electronics_id"],
  "attributes": [
    { "attributeDefId": "attr_warranty_id", "value": 24 },
    { "attributeDefId": "attr_connectivity_id", "value": "Bluetooth 5.2" }
  ],
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_shopify_main",
      "businessIntegrationProvider": "SHOPIFY",
      "externalProductId": "gid://shopify/Product/123",
      "externalCategoryId": "gid://shopify/Collection/456"
    },
    {
      "businessIntegrationConfigurationId": "bic_etsy_shop",
      "businessIntegrationProvider": "ETSY",
      "externalProductId": "1234567890",
      "externalCategoryId": null
    }
  ],
  "isActive": true,
  "displayOrder": 1,
  "orderCount": 412,
  "recentOrderCount": 37,
  "lastOrderedAt": 1759990000,
  "metadata": { "vendor": "AudioTech Distribution" },
  "draft": null,
  "createdAt": 1750000000000,
  "updatedAt": 1760000000000
}
```

---

## Display Placement

Category and product create payloads accept an optional `placement` (`CreateDisplayOrderPlacement`) used to resolve `displayOrder` relative to siblings. Update payloads accept it as well.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| placementIntent.mode | enum | Yes | `BEGINNING`, `END`, `KEEP_CURRENT`, `BEFORE_ITEM`, `AFTER_ITEM`, `ABSOLUTE_INDEX` |
| anchorItemId | string \| null | No | Sibling ID; required for `BEFORE_ITEM` / `AFTER_ITEM`, otherwise omit or null |
| absoluteIndex | integer \| null | No | Zero-based index (>= 0); required for `ABSOLUTE_INDEX`, otherwise omit or null |

```json
{ "placementIntent": { "mode": "AFTER_ITEM" }, "anchorItemId": "prod_wbh_2024" }
```

---

## Channel Mappings

Channel mappings link a record to its ID on a connected business integration. Every mapping carries the integration identity:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| businessIntegrationConfigurationId | string | Yes | Business integration configuration ID |
| businessIntegrationProvider | enum | Yes | `BusinessIntegrationProvider` value, e.g. `SHOPIFY`, `SQUARE`, `ETSY`, `LIGHTSPEED`, `ZOHO_COMMERCE`, `OTHER` |

plus the entity-specific external IDs below. Variant and variant axis mappings are documented in [Product Variants & Axes](./product-variants.md#channel-mappings).

### ProductCategoryChannelMapping

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| businessIntegrationConfigurationId | string | Yes | Business integration configuration ID |
| businessIntegrationProvider | enum | Yes | Business integration provider |
| externalCategoryId | string | Yes | Category ID in the external platform |

### ProductChannelMapping

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| businessIntegrationConfigurationId | string | Yes | Business integration configuration ID |
| businessIntegrationProvider | enum | Yes | Business integration provider |
| externalProductId | string | Yes | Product ID in the external platform |
| externalCategoryId | string \| null | No | Category ID in the external platform, if needed for sync payloads |

### Example

```json
{
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_shopify_main",
      "businessIntegrationProvider": "SHOPIFY",
      "externalProductId": "gid://shopify/Product/123",
      "externalCategoryId": "gid://shopify/Collection/456"
    },
    {
      "businessIntegrationConfigurationId": "bic_square_pos",
      "businessIntegrationProvider": "SQUARE",
      "externalProductId": "SQ_ITEM_789"
    }
  ]
}
```

---

## Query Filters

core-js exports a filter interface for categories only. There is no filter interface for products in core-js.

### ProductCategoryFilters

| Field | Type | Description |
|-------|------|-------------|
| search | string | Text search across name/description |
| parentId | string \| null | Filter by parent category ID (null = root categories only) |
| includeDescendants | boolean | Whether to include descendant categories in search |
| locationScope | [CategoryLocationScope](#categorylocationscope) | Filter by location scope |
| ageRestricted | boolean | Filter by age-restricted status |

---

## Relationships

```
┌─────────────────────────────────────────────────────────────────┐
│                    PRODUCT ITEMS STRUCTURE                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│   ┌──────────────────────────┐                                  │
│   │ ProductCategory          │                                  │
│   │                          │                                  │
│   │  - parentId ─────────────────▶ ProductCategory (self-ref)   │
│   │  - attributeBindings[] ──────▶ CategoryAttributeBinding     │
│   │  - defaultAxisIds[] ─────────▶ VariantAxis                  │
│   │  - channelMappings[] ────────▶ External Platforms           │
│   └────────────┬─────────────┘                                  │
│                │                                                 │
│                │ 1:N (categoryId)                                │
│                ▼                                                 │
│   ┌──────────────────────────┐                                  │
│   │ BusinessProduct          │                                  │
│   │                          │                                  │
│   │  - attributes[] ─────────────▶ ProductAttributeValue        │
│   │  - channelMappings[] ────────▶ External Platforms           │
│   │  - taxRuleIds[]          │                                  │
│   │  - supplierId ───────────────▶ Supplier                     │
│   │  - brandId ──────────────────▶ Brand                        │
│   └────────────┬─────────────┘                                  │
│                │                                                 │
│                │ 1:N (productId), at least one                   │
│                ▼                                                 │
│   ┌──────────────────────────┐                                  │
│   │ ProductVariant           │                                  │
│   │                          │                                  │
│   │  - axisValues            │                                  │
│   │  - sku, barcode, price   │                                  │
│   │  - stockQuantity         │                                  │
│   │  - weight, dimensions    │                                  │
│   └──────────────────────────┘                                  │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Usage Examples

### Create Subcategory with Attribute Bindings

```json
{
  "name": "Laptops",
  "slug": "laptops",
  "parentId": "cat_electronics",
  "description": "Portable computers for work and gaming",
  "attributeBindings": [
    { "attributeDefId": "attr_processor_id", "required": true, "displayOrder": 1 },
    { "attributeDefId": "attr_ram_id", "required": true, "displayOrder": 2 },
    { "attributeDefId": "attr_storage_id", "required": true, "displayOrder": 3 },
    { "attributeDefId": "attr_screen_size_id", "required": false, "displayOrder": 4 }
  ],
  "defaultAxisIds": ["axis_color_id", "axis_ram_id", "axis_storage_id"],
  "taxClassId": "tax_electronics_id",
  "requireImage": true
}
```

### Create Product with Variants

```json
{
  "name": "Pro Gaming Laptop",
  "description": "High-performance laptop for gaming and content creation",
  "imageUrl": "https://cdn.example.com/laptop-pro.jpg",
  "imageUrls": [
    "https://cdn.example.com/laptop-pro-open.jpg",
    "https://cdn.example.com/laptop-pro-ports.jpg"
  ],
  "tags": ["gaming", "laptop", "high-performance", "rtx"],
  "price": 1999.99,
  "cost": 1400.00,
  "compareAtPrice": 2299.99,
  "skuPattern": "LAPTOP-PRO-{storage}",
  "barcodeFormat": "UPC_A",
  "categoryId": "cat_laptops",
  "brand": "TechPro",
  "brandId": "brand_techpro_id",
  "trackInventory": true,
  "reorderPoint": 20,
  "leadTime": 21,
  "supplierId": "supplier_techpro_id",
  "shippingClassId": "shipping_fragile_id",
  "HSCode": "8471.30.01",
  "taxRuleIds": ["tax_electronics_id"],
  "attributes": [
    { "attributeDefId": "attr_processor_id", "value": "Intel Core i9-13900HX" },
    { "attributeDefId": "attr_ram_id", "value": 32 },
    { "attributeDefId": "attr_screen_size_id", "value": 15.6 }
  ],
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_shopify_main",
      "businessIntegrationProvider": "SHOPIFY",
      "externalProductId": "gid://shopify/Product/789"
    }
  ],
  "metadata": { "launchCampaign": "back-to-school" },
  "isActive": true,
  "variants": [
    {
      "axisValues": { "axis_storage_id": "val_1tb" },
      "sku": "LAPTOP-PRO-1TB",
      "barcode": "012345678901",
      "stockQuantity": 50,
      "lowStockThreshold": 10,
      "inventoryUnit": "each",
      "weight": 5.5,
      "dimensions": { "length": 14.5, "width": 10.0, "height": 0.8, "unit": "inches" },
      "isDefault": true
    },
    {
      "axisValues": { "axis_storage_id": "val_2tb" },
      "sku": "LAPTOP-PRO-2TB",
      "barcode": "012345678918",
      "price": 2299.99,
      "stockQuantity": 20,
      "lowStockThreshold": 5,
      "inventoryUnit": "each",
      "weight": 5.5,
      "dimensions": { "length": 14.5, "width": 10.0, "height": 0.8, "unit": "inches" }
    }
  ]
}
```

### Update Product

Only the provided fields change; `variants` is not part of the update schema.

```json
{
  "id": "prod_laptop_pro",
  "price": 1899.99,
  "tags": ["gaming", "laptop", "sale"],
  "metadata": { "launchCampaign": "holiday" }
}
```

### Filter Root Categories

A `ProductCategoryFilters` value selecting root categories that are not age-restricted:

```json
{
  "parentId": null,
  "ageRestricted": false
}
```

---

## Best Practices

1. **Build category hierarchy logically** - Use `parentId` to create a navigable category tree (e.g., Electronics > Computers > Laptops).

2. **Bind attributes at the category level** - Use `attributeBindings` to declare which attributes products in a category carry, then store values in the product's `attributes`.

3. **Maintain channel mappings** - Keep `externalProductId` and `externalCategoryId` synchronized with each business integration configuration.

4. **Set reorder points for inventory** - Configure `reorderPoint` and `leadTime` for replenishment alerts; stock quantities themselves live on variants.

5. **Use SKU patterns for variants** - Define `skuPattern` templates to generate variant SKUs consistently.

6. **Include cost for margin analysis** - Track cost of goods to calculate profitability per product.

7. **Use tags for discovery** - Add relevant tags to improve search and enable faceted navigation.

8. **Configure shipping attributes** - Set `shippingClassId` on the product and `weight` / `dimensions` on each variant for accurate shipping calculations.

9. **Set HSCode for international sales** - Required for customs and international shipping compliance.

10. **Mark alcoholic products** - Set `isAlcoholic` to trigger age verification in order flows.
