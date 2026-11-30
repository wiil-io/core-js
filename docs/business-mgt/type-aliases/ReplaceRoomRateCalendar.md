[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ReplaceRoomRateCalendar

# Type Alias: ReplaceRoomRateCalendar

```ts
type ReplaceRoomRateCalendar = {
  locationId?: string | null;
  resourceId: string;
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
}[];
```

Defined in: src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:90

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| `locationId?` | `string` \| `null` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:34 |
| `resourceId` | `string` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:35 |
| `stayDate` | `string` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:37 |
| `currency` | `string` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:38 |
| `occupancyRates` | \{ `occupancy`: `number`; `amountBeforeTax`: `number`; `amountAfterTax?`: `number` \| `null`; \}[] | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:39 |
| `restrictions` | \{ `minimumLengthOfStay`: `number`; `maximumLengthOfStay?`: `number` \| `null`; `minimumAdvanceBookingDays`: `number`; `maximumAdvanceBookingDays?`: `number` \| `null`; `closedToArrival`: `boolean`; `closedToDeparture`: `boolean`; `stopSell`: `boolean`; \} | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:40 |
| `restrictions.minimumLengthOfStay` | `number` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:17 |
| `restrictions.maximumLengthOfStay?` | `number` \| `null` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:18 |
| `restrictions.minimumAdvanceBookingDays` | `number` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:19 |
| `restrictions.maximumAdvanceBookingDays?` | `number` \| `null` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:20 |
| `restrictions.closedToArrival` | `boolean` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:21 |
| `restrictions.closedToDeparture` | `boolean` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:22 |
| `restrictions.stopSell` | `boolean` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:23 |
