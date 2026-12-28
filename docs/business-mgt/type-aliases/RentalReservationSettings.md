[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RentalReservationSettings

# Type Alias: RentalReservationSettings

```ts
type RentalReservationSettings = {
  lateFeePolicy?: {
     enabled: boolean;
     graceMinutes: number;
     amount: number;
  };
  customerActivityPolicy: {
     creationLimits: {
        maxCount: number;
        windowMinutes: number;
     }[];
     maxOutstanding: number | null;
  };
  disableWebCatalog: boolean;
  requireWaiver: boolean;
  requireIdVerification: boolean;
  defaultDepositPercent?: number | null;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:289](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L289)

Rental reservation settings schema.
Configures late fees, customer limits, catalog visibility, waiver requirements, identity verification,
and deposits. Rental pricing is defined on each rental resource.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="latefeepolicy"></a> `lateFeePolicy?` | \{ `enabled`: `boolean`; `graceMinutes`: `number`; `amount`: `number`; \} | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:171](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L171) |
| `lateFeePolicy.enabled` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:71](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L71) |
| `lateFeePolicy.graceMinutes` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:72](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L72) |
| `lateFeePolicy.amount` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:73](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L73) |
| <a id="customeractivitypolicy"></a> `customerActivityPolicy` | \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \} | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:172](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L172) |
| `customerActivityPolicy.creationLimits` | \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[] | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:32](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L32) |
| `customerActivityPolicy.maxOutstanding` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:47](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L47) |
| <a id="disablewebcatalog"></a> `disableWebCatalog` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:173](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L173) |
| <a id="requirewaiver"></a> `requireWaiver` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:174](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L174) |
| <a id="requireidverification"></a> `requireIdVerification` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:175](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L175) |
| <a id="defaultdepositpercent"></a> `defaultDepositPercent?` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:176](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L176) |
