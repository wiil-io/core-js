[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RoomReservationFilters

# Interface: RoomReservationFilters

Defined in: [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:154](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L154)

Room reservation filter options.
 RoomReservationFilters

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="search"></a> `search?` | `string` | Text search across room reservation fields | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:156](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L156) |
| <a id="locationid"></a> `locationId?` | `string` | Filter by business location ID | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:158](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L158) |
| <a id="channelid"></a> `channelId?` | `string` | Filter by booking channel ID | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:160](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L160) |
| <a id="resourceid"></a> `resourceId?` | `string` | Filter by room resource ID | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:162](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L162) |
| <a id="primaryguestid"></a> `primaryGuestId?` | `string` | Filter by primary guest/customer ID | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:164](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L164) |
| <a id="status"></a> `status?` | [`ReservationStatus`](../../type-definitions/enumerations/ReservationStatus.md)[] | Filter by reservation statuses | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:166](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L166) |
| <a id="paymentstatus"></a> `paymentStatus?` | [`PaymentStatus`](../../type-definitions/enumerations/PaymentStatus.md)[] | Filter by payment statuses | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:168](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L168) |
| <a id="daterange"></a> `dateRange?` | \{ `start?`: `number`; `end?`: `number`; \} | Filter by check-in timestamp range | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:170](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L170) |
| `dateRange.start?` | `number` | - | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:170](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L170) |
| `dateRange.end?` | `number` | - | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:170](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L170) |
| <a id="enddaterange"></a> `endDateRange?` | \{ `start?`: `number`; `end?`: `number`; \} | Filter by scheduled check-out timestamp range (inclusive), independent of the check-in dateRange | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:172](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L172) |
| `endDateRange.start?` | `number` | - | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:172](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L172) |
| `endDateRange.end?` | `number` | - | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:172](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L172) |
| <a id="externalsource"></a> `externalSource?` | `string` | Filter by external source platform | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:174](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L174) |
