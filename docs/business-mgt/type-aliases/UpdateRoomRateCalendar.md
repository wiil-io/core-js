[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateRoomRateCalendar

# Type Alias: UpdateRoomRateCalendar

```ts
type UpdateRoomRateCalendar = {
  locationId?: string | null;
  resourceId?: string;
  ratePlanId?: string;
  stayDate?: string;
  currency?: string;
  id: string;
  occupancyRates?: {
     occupancy: number;
     amountBeforeTax: number;
     amountAfterTax?: number | null;
  }[];
  restrictions?: {
     minimumLengthOfStay?: number;
     maximumLengthOfStay?: number | null;
     minimumAdvanceBookingDays?: number;
     maximumAdvanceBookingDays?: number | null;
     closedToArrival?: boolean;
     closedToDeparture?: boolean;
     stopSell?: boolean;
  };
};
```

Defined in: [src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:75](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts#L75)

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:34](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts#L34) |
| <a id="resourceid"></a> `resourceId?` | `string` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:35](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts#L35) |
| <a id="rateplanid"></a> `ratePlanId?` | `string` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:36](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts#L36) |
| <a id="staydate"></a> `stayDate?` | `string` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:37](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts#L37) |
| <a id="currency"></a> `currency?` | `string` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:38](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts#L38) |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:65](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts#L65) |
| <a id="occupancyrates"></a> `occupancyRates?` | \{ `occupancy`: `number`; `amountBeforeTax`: `number`; `amountAfterTax?`: `number` \| `null`; \}[] | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:66](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts#L66) |
| <a id="restrictions"></a> `restrictions?` | \{ `minimumLengthOfStay?`: `number`; `maximumLengthOfStay?`: `number` \| `null`; `minimumAdvanceBookingDays?`: `number`; `maximumAdvanceBookingDays?`: `number` \| `null`; `closedToArrival?`: `boolean`; `closedToDeparture?`: `boolean`; `stopSell?`: `boolean`; \} | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:67](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts#L67) |
| `restrictions.minimumLengthOfStay?` | `number` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:17](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts#L17) |
| `restrictions.maximumLengthOfStay?` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:18](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts#L18) |
| `restrictions.minimumAdvanceBookingDays?` | `number` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:19](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts#L19) |
| `restrictions.maximumAdvanceBookingDays?` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:20](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts#L20) |
| `restrictions.closedToArrival?` | `boolean` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:21](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts#L21) |
| `restrictions.closedToDeparture?` | `boolean` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:22](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts#L22) |
| `restrictions.stopSell?` | `boolean` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:23](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts#L23) |
