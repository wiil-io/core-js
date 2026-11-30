[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateServiceProvider

# Type Alias: UpdateServiceProvider

```ts
type UpdateServiceProvider = {
  serviceId?: string;
  providerId?: string;
  priceOverride?: number | null;
  durationOverride?: number | null;
  active?: boolean;
  id: string;
};
```

Defined in: [src/core/business-mgt/service-management/service-provider.schema.ts:63](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/service-management/service-provider.schema.ts#L63)

Schema for updating an existing service provider assignment.
All fields optional except id (required).

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="serviceid"></a> `serviceId?` | `string` | [src/core/business-mgt/service-management/service-provider.schema.ts:28](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/service-management/service-provider.schema.ts#L28) |
| <a id="providerid"></a> `providerId?` | `string` | [src/core/business-mgt/service-management/service-provider.schema.ts:29](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/service-management/service-provider.schema.ts#L29) |
| <a id="priceoverride"></a> `priceOverride?` | `number` \| `null` | [src/core/business-mgt/service-management/service-provider.schema.ts:30](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/service-management/service-provider.schema.ts#L30) |
| <a id="durationoverride"></a> `durationOverride?` | `number` \| `null` | [src/core/business-mgt/service-management/service-provider.schema.ts:31](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/service-management/service-provider.schema.ts#L31) |
| <a id="active"></a> `active?` | `boolean` | [src/core/business-mgt/service-management/service-provider.schema.ts:32](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/service-management/service-provider.schema.ts#L32) |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/service-management/service-provider.schema.ts:54](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/service-management/service-provider.schema.ts#L54) |
