[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateBusinessProduct

# Type Alias: UpdateBusinessProduct

```ts
type UpdateBusinessProduct = {
  channelMappings?:   | {
     externalProductId: string;
     externalCategoryId?: string | null;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
   }[]
     | null;
  name?: string;
  description?: string | null;
  imageUrl?: string | null;
  imageUrls?: string[] | null;
  tags?: string[] | null;
  price?: number;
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
  isAlcoholic?: boolean | null;
  requiresAmount?: boolean;
  categoryId?: string;
  brand?: string | null;
  brandId?: string | null;
  trackInventory?: boolean;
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
  isActive?: boolean;
  displayOrder?: number | null;
  metadata?: Record<string, any> | null;
  placement?: {
     placementIntent: {
        mode:   | "BEGINNING"
           | "END"
           | "KEEP_CURRENT"
           | "BEFORE_ITEM"
           | "AFTER_ITEM"
           | "ABSOLUTE_INDEX";
     };
     anchorItemId?: string | null;
     absoluteIndex?: number | null;
  };
  id: string;
};
```

Defined in: [src/core/business-mgt/product-management/product-config.schema.ts:373](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L373)

Schema for updating an existing business product.
All fields optional except id (required). Variants and axis bindings are
accepted only at creation, not through a product update.

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalProductId`: `string`; `externalCategoryId?`: `string` \| `null`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:225](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L225) |
| <a id="name"></a> `name?` | `string` | - | [src/core/business-mgt/product-management/product-config.schema.ts:226](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L226) |
| <a id="description"></a> `description?` | `string` \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:227](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L227) |
| <a id="imageurl"></a> `imageUrl?` | `string` \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:228](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L228) |
| <a id="imageurls"></a> `imageUrls?` | `string`[] \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:229](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L229) |
| <a id="tags"></a> `tags?` | `string`[] \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:230](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L230) |
| <a id="price"></a> `price?` | `number` | - | [src/core/business-mgt/product-management/product-config.schema.ts:233](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L233) |
| <a id="cost"></a> `cost?` | `number` \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:234](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L234) |
| <a id="compareatprice"></a> `compareAtPrice?` | `number` \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:235](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L235) |
| <a id="skupattern"></a> `skuPattern?` | `string` \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:238](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L238) |
| <a id="barcodeformat"></a> `barcodeFormat?` | \| [`UPC_A`](../enumerations/BarcodeFormat.md#upc_a) \| [`UPC_E`](../enumerations/BarcodeFormat.md#upc_e) \| [`EAN_13`](../enumerations/BarcodeFormat.md#ean_13) \| [`EAN_8`](../enumerations/BarcodeFormat.md#ean_8) \| [`CODE_128`](../enumerations/BarcodeFormat.md#code_128) \| [`CODE_39`](../enumerations/BarcodeFormat.md#code_39) \| [`ITF_14`](../enumerations/BarcodeFormat.md#itf_14) \| [`QR`](../enumerations/BarcodeFormat.md#qr) \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:239](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L239) |
| <a id="isalcoholic"></a> `isAlcoholic?` | `boolean` \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:242](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L242) |
| <a id="requiresamount"></a> `requiresAmount?` | `boolean` | - | [src/core/business-mgt/product-management/product-config.schema.ts:243](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L243) |
| <a id="categoryid"></a> `categoryId?` | `string` | - | [src/core/business-mgt/product-management/product-config.schema.ts:244](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L244) |
| <a id="brand"></a> `brand?` | `string` \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:246](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L246) |
| <a id="brandid"></a> `brandId?` | `string` \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:247](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L247) |
| <a id="trackinventory"></a> `trackInventory?` | `boolean` | - | [src/core/business-mgt/product-management/product-config.schema.ts:250](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L250) |
| <a id="stockedat"></a> `stockedAt?` | `number` \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:251](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L251) |
| <a id="reorderpoint"></a> `reorderPoint?` | `number` \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:252](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L252) |
| <a id="leadtime"></a> `leadTime?` | `number` \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:253](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L253) |
| <a id="supplierid"></a> `supplierId?` | `string` \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:254](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L254) |
| <a id="shippingclassid"></a> `shippingClassId?` | `string` \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:257](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L257) |
| <a id="hscode"></a> `HSCode?` | `string` \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:258](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L258) |
| <a id="attributes"></a> `attributes?` | \| \{ `attributeDefId`: `string`; `value`: `string` \| `number` \| `boolean`; \}[] \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:261](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L261) |
| <a id="taxruleids"></a> `taxRuleIds?` | `string`[] \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:264](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L264) |
| <a id="isactive"></a> `isActive?` | `boolean` | - | [src/core/business-mgt/product-management/product-config.schema.ts:267](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L267) |
| <a id="displayorder"></a> `displayOrder?` | `number` \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:268](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L268) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:275](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L275) |
| <a id="placement"></a> `placement?` | \{ `placementIntent`: \{ `mode`: \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"`; \}; `anchorItemId?`: `string` \| `null`; `absoluteIndex?`: `number` \| `null`; \} | - | [src/core/business-mgt/product-management/product-config.schema.ts:342](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L342) |
| `placement.placementIntent` | \{ `mode`: \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"`; \} | `DisplayOrderPositionIntentSchema` | [src/core/type-definitions/display-order.ts:77](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/display-order.ts#L77) |
| `placement.placementIntent.mode` | \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"` | - | [src/core/type-definitions/display-order.ts:24](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/display-order.ts#L24) |
| `placement.anchorItemId?` | `string` \| `null` | - | [src/core/type-definitions/display-order.ts:78](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/display-order.ts#L78) |
| `placement.absoluteIndex?` | `number` \| `null` | - | [src/core/type-definitions/display-order.ts:79](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/display-order.ts#L79) |
| <a id="id"></a> `id` | `string` | - | [src/core/business-mgt/product-management/product-config.schema.ts:356](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L356) |
