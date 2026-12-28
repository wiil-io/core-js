[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RoomReservationSettings

# Type Alias: RoomReservationSettings

```ts
type RoomReservationSettings = {
  customerActivityPolicy: {
     creationLimits: {
        maxCount: number;
        windowMinutes: number;
     }[];
     maxOutstanding: number | null;
  };
  disableWebCatalog: boolean;
  checkInTime: string;
  checkOutTime: string;
  minStayNights: number;
  maxStayNights?: number | null;
  advanceBookingDays: number;
  seasons?: {
     name: string;
     firstDate: string;
     lastDate: string;
     percentChange: number;
     repeatsYearly: boolean;
  }[];
  pricesManagedBy?:   | WIIL
     | EXTERNAL
     | null;
  externalRatePlanId?: string | null;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:288](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L288)

Room reservation settings schema.
Configures customer limits, catalog visibility, stay length, check-in/check-out defaults,
booking window, seasons, and who manages prices for room reservations.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="customeractivitypolicy"></a> `customerActivityPolicy` | \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \} | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:145](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L145) |
| `customerActivityPolicy.creationLimits` | \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[] | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:32](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L32) |
| `customerActivityPolicy.maxOutstanding` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:47](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L47) |
| <a id="disablewebcatalog"></a> `disableWebCatalog` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:146](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L146) |
| <a id="checkintime"></a> `checkInTime` | `string` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:147](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L147) |
| <a id="checkouttime"></a> `checkOutTime` | `string` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:148](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L148) |
| <a id="minstaynights"></a> `minStayNights` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:149](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L149) |
| <a id="maxstaynights"></a> `maxStayNights?` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:150](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L150) |
| <a id="advancebookingdays"></a> `advanceBookingDays` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:151](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L151) |
| <a id="seasons"></a> `seasons?` | \{ `name`: `string`; `firstDate`: `string`; `lastDate`: `string`; `percentChange`: `number`; `repeatsYearly`: `boolean`; \}[] | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:152](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L152) |
| <a id="pricesmanagedby"></a> `pricesManagedBy?` | \| [`WIIL`](../enumerations/RoomPriceManager.md#wiil) \| [`EXTERNAL`](../enumerations/RoomPriceManager.md#external) \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:153](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L153) |
| <a id="externalrateplanid"></a> `externalRatePlanId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:154](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L154) |
