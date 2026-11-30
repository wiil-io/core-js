[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ProductSetItem

# Type Alias: ProductSetItem

```ts
type ProductSetItem = {
  productId: string;
  productVariantId?: string | null;
  quantity: number;
  isRequired: boolean;
  displayOrder?: number;
};
```

Defined in: [src/core/business-mgt/product-management/product-set.schema.ts:289](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/product-management/product-set.schema.ts#L289)

Product set item schema.
Represents a product included in a set with quantity and requirement specifications.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="productid"></a> `productId` | `string` | [src/core/business-mgt/product-management/product-set.schema.ts:84](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/product-management/product-set.schema.ts#L84) |
| <a id="productvariantid"></a> `productVariantId?` | `string` \| `null` | [src/core/business-mgt/product-management/product-set.schema.ts:85](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/product-management/product-set.schema.ts#L85) |
| <a id="quantity"></a> `quantity` | `number` | [src/core/business-mgt/product-management/product-set.schema.ts:86](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/product-management/product-set.schema.ts#L86) |
| <a id="isrequired"></a> `isRequired` | `boolean` | [src/core/business-mgt/product-management/product-set.schema.ts:87](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/product-management/product-set.schema.ts#L87) |
| <a id="displayorder"></a> `displayOrder?` | `number` | [src/core/business-mgt/product-management/product-set.schema.ts:88](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/product-management/product-set.schema.ts#L88) |
