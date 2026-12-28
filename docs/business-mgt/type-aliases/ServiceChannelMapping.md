[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServiceChannelMapping

# Type Alias: ServiceChannelMapping

```ts
type ServiceChannelMapping = {
  externalServiceId: string;
  externalCategoryId?: string | null;
  businessIntegrationConfigurationId: string;
  businessIntegrationProvider: BusinessIntegrationProvider;
};
```

Defined in: [src/core/business-mgt/service-management/business-service-config.schema.ts:254](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L254)

Per-integration external service ID mapping.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="externalserviceid"></a> `externalServiceId` | `string` | [src/core/business-mgt/service-management/business-service-config.schema.ts:115](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L115) |
| <a id="externalcategoryid"></a> `externalCategoryId?` | `string` \| `null` | [src/core/business-mgt/service-management/business-service-config.schema.ts:116](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L116) |
| <a id="businessintegrationconfigurationid"></a> `businessIntegrationConfigurationId` | `string` | [src/core/type-definitions/business-definitions.ts:46](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/type-definitions/business-definitions.ts#L46) |
| <a id="businessintegrationprovider"></a> `businessIntegrationProvider` | [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md) | [src/core/type-definitions/business-definitions.ts:47](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/type-definitions/business-definitions.ts#L47) |
