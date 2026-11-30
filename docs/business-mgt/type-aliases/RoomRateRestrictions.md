[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RoomRateRestrictions

# Type Alias: RoomRateRestrictions

```ts
type RoomRateRestrictions = {
  minimumLengthOfStay: number;
  maximumLengthOfStay?: number | null;
  minimumAdvanceBookingDays: number;
  maximumAdvanceBookingDays?: number | null;
  closedToArrival: boolean;
  closedToDeparture: boolean;
  stopSell: boolean;
};
```

Defined in: src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:72

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="minimumlengthofstay"></a> `minimumLengthOfStay` | `number` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:17 |
| <a id="maximumlengthofstay"></a> `maximumLengthOfStay?` | `number` \| `null` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:18 |
| <a id="minimumadvancebookingdays"></a> `minimumAdvanceBookingDays` | `number` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:19 |
| <a id="maximumadvancebookingdays"></a> `maximumAdvanceBookingDays?` | `number` \| `null` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:20 |
| <a id="closedtoarrival"></a> `closedToArrival` | `boolean` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:21 |
| <a id="closedtodeparture"></a> `closedToDeparture` | `boolean` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:22 |
| <a id="stopsell"></a> `stopSell` | `boolean` | src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:23 |
