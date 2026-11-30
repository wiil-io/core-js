[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RentalLateFeePolicySchema

# Variable: RentalLateFeePolicySchema

```ts
const RentalLateFeePolicySchema: ZodObject<RentalLateFeePolicy>;
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:68](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L68)

Rental late fee policy schema.
One fixed fee assessed when a rental is returned after its scheduled end plus the grace period.
A supplied policy replaces the whole policy; an absent or disabled policy assesses no fee.
