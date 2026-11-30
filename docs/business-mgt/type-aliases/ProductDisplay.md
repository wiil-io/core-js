[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ProductDisplay

# Type Alias: ProductDisplay

```ts
type ProductDisplay = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  channelMappings?:   | {
     externalProductId: string;
     externalCategoryId?: string | null;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
   }[]
     | null;
  name: string;
  description?: string | null;
  imageUrl?: string | null;
  imageUrls?: string[] | null;
  tags?: string[] | null;
  price: number;
  cost?: number | null;
  compareAtPrice?: number | null;
  skuPattern?: string | null;
  barcodeFormat?:   | UPC_A
     | UPC_E
     | EAN_13
     | EAN_8
     | CODE_128
     | CODE_39
     | ITF_14
     | QR
     | null;
  isAlcoholic: boolean | null;
  requiresAmount: boolean;
  categoryId: string;
  category?:   | {
     id: string;
     createdAt?: number;
     updatedAt?: number;
     parentId?: string | null;
     name: string;
     slug?: string | null;
     description?: string | null;
     channelMappings?:   | {
        externalCategoryId: string;
        businessIntegrationConfigurationId: string;
        businessIntegrationProvider: BusinessIntegrationProvider;
      }[]
        | null;
     iconId?: string | null;
     heroImageId?: string | null;
     displayOrder?: number | null;
     isDefault: boolean;
     attributeBindings?:   | {
        attributeDefId: string;
        required: boolean;
        displayOrder: number;
      }[]
        | null;
     defaultAxisIds?: string[] | null;
     defaultChannelIds?: string[] | null;
     taxClassId?: string | null;
     targetMargin?: number | null;
     ageRestricted?: boolean | null;
     requireImage?: boolean | null;
     locationScope?:   | INHERITED
        | LOCAL
        | null;
     metadata?: Record<string, any> | null;
     draft?:   | {
        state: CatalogItemDraftState;
      }
        | null;
   }
     | null;
  brand?: string | null;
  brandId?: string | null;
  trackInventory: boolean;
  stockedAt?: number | null;
  reorderPoint?: number | null;
  leadTime?: number | null;
  supplierId?: string | null;
  shippingClassId?: string | null;
  HSCode?: string | null;
  attributes?:   | {
     attributeDefId: string;
     value: string | number | boolean;
   }[]
     | null;
  taxRuleIds?: string[] | null;
  isActive: boolean;
  displayOrder?: number | null;
  orderCount?: number | null;
  recentOrderCount?: number | null;
  lastOrderedAt?: number | null;
  metadata?: Record<string, any> | null;
  draft?:   | {
     state: CatalogItemDraftState;
   }
     | null;
  variants: {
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
  }[];
  priceRange?:   | {
     min: number;
     max: number;
   }
     | null;
  isVariantSelectable: boolean;
};
```

Defined in: [src/core/business-mgt/product-management/product-display.schema.ts:59](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-display.schema.ts#L59)

Product display schema.
Extends base product with variants array and computed price range.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L10) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalProductId`: `string`; `externalCategoryId?`: `string` \| `null`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:225](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L225) |
| <a id="name"></a> `name` | `string` | [src/core/business-mgt/product-management/product-config.schema.ts:226](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L226) |
| <a id="description"></a> `description?` | `string` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:227](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L227) |
| <a id="imageurl"></a> `imageUrl?` | `string` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:228](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L228) |
| <a id="imageurls"></a> `imageUrls?` | `string`[] \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:229](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L229) |
| <a id="tags"></a> `tags?` | `string`[] \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:230](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L230) |
| <a id="price"></a> `price` | `number` | [src/core/business-mgt/product-management/product-config.schema.ts:233](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L233) |
| <a id="cost"></a> `cost?` | `number` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:234](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L234) |
| <a id="compareatprice"></a> `compareAtPrice?` | `number` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:235](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L235) |
| <a id="skupattern"></a> `skuPattern?` | `string` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:238](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L238) |
| <a id="barcodeformat"></a> `barcodeFormat?` | \| [`UPC_A`](../enumerations/BarcodeFormat.md#upc_a) \| [`UPC_E`](../enumerations/BarcodeFormat.md#upc_e) \| [`EAN_13`](../enumerations/BarcodeFormat.md#ean_13) \| [`EAN_8`](../enumerations/BarcodeFormat.md#ean_8) \| [`CODE_128`](../enumerations/BarcodeFormat.md#code_128) \| [`CODE_39`](../enumerations/BarcodeFormat.md#code_39) \| [`ITF_14`](../enumerations/BarcodeFormat.md#itf_14) \| [`QR`](../enumerations/BarcodeFormat.md#qr) \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:239](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L239) |
| <a id="isalcoholic"></a> `isAlcoholic` | `boolean` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:242](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L242) |
| <a id="requiresamount"></a> `requiresAmount` | `boolean` | [src/core/business-mgt/product-management/product-config.schema.ts:243](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L243) |
| <a id="categoryid"></a> `categoryId` | `string` | [src/core/business-mgt/product-management/product-config.schema.ts:244](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L244) |
| <a id="category"></a> `category?` | \| \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `parentId?`: `string` \| `null`; `name`: `string`; `slug?`: `string` \| `null`; `description?`: `string` \| `null`; `channelMappings?`: \| \{ `externalCategoryId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null`; `iconId?`: `string` \| `null`; `heroImageId?`: `string` \| `null`; `displayOrder?`: `number` \| `null`; `isDefault`: `boolean`; `attributeBindings?`: \| \{ `attributeDefId`: `string`; `required`: `boolean`; `displayOrder`: `number`; \}[] \| `null`; `defaultAxisIds?`: `string`[] \| `null`; `defaultChannelIds?`: `string`[] \| `null`; `taxClassId?`: `string` \| `null`; `targetMargin?`: `number` \| `null`; `ageRestricted?`: `boolean` \| `null`; `requireImage?`: `boolean` \| `null`; `locationScope?`: \| [`INHERITED`](../enumerations/CategoryLocationScope.md#inherited) \| [`LOCAL`](../enumerations/CategoryLocationScope.md#local) \| `null`; `metadata?`: `Record`\<`string`, `any`\> \| `null`; `draft?`: \| \{ `state`: [`CatalogItemDraftState`](../../type-definitions/enumerations/CatalogItemDraftState.md); \} \| `null`; \} \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:245](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L245) |
| <a id="brand"></a> `brand?` | `string` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:246](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L246) |
| <a id="brandid"></a> `brandId?` | `string` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:247](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L247) |
| <a id="trackinventory"></a> `trackInventory` | `boolean` | [src/core/business-mgt/product-management/product-config.schema.ts:250](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L250) |
| <a id="stockedat"></a> `stockedAt?` | `number` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:251](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L251) |
| <a id="reorderpoint"></a> `reorderPoint?` | `number` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:252](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L252) |
| <a id="leadtime"></a> `leadTime?` | `number` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:253](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L253) |
| <a id="supplierid"></a> `supplierId?` | `string` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:254](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L254) |
| <a id="shippingclassid"></a> `shippingClassId?` | `string` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:257](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L257) |
| <a id="hscode"></a> `HSCode?` | `string` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:258](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L258) |
| <a id="attributes"></a> `attributes?` | \| \{ `attributeDefId`: `string`; `value`: `string` \| `number` \| `boolean`; \}[] \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:261](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L261) |
| <a id="taxruleids"></a> `taxRuleIds?` | `string`[] \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:264](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L264) |
| <a id="isactive"></a> `isActive` | `boolean` | [src/core/business-mgt/product-management/product-config.schema.ts:267](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L267) |
| <a id="displayorder"></a> `displayOrder?` | `number` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:268](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L268) |
| <a id="ordercount"></a> `orderCount?` | `number` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:271](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L271) |
| <a id="recentordercount"></a> `recentOrderCount?` | `number` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:272](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L272) |
| <a id="lastorderedat"></a> `lastOrderedAt?` | `number` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:273](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L273) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:275](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L275) |
| <a id="draft"></a> `draft?` | \| \{ `state`: [`CatalogItemDraftState`](../../type-definitions/enumerations/CatalogItemDraftState.md); \} \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:276](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L276) |
| <a id="variants"></a> `variants` | \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `stockStatus`: [`StockStatus`](../../type-definitions/enumerations/StockStatus.md); `productId`: `string`; `axisValues`: `Record`\<`string`, `string`\>; `sku?`: `string` \| `null`; `barcode?`: `string` \| `null`; `partNumber?`: `string` \| `null`; `globalTradeItemNumber?`: `string` \| `null`; `price?`: `number` \| `null`; `cost?`: `number` \| `null`; `compareAtPrice?`: `number` \| `null`; `stockQuantity?`: `number` \| `null`; `lowStockThreshold?`: `number` \| `null`; `unitDefinitionId?`: `string` \| `null`; `inventoryUnit?`: \| [`EACH`](../../type-definitions/enumerations/InventoryUnit.md#each) \| [`PACK`](../../type-definitions/enumerations/InventoryUnit.md#pack) \| [`BOX`](../../type-definitions/enumerations/InventoryUnit.md#box) \| [`CASE`](../../type-definitions/enumerations/InventoryUnit.md#case) \| [`DOZEN`](../../type-definitions/enumerations/InventoryUnit.md#dozen) \| [`PAIR`](../../type-definitions/enumerations/InventoryUnit.md#pair) \| [`GRAM`](../../type-definitions/enumerations/InventoryUnit.md#gram) \| [`POUNDS`](../../type-definitions/enumerations/InventoryUnit.md#pounds) \| [`KILOGRAM`](../../type-definitions/enumerations/InventoryUnit.md#kilogram) \| [`MILLILITER`](../../type-definitions/enumerations/InventoryUnit.md#milliliter) \| [`LITER`](../../type-definitions/enumerations/InventoryUnit.md#liter) \| [`METER`](../../type-definitions/enumerations/InventoryUnit.md#meter) \| [`CENTIMETER`](../../type-definitions/enumerations/InventoryUnit.md#centimeter) \| [`ROLL`](../../type-definitions/enumerations/InventoryUnit.md#roll) \| [`SET`](../../type-definitions/enumerations/InventoryUnit.md#set) \| [`OTHER`](../../type-definitions/enumerations/InventoryUnit.md#other) \| `null`; `weight?`: `number` \| `null`; `dimensions?`: \| \{ `length`: `number`; `width`: `number`; `height`: `number`; `unit`: `"cm"` \| `"inches"`; \} \| `null`; `imageId?`: `string` \| `null`; `imageIds?`: `string`[] \| `null`; `channelMappings?`: \| \{ `externalVariantId`: `string`; `externalProductId?`: `string` \| `null`; `externalInventoryItemId?`: `string` \| `null`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null`; `isActive`: `boolean`; `isDefault`: `boolean`; `orderCount?`: `number` \| `null`; `recentOrderCount?`: `number` \| `null`; `lastOrderedAt?`: `number` \| `null`; `metadata?`: `Record`\<`string`, `any`\> \| `null`; `draft?`: \| \{ `state`: [`CatalogItemDraftState`](../../type-definitions/enumerations/CatalogItemDraftState.md); \} \| `null`; \}[] | [src/core/business-mgt/product-management/product-display.schema.ts:46](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-display.schema.ts#L46) |
| <a id="pricerange"></a> `priceRange?` | \| \{ `min`: `number`; `max`: `number`; \} \| `null` | [src/core/business-mgt/product-management/product-display.schema.ts:47](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-display.schema.ts#L47) |
| <a id="isvariantselectable"></a> `isVariantSelectable` | `boolean` | [src/core/business-mgt/product-management/product-display.schema.ts:51](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-display.schema.ts#L51) |
