[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateRoomReservationSettings

# Type Alias: UpdateRoomReservationSettings

```ts
type UpdateRoomReservationSettings = {
  maxStayNights?: number | null;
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
  customerActivityPolicy?: {
     creationLimits: {
        maxCount: number;
        windowMinutes: number;
     }[];
     maxOutstanding: number | null;
  };
  disableWebCatalog?: boolean;
  checkInTime?: string;
  checkOutTime?: string;
  minStayNights?: number;
  advanceBookingDays?: number;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:291](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L291)

Partial room reservation settings update.
Omitted fields are left unchanged; no defaults are applied.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="maxstaynights"></a> `maxStayNights?` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:150](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L150) |
| <a id="seasons"></a> `seasons?` | \{ `name`: `string`; `firstDate`: `string`; `lastDate`: `string`; `percentChange`: `number`; `repeatsYearly`: `boolean`; \}[] | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:152](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L152) |
| <a id="pricesmanagedby"></a> `pricesManagedBy?` | \| [`WIIL`](../enumerations/RoomPriceManager.md#wiil) \| [`EXTERNAL`](../enumerations/RoomPriceManager.md#external) \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:153](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L153) |
| <a id="externalrateplanid"></a> `externalRatePlanId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:154](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L154) |
| <a id="customeractivitypolicy"></a> `customerActivityPolicy?` | \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \} | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:206](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L206) |
| `customerActivityPolicy.creationLimits` | \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[] | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:32](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L32) |
| `customerActivityPolicy.maxOutstanding` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:47](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L47) |
| <a id="disablewebcatalog"></a> `disableWebCatalog?` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:207](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L207) |
| <a id="checkintime"></a> `checkInTime?` | `string` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:208](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L208) |
| <a id="checkouttime"></a> `checkOutTime?` | `string` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:209](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L209) |
| <a id="minstaynights"></a> `minStayNights?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:210](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L210) |
| <a id="advancebookingdays"></a> `advanceBookingDays?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:211](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L211) |
