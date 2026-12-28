[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / BusinessLocationInDiningOrderSettings

# Type Alias: BusinessLocationInDiningOrderSettings

```ts
type BusinessLocationInDiningOrderSettings = {
  customerActivityPolicy: {
     creationLimits: {
        maxCount: number;
        windowMinutes: number;
     }[];
     maxOutstanding: number | null;
  };
};
```

Defined in: [src/core/business-mgt/business-location.schema.ts:438](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/business-location.schema.ts#L438)

In-dining order settings for a location.
Independent policy for customer-created dining orders; staff table tabs do not use this allowance.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="customeractivitypolicy"></a> `customerActivityPolicy` | \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \} | [src/core/business-mgt/business-location.schema.ts:136](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/business-location.schema.ts#L136) |
| `customerActivityPolicy.creationLimits` | \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[] | [src/core/business-mgt/business-location.schema.ts:54](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/business-location.schema.ts#L54) |
| `customerActivityPolicy.maxOutstanding` | `number` \| `null` | [src/core/business-mgt/business-location.schema.ts:69](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/business-location.schema.ts#L69) |
