[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / BusinessLocationMenuOrderSettings

# Type Alias: BusinessLocationMenuOrderSettings

```ts
type BusinessLocationMenuOrderSettings = {
  lateAfterMinutes?: number | null;
  customerActivityPolicy: {
     creationLimits: {
        maxCount: number;
        windowMinutes: number;
     }[];
     maxOutstanding: number | null;
  };
  businessDayStartTime: string;
  allowStaffOrdersWhenClosed: boolean;
  externalMaster?:   | {
     provider: BusinessIntegrationProvider;
     integrationConfigId: string;
     assignedAt: number;
   }
     | null;
};
```

Defined in: [src/core/business-mgt/business-location.schema.ts:439](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/business-location.schema.ts#L439)

Menu order settings for a location.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="lateafterminutes"></a> `lateAfterMinutes?` | `number` \| `null` | [src/core/business-mgt/business-location.schema.ts:152](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/business-location.schema.ts#L152) |
| <a id="customeractivitypolicy"></a> `customerActivityPolicy` | \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \} | [src/core/business-mgt/business-location.schema.ts:154](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/business-location.schema.ts#L154) |
| `customerActivityPolicy.creationLimits` | \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[] | [src/core/business-mgt/business-location.schema.ts:54](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/business-location.schema.ts#L54) |
| `customerActivityPolicy.maxOutstanding` | `number` \| `null` | [src/core/business-mgt/business-location.schema.ts:69](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/business-location.schema.ts#L69) |
| <a id="businessdaystarttime"></a> `businessDayStartTime` | `string` | [src/core/business-mgt/business-location.schema.ts:158](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/business-location.schema.ts#L158) |
| <a id="allowstafforderswhenclosed"></a> `allowStaffOrdersWhenClosed` | `boolean` | [src/core/business-mgt/business-location.schema.ts:160](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/business-location.schema.ts#L160) |
| <a id="externalmaster"></a> `externalMaster?` | \| \{ `provider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); `integrationConfigId`: `string`; `assignedAt`: `number`; \} \| `null` | [src/core/business-mgt/business-location.schema.ts:162](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/business-location.schema.ts#L162) |
