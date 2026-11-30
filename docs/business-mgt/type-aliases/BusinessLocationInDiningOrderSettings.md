[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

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

Defined in: [src/core/business-mgt/business-location.schema.ts:438](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/business-location.schema.ts#L438)

In-dining order settings for a location.
Independent policy for customer-created dining orders; staff table tabs do not use this allowance.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="customeractivitypolicy"></a> `customerActivityPolicy` | \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \} | [src/core/business-mgt/business-location.schema.ts:136](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/business-location.schema.ts#L136) |
| `customerActivityPolicy.creationLimits` | \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[] | [src/core/business-mgt/business-location.schema.ts:54](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/business-location.schema.ts#L54) |
| `customerActivityPolicy.maxOutstanding` | `number` \| `null` | [src/core/business-mgt/business-location.schema.ts:69](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/business-location.schema.ts#L69) |
