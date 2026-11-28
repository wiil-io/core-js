[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateProductSet

# Type Alias: UpdateProductSet

```ts
type UpdateProductSet = {
  code?: string | null;
  name?: string;
  description?: string | null;
  channelMappings?:   | {
     externalProductSetId: string;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
   }[]
     | null;
  targetingMode?:   | EXPLICIT
     | SELECTOR;
  pricingMode?:   | FIXED
     | SUM_OF_ITEMS;
  fixedPrice?: number | null;
  items?:   | {
     productId: string;
     productVariantId?: string | null;
     quantity: number;
     isRequired?: boolean;
     displayOrder?: number;
   }[]
     | null;
  selector?:   | {
     productIdsAny?: string[];
     productIdsAll?: string[];
     allProducts?: boolean;
     quantityExact?: number;
     quantityMin?: number;
     quantityMax?: number;
   }
     | null;
  isActive?: boolean;
  imageUrl?: string | null;
  imageUrls?: string[] | null;
  displayOrder?: number | null;
  metadata?: Record<string, any> | null;
  id: string;
};
```

Defined in: [src/core/business-mgt/product-management/product-set.schema.ts:294](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-set.schema.ts#L294)

Schema for updating an existing product set.
All fields optional except id (required).

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="code"></a> `code?` | `string` \| `null` | [src/core/business-mgt/product-management/product-set.schema.ts:176](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-set.schema.ts#L176) |
| <a id="name"></a> `name?` | `string` | [src/core/business-mgt/product-management/product-set.schema.ts:177](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-set.schema.ts#L177) |
| <a id="description"></a> `description?` | `string` \| `null` | [src/core/business-mgt/product-management/product-set.schema.ts:178](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-set.schema.ts#L178) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalProductSetId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | [src/core/business-mgt/product-management/product-set.schema.ts:179](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-set.schema.ts#L179) |
| <a id="targetingmode"></a> `targetingMode?` | \| [`EXPLICIT`](../enumerations/ProductSetTargetingMode.md#explicit) \| [`SELECTOR`](../enumerations/ProductSetTargetingMode.md#selector) | [src/core/business-mgt/product-management/product-set.schema.ts:180](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-set.schema.ts#L180) |
| <a id="pricingmode"></a> `pricingMode?` | \| [`FIXED`](../enumerations/ProductSetPricingMode.md#fixed) \| [`SUM_OF_ITEMS`](../enumerations/ProductSetPricingMode.md#sum_of_items) | [src/core/business-mgt/product-management/product-set.schema.ts:181](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-set.schema.ts#L181) |
| <a id="fixedprice"></a> `fixedPrice?` | `number` \| `null` | [src/core/business-mgt/product-management/product-set.schema.ts:182](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-set.schema.ts#L182) |
| <a id="items"></a> `items?` | \| \{ `productId`: `string`; `productVariantId?`: `string` \| `null`; `quantity`: `number`; `isRequired?`: `boolean`; `displayOrder?`: `number`; \}[] \| `null` | [src/core/business-mgt/product-management/product-set.schema.ts:183](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-set.schema.ts#L183) |
| <a id="selector"></a> `selector?` | \| \{ `productIdsAny?`: `string`[]; `productIdsAll?`: `string`[]; `allProducts?`: `boolean`; `quantityExact?`: `number`; `quantityMin?`: `number`; `quantityMax?`: `number`; \} \| `null` | [src/core/business-mgt/product-management/product-set.schema.ts:184](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-set.schema.ts#L184) |
| <a id="isactive"></a> `isActive?` | `boolean` | [src/core/business-mgt/product-management/product-set.schema.ts:185](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-set.schema.ts#L185) |
| <a id="imageurl"></a> `imageUrl?` | `string` \| `null` | [src/core/business-mgt/product-management/product-set.schema.ts:186](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-set.schema.ts#L186) |
| <a id="imageurls"></a> `imageUrls?` | `string`[] \| `null` | [src/core/business-mgt/product-management/product-set.schema.ts:187](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-set.schema.ts#L187) |
| <a id="displayorder"></a> `displayOrder?` | `number` \| `null` | [src/core/business-mgt/product-management/product-set.schema.ts:188](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-set.schema.ts#L188) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | [src/core/business-mgt/product-management/product-set.schema.ts:189](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-set.schema.ts#L189) |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/product-management/product-set.schema.ts:282](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-set.schema.ts#L282) |
