[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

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

Defined in: [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:278](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L278)

Rental late fee policy schema.
One fixed fee assessed when a rental is returned after its scheduled end plus the grace period.
A supplied policy replaces the whole policy; an absent or disabled policy assesses no fee.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="enabled"></a> `enabled` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:69](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L69) |
| <a id="graceminutes"></a> `graceMinutes` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:70](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L70) |
| <a id="amount"></a> `amount` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:71](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L71) |
