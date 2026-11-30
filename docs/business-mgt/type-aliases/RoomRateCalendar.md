[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RoomRateCalendar

# Type Alias: RoomRateCalendar

```ts
type RoomRateCalendar = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  locationId?: string | null;
  resourceId: string;
  ratePlanId: string;
  stayDate: string;
  currency: string;
  occupancyRates: {
     occupancy: number;
     amountBeforeTax: number;
     amountAfterTax?: number | null;
  }[];
  restrictions: {
     minimumLengthOfStay: number;
     maximumLengthOfStay?: number | null;
     minimumAdvanceBookingDays: number;
     maximumAdvanceBookingDays?: number | null;
     closedToArrival: boolean;
     closedToDeparture: boolean;
     stopSell: boolean;
  };
};
```

Defined in: src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:73

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/base.schema.ts#L10) |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:34 |
| <a id="resourceid"></a> `resourceId` | `string` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:35 |
| <a id="rateplanid"></a> `ratePlanId` | `string` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:36 |
| <a id="staydate"></a> `stayDate` | `string` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:37 |
| <a id="currency"></a> `currency` | `string` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:38 |
| <a id="occupancyrates"></a> `occupancyRates` | \{ `occupancy`: `number`; `amountBeforeTax`: `number`; `amountAfterTax?`: `number` \| `null`; \}[] | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:39 |
| <a id="restrictions"></a> `restrictions` | \{ `minimumLengthOfStay`: `number`; `maximumLengthOfStay?`: `number` \| `null`; `minimumAdvanceBookingDays`: `number`; `maximumAdvanceBookingDays?`: `number` \| `null`; `closedToArrival`: `boolean`; `closedToDeparture`: `boolean`; `stopSell`: `boolean`; \} | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:40 |
| `restrictions.minimumLengthOfStay` | `number` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:17 |
| `restrictions.maximumLengthOfStay?` | `number` \| `null` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:18 |
| `restrictions.minimumAdvanceBookingDays` | `number` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:19 |
| `restrictions.maximumAdvanceBookingDays?` | `number` \| `null` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:20 |
| `restrictions.closedToArrival` | `boolean` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:21 |
| `restrictions.closedToDeparture` | `boolean` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:22 |
| `restrictions.stopSell` | `boolean` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:23 |
