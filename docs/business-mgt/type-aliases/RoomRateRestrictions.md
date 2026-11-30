[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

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

Defined in: [src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:72](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts#L72)

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="minimumlengthofstay"></a> `minimumLengthOfStay` | `number` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:17](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts#L17) |
| <a id="maximumlengthofstay"></a> `maximumLengthOfStay?` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:18](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts#L18) |
| <a id="minimumadvancebookingdays"></a> `minimumAdvanceBookingDays` | `number` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:19](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts#L19) |
| <a id="maximumadvancebookingdays"></a> `maximumAdvanceBookingDays?` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:20](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts#L20) |
| <a id="closedtoarrival"></a> `closedToArrival` | `boolean` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:21](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts#L21) |
| <a id="closedtodeparture"></a> `closedToDeparture` | `boolean` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:22](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts#L22) |
| <a id="stopsell"></a> `stopSell` | `boolean` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts:23](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/room-rates/room-rate-calendar.schema.ts#L23) |
