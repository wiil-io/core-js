[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RentalLateFeePolicy

# Type Alias: RentalLateFeePolicy

```ts
type RentalLateFeePolicy = {
  enabled: boolean;
  graceMinutes: number;
  amount: number;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:286](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L286)

Rental late fee policy schema.
One fixed fee assessed when a rental is returned after its scheduled end plus the grace period.
A supplied policy replaces the whole policy; an absent or disabled policy assesses no fee.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="enabled"></a> `enabled` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:71](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L71) |
| <a id="graceminutes"></a> `graceMinutes` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:72](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L72) |
| <a id="amount"></a> `amount` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:73](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L73) |
