[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RentalLateFeePolicySchema

# Variable: RentalLateFeePolicySchema

```ts
const RentalLateFeePolicySchema: ZodObject<RentalLateFeePolicy>;
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:68](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L68)

Rental late fee policy schema.
One fixed fee assessed when a rental is returned after its scheduled end plus the grace period.
A supplied policy replaces the whole policy; an absent or disabled policy assesses no fee.
