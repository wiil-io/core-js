[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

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

Defined in: [src/core/business-mgt/business-location.schema.ts:440](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/business-location.schema.ts#L440)

Property catalog settings for a location.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="externalmaster"></a> `externalMaster?` | \| \{ `provider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); `integrationConfigId`: `string`; `assignedAt`: `number`; \} \| `null` | [src/core/business-mgt/business-location.schema.ts:171](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/business-location.schema.ts#L171) |
