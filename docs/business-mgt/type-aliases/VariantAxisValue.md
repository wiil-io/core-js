[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / VariantAxisValue

# Type Alias: VariantAxisValue

```ts
type VariantAxisValue = {
  id: string;
  label: string;
  swatchColor?: string | null;
  imageId?: string | null;
  numericValue?: number | null;
  sortOrder: number;
};
```

Defined in: [src/core/business-mgt/product-management/product-variant-axis.schema.ts:112](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant-axis.schema.ts#L112)

Variant axis value schema.
Represents a single selectable value within a variant axis.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/product-management/product-variant-axis.schema.ts:35](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant-axis.schema.ts#L35) |
| <a id="label"></a> `label` | `string` | [src/core/business-mgt/product-management/product-variant-axis.schema.ts:36](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant-axis.schema.ts#L36) |
| <a id="swatchcolor"></a> `swatchColor?` | `string` \| `null` | [src/core/business-mgt/product-management/product-variant-axis.schema.ts:37](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant-axis.schema.ts#L37) |
| <a id="imageid"></a> `imageId?` | `string` \| `null` | [src/core/business-mgt/product-management/product-variant-axis.schema.ts:38](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant-axis.schema.ts#L38) |
| <a id="numericvalue"></a> `numericValue?` | `number` \| `null` | [src/core/business-mgt/product-management/product-variant-axis.schema.ts:39](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant-axis.schema.ts#L39) |
| <a id="sortorder"></a> `sortOrder` | `number` | [src/core/business-mgt/product-management/product-variant-axis.schema.ts:40](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant-axis.schema.ts#L40) |
