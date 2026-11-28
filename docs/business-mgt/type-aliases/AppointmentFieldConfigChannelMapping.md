[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / AppointmentFieldConfigChannelMapping

# Type Alias: AppointmentFieldConfigChannelMapping

```ts
type AppointmentFieldConfigChannelMapping = {
  externalFieldConfigId: string;
  businessIntegrationConfigurationId: string;
  businessIntegrationProvider: BusinessIntegrationProvider;
};
```

Defined in: [src/core/business-mgt/service-management/appointment-field-config.schema.ts:101](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/service-management/appointment-field-config.schema.ts#L101)

Per-integration external appointment field config ID mapping.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="externalfieldconfigid"></a> `externalFieldConfigId` | `string` | [src/core/business-mgt/service-management/appointment-field-config.schema.ts:44](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/service-management/appointment-field-config.schema.ts#L44) |
| <a id="businessintegrationconfigurationid"></a> `businessIntegrationConfigurationId` | `string` | [src/core/type-definitions/business-definitions.ts:39](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/business-definitions.ts#L39) |
| <a id="businessintegrationprovider"></a> `businessIntegrationProvider` | [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md) | [src/core/type-definitions/business-definitions.ts:40](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/business-definitions.ts#L40) |
