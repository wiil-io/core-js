[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ProductVariantDisplay

# Type Alias: ProductVariantDisplay

```ts
type ProductVariantDisplay = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  stockStatus: StockStatus;
  productId: string;
  axisValues: Record<string, string>;
  sku?: string | null;
  barcode?: string | null;
  partNumber?: string | null;
  globalTradeItemNumber?: string | null;
  price?: number | null;
  cost?: number | null;
  compareAtPrice?: number | null;
  stockQuantity?: number | null;
  lowStockThreshold?: number | null;
  unitDefinitionId?: string | null;
  inventoryUnit?:   | EACH
     | PACK
     | BOX
     | CASE
     | DOZEN
     | PAIR
     | GRAM
     | POUNDS
     | KILOGRAM
     | MILLILITER
     | LITER
     | METER
     | CENTIMETER
     | ROLL
     | SET
     | OTHER
     | null;
  weight?: number | null;
  dimensions?:   | {
     length: number;
     width: number;
     height: number;
     unit: "cm" | "inches";
   }
     | null;
  imageId?: string | null;
  imageIds?: string[] | null;
  channelMappings?:   | {
     externalVariantId: string;
     externalProductId?: string | null;
     externalInventoryItemId?: string | null;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
   }[]
     | null;
  isActive: boolean;
  isDefault: boolean;
  orderCount?: number | null;
  recentOrderCount?: number | null;
  lastOrderedAt?: number | null;
  metadata?: Record<string, any> | null;
  draft?:   | {
     state: CatalogItemDraftState;
   }
     | null;
};
```

Defined in: [src/core/business-mgt/product-management/product-display.schema.ts:58](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-display.schema.ts#L58)

Product variant display schema.
Extends base variant with computed stock status for UI rendering.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L10) |
| <a id="stockstatus"></a> `stockStatus` | [`StockStatus`](../../type-definitions/enumerations/StockStatus.md) | [src/core/business-mgt/product-management/product-display.schema.ts:28](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-display.schema.ts#L28) |
| <a id="productid"></a> `productId` | `string` | [src/core/business-mgt/product-management/product-variant.schema.ts:88](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L88) |
| <a id="axisvalues"></a> `axisValues` | `Record`\<`string`, `string`\> | [src/core/business-mgt/product-management/product-variant.schema.ts:91](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L91) |
| <a id="sku"></a> `sku?` | `string` \| `null` | [src/core/business-mgt/product-management/product-variant.schema.ts:94](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L94) |
| <a id="barcode"></a> `barcode?` | `string` \| `null` | [src/core/business-mgt/product-management/product-variant.schema.ts:95](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L95) |
| <a id="partnumber"></a> `partNumber?` | `string` \| `null` | [src/core/business-mgt/product-management/product-variant.schema.ts:96](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L96) |
| <a id="globaltradeitemnumber"></a> `globalTradeItemNumber?` | `string` \| `null` | [src/core/business-mgt/product-management/product-variant.schema.ts:97](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L97) |
| <a id="price"></a> `price?` | `number` \| `null` | [src/core/business-mgt/product-management/product-variant.schema.ts:98](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L98) |
| <a id="cost"></a> `cost?` | `number` \| `null` | [src/core/business-mgt/product-management/product-variant.schema.ts:99](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L99) |
| <a id="compareatprice"></a> `compareAtPrice?` | `number` \| `null` | [src/core/business-mgt/product-management/product-variant.schema.ts:100](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L100) |
| <a id="stockquantity"></a> `stockQuantity?` | `number` \| `null` | [src/core/business-mgt/product-management/product-variant.schema.ts:103](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L103) |
| <a id="lowstockthreshold"></a> `lowStockThreshold?` | `number` \| `null` | [src/core/business-mgt/product-management/product-variant.schema.ts:104](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L104) |
| <a id="unitdefinitionid"></a> `unitDefinitionId?` | `string` \| `null` | [src/core/business-mgt/product-management/product-variant.schema.ts:105](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L105) |
| <a id="inventoryunit"></a> `inventoryUnit?` | \| [`EACH`](../../type-definitions/enumerations/InventoryUnit.md#each) \| [`PACK`](../../type-definitions/enumerations/InventoryUnit.md#pack) \| [`BOX`](../../type-definitions/enumerations/InventoryUnit.md#box) \| [`CASE`](../../type-definitions/enumerations/InventoryUnit.md#case) \| [`DOZEN`](../../type-definitions/enumerations/InventoryUnit.md#dozen) \| [`PAIR`](../../type-definitions/enumerations/InventoryUnit.md#pair) \| [`GRAM`](../../type-definitions/enumerations/InventoryUnit.md#gram) \| [`POUNDS`](../../type-definitions/enumerations/InventoryUnit.md#pounds) \| [`KILOGRAM`](../../type-definitions/enumerations/InventoryUnit.md#kilogram) \| [`MILLILITER`](../../type-definitions/enumerations/InventoryUnit.md#milliliter) \| [`LITER`](../../type-definitions/enumerations/InventoryUnit.md#liter) \| [`METER`](../../type-definitions/enumerations/InventoryUnit.md#meter) \| [`CENTIMETER`](../../type-definitions/enumerations/InventoryUnit.md#centimeter) \| [`ROLL`](../../type-definitions/enumerations/InventoryUnit.md#roll) \| [`SET`](../../type-definitions/enumerations/InventoryUnit.md#set) \| [`OTHER`](../../type-definitions/enumerations/InventoryUnit.md#other) \| `null` | [src/core/business-mgt/product-management/product-variant.schema.ts:106](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L106) |
| <a id="weight"></a> `weight?` | `number` \| `null` | [src/core/business-mgt/product-management/product-variant.schema.ts:109](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L109) |
| <a id="dimensions"></a> `dimensions?` | \| \{ `length`: `number`; `width`: `number`; `height`: `number`; `unit`: `"cm"` \| `"inches"`; \} \| `null` | [src/core/business-mgt/product-management/product-variant.schema.ts:110](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L110) |
| <a id="imageid"></a> `imageId?` | `string` \| `null` | [src/core/business-mgt/product-management/product-variant.schema.ts:113](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L113) |
| <a id="imageids"></a> `imageIds?` | `string`[] \| `null` | [src/core/business-mgt/product-management/product-variant.schema.ts:114](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L114) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalVariantId`: `string`; `externalProductId?`: `string` \| `null`; `externalInventoryItemId?`: `string` \| `null`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | [src/core/business-mgt/product-management/product-variant.schema.ts:115](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L115) |
| <a id="isactive"></a> `isActive` | `boolean` | [src/core/business-mgt/product-management/product-variant.schema.ts:118](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L118) |
| <a id="isdefault"></a> `isDefault` | `boolean` | [src/core/business-mgt/product-management/product-variant.schema.ts:119](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L119) |
| <a id="ordercount"></a> `orderCount?` | `number` \| `null` | [src/core/business-mgt/product-management/product-variant.schema.ts:122](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L122) |
| <a id="recentordercount"></a> `recentOrderCount?` | `number` \| `null` | [src/core/business-mgt/product-management/product-variant.schema.ts:123](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L123) |
| <a id="lastorderedat"></a> `lastOrderedAt?` | `number` \| `null` | [src/core/business-mgt/product-management/product-variant.schema.ts:124](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L124) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | [src/core/business-mgt/product-management/product-variant.schema.ts:126](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L126) |
| <a id="draft"></a> `draft?` | \| \{ `state`: [`CatalogItemDraftState`](../../type-definitions/enumerations/CatalogItemDraftState.md); \} \| `null` | [src/core/business-mgt/product-management/product-variant.schema.ts:127](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L127) |
