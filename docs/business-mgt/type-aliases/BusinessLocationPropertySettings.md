[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / BusinessLocationPropertySettings

# Type Alias: BusinessLocationPropertySettings

```ts
type BusinessLocationPropertySettings = {
  externalMaster?:   | {
     provider: BusinessIntegrationProvider;
     integrationConfigId: string;
     assignedAt: number;
   }
     | null;
};
```

Defined in: [src/core/business-mgt/business-location.schema.ts:440](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/business-location.schema.ts#L440)

Property catalog settings for a location.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="externalmaster"></a> `externalMaster?` | \| \{ `provider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); `integrationConfigId`: `string`; `assignedAt`: `number`; \} \| `null` | [src/core/business-mgt/business-location.schema.ts:171](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/business-location.schema.ts#L171) |
