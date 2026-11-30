[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / VariantAxis

# Type Alias: VariantAxis

```ts
type VariantAxis = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  name: string;
  type: VariantAxisType;
  values: {
     id: string;
     label: string;
     swatchColor?: string | null;
     imageId?: string | null;
     numericValue?: number | null;
     sortOrder: number;
  }[];
  isActive: boolean;
  channelMappings?:   | {
     externalAxisId: string;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
   }[]
     | null;
  draft?:   | {
     state: CatalogItemDraftState;
   }
     | null;
};
```

Defined in: [src/core/business-mgt/product-management/product-variant-axis.schema.ts:114](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/product-management/product-variant-axis.schema.ts#L114)

Variant axis schema.
Defines a dimension along which products can vary (e.g., Size, Color, Material).

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L10) |
| <a id="name"></a> `name` | `string` | [src/core/business-mgt/product-management/product-variant-axis.schema.ts:77](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/product-management/product-variant-axis.schema.ts#L77) |
| <a id="type"></a> `type` | [`VariantAxisType`](../../type-definitions/enumerations/VariantAxisType.md) | [src/core/business-mgt/product-management/product-variant-axis.schema.ts:78](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/product-management/product-variant-axis.schema.ts#L78) |
| <a id="values"></a> `values` | \{ `id`: `string`; `label`: `string`; `swatchColor?`: `string` \| `null`; `imageId?`: `string` \| `null`; `numericValue?`: `number` \| `null`; `sortOrder`: `number`; \}[] | [src/core/business-mgt/product-management/product-variant-axis.schema.ts:79](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/product-management/product-variant-axis.schema.ts#L79) |
| <a id="isactive"></a> `isActive` | `boolean` | [src/core/business-mgt/product-management/product-variant-axis.schema.ts:80](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/product-management/product-variant-axis.schema.ts#L80) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalAxisId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | [src/core/business-mgt/product-management/product-variant-axis.schema.ts:81](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/product-management/product-variant-axis.schema.ts#L81) |
| <a id="draft"></a> `draft?` | \| \{ `state`: [`CatalogItemDraftState`](../../type-definitions/enumerations/CatalogItemDraftState.md); \} \| `null` | [src/core/business-mgt/product-management/product-variant-axis.schema.ts:82](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/product-management/product-variant-axis.schema.ts#L82) |
