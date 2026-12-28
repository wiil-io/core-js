[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [type-definitions](../README.md) / ExternalRef

# Type Alias: ExternalRef

```ts
type ExternalRef = {
  businessIntegrationConfigurationId: string;
  businessIntegrationProvider: BusinessIntegrationProvider;
  externalId: string;
  url?: string | null;
  syncedAt?: number | null;
};
```

Defined in: [src/core/type-definitions/business-definitions.ts:61](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/type-definitions/business-definitions.ts#L61)

External reference schema for records synchronized with or imported from an external system.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="businessintegrationconfigurationid"></a> `businessIntegrationConfigurationId` | `string` | [src/core/type-definitions/business-definitions.ts:46](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/type-definitions/business-definitions.ts#L46) |
| <a id="businessintegrationprovider"></a> `businessIntegrationProvider` | [`BusinessIntegrationProvider`](../enumerations/BusinessIntegrationProvider.md) | [src/core/type-definitions/business-definitions.ts:47](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/type-definitions/business-definitions.ts#L47) |
| <a id="externalid"></a> `externalId` | `string` | [src/core/type-definitions/business-definitions.ts:56](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/type-definitions/business-definitions.ts#L56) |
| <a id="url"></a> `url?` | `string` \| `null` | [src/core/type-definitions/business-definitions.ts:57](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/type-definitions/business-definitions.ts#L57) |
| <a id="syncedat"></a> `syncedAt?` | `number` \| `null` | [src/core/type-definitions/business-definitions.ts:58](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/type-definitions/business-definitions.ts#L58) |
