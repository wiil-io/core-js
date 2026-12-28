[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [type-definitions](../README.md) / DaySchedule

# Type Alias: DaySchedule

```ts
type DaySchedule = {
  isOpen: boolean;
  startTime: string;
  endTime: string;
  breakTimes?: {
     start: string;
     end: string;
  }[];
};
```

Defined in: [src/core/type-definitions/business-definitions.ts:283](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/type-definitions/business-definitions.ts#L283)

Day schedule schema with break times.
Extends simple day schedule with break periods.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="isopen"></a> `isOpen` | `boolean` | [src/core/type-definitions/business-definitions.ts:249](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/type-definitions/business-definitions.ts#L249) |
| <a id="starttime"></a> `startTime` | `string` | [src/core/type-definitions/business-definitions.ts:250](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/type-definitions/business-definitions.ts#L250) |
| <a id="endtime"></a> `endTime` | `string` | [src/core/type-definitions/business-definitions.ts:251](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/type-definitions/business-definitions.ts#L251) |
| <a id="breaktimes"></a> `breakTimes?` | \{ `start`: `string`; `end`: `string`; \}[] | [src/core/type-definitions/business-definitions.ts:259](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/type-definitions/business-definitions.ts#L259) |
