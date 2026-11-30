[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateVariantAxis

# Type Alias: UpdateVariantAxis

```ts
type UpdateVariantAxis = {
  name?: string;
  type?:   | SWATCH
     | TEXT
     | IMAGE
     | NUMERIC;
  values?: {
     id: string;
     label: string;
     swatchColor?: string | null;
     imageId?: string | null;
     numericValue?: number | null;
     sortOrder?: number;
  }[];
  isActive?: boolean;
  channelMappings?:   | {
     externalAxisId: string;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
   }[]
     | null;
  id: string;
};
```

Defined in: [src/core/business-mgt/product-management/product-variant-axis.schema.ts:116](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-variant-axis.schema.ts#L116)

Schema for updating an existing variant axis.
All fields optional except id (required).

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="name"></a> `name?` | `string` | [src/core/business-mgt/product-management/product-variant-axis.schema.ts:77](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-variant-axis.schema.ts#L77) |
| <a id="type"></a> `type?` | \| [`SWATCH`](../../type-definitions/enumerations/VariantAxisType.md#swatch) \| [`TEXT`](../../type-definitions/enumerations/VariantAxisType.md#text) \| [`IMAGE`](../../type-definitions/enumerations/VariantAxisType.md#image) \| [`NUMERIC`](../../type-definitions/enumerations/VariantAxisType.md#numeric) | [src/core/business-mgt/product-management/product-variant-axis.schema.ts:78](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-variant-axis.schema.ts#L78) |
| <a id="values"></a> `values?` | \{ `id`: `string`; `label`: `string`; `swatchColor?`: `string` \| `null`; `imageId?`: `string` \| `null`; `numericValue?`: `number` \| `null`; `sortOrder?`: `number`; \}[] | [src/core/business-mgt/product-management/product-variant-axis.schema.ts:79](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-variant-axis.schema.ts#L79) |
| <a id="isactive"></a> `isActive?` | `boolean` | [src/core/business-mgt/product-management/product-variant-axis.schema.ts:80](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-variant-axis.schema.ts#L80) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalAxisId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | [src/core/business-mgt/product-management/product-variant-axis.schema.ts:81](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-variant-axis.schema.ts#L81) |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/product-management/product-variant-axis.schema.ts:105](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-variant-axis.schema.ts#L105) |
