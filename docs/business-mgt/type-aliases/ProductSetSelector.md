[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ProductSetSelector

# Type Alias: ProductSetSelector

```ts
type ProductSetSelector = {
  productIdsAny: string[];
  productIdsAll: string[];
  allProducts: boolean;
  quantityExact?: number;
  quantityMin?: number;
  quantityMax?: number;
};
```

Defined in: [src/core/business-mgt/product-management/product-set.schema.ts:291](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-set.schema.ts#L291)

Product set selector schema.
Defines criteria for dynamically selecting products to include in a set.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="productidsany"></a> `productIdsAny` | `string`[] | [src/core/business-mgt/product-management/product-set.schema.ts:108](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-set.schema.ts#L108) |
| <a id="productidsall"></a> `productIdsAll` | `string`[] | [src/core/business-mgt/product-management/product-set.schema.ts:109](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-set.schema.ts#L109) |
| <a id="allproducts"></a> `allProducts` | `boolean` | [src/core/business-mgt/product-management/product-set.schema.ts:110](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-set.schema.ts#L110) |
| <a id="quantityexact"></a> `quantityExact?` | `number` | [src/core/business-mgt/product-management/product-set.schema.ts:111](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-set.schema.ts#L111) |
| <a id="quantitymin"></a> `quantityMin?` | `number` | [src/core/business-mgt/product-management/product-set.schema.ts:112](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-set.schema.ts#L112) |
| <a id="quantitymax"></a> `quantityMax?` | `number` | [src/core/business-mgt/product-management/product-set.schema.ts:113](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-set.schema.ts#L113) |
