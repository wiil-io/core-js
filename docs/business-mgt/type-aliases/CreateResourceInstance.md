[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / CreateResourceInstance

# Type Alias: CreateResourceInstance

```ts
type CreateResourceInstance = {
  locationId?: string | null;
  resourceId: string;
  name?: string | null;
  code?: string | null;
  status?:   | AVAILABLE
     | RESERVED
     | OCCUPIED
     | MAINTENANCE
     | CLEANING
     | OUT_OF_SERVICE;
  isAvailable?: boolean;
  attributes?:   | {
     key: string;
     value: string;
   }[]
     | null;
  channelMappings?: {
     externalResourceInstanceId: string;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
  }[];
  metadata?: Record<string, any> | null;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/resource/reservation-resource-instance.schema.ts:123](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/resource/reservation-resource-instance.schema.ts#L123)

Schema for creating a new resource instance.
Omits auto-generated fields.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/resource/reservation-resource-instance.schema.ts:75](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/resource/reservation-resource-instance.schema.ts#L75) |
| <a id="resourceid"></a> `resourceId` | `string` | [src/core/business-mgt/reservation-mgt/resource/reservation-resource-instance.schema.ts:76](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/resource/reservation-resource-instance.schema.ts#L76) |
| <a id="name"></a> `name?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/resource/reservation-resource-instance.schema.ts:77](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/resource/reservation-resource-instance.schema.ts#L77) |
| <a id="code"></a> `code?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/resource/reservation-resource-instance.schema.ts:78](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/resource/reservation-resource-instance.schema.ts#L78) |
| <a id="status"></a> `status?` | \| [`AVAILABLE`](../enumerations/ResourceInstanceStatus.md#available) \| [`RESERVED`](../enumerations/ResourceInstanceStatus.md#reserved) \| [`OCCUPIED`](../enumerations/ResourceInstanceStatus.md#occupied) \| [`MAINTENANCE`](../enumerations/ResourceInstanceStatus.md#maintenance) \| [`CLEANING`](../enumerations/ResourceInstanceStatus.md#cleaning) \| [`OUT_OF_SERVICE`](../enumerations/ResourceInstanceStatus.md#out_of_service) | [src/core/business-mgt/reservation-mgt/resource/reservation-resource-instance.schema.ts:79](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/resource/reservation-resource-instance.schema.ts#L79) |
| <a id="isavailable"></a> `isAvailable?` | `boolean` | [src/core/business-mgt/reservation-mgt/resource/reservation-resource-instance.schema.ts:80](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/resource/reservation-resource-instance.schema.ts#L80) |
| <a id="attributes"></a> `attributes?` | \| \{ `key`: `string`; `value`: `string`; \}[] \| `null` | [src/core/business-mgt/reservation-mgt/resource/reservation-resource-instance.schema.ts:81](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/resource/reservation-resource-instance.schema.ts#L81) |
| <a id="channelmappings"></a> `channelMappings?` | \{ `externalResourceInstanceId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] | [src/core/business-mgt/reservation-mgt/resource/reservation-resource-instance.schema.ts:82](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/resource/reservation-resource-instance.schema.ts#L82) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | [src/core/business-mgt/reservation-mgt/resource/reservation-resource-instance.schema.ts:83](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/resource/reservation-resource-instance.schema.ts#L83) |
