[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RoomReservationFilters

# Interface: RoomReservationFilters

Defined in: [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:172](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L172)

Room reservation filter options.
 RoomReservationFilters

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="search"></a> `search?` | `string` | Text search across room reservation fields | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:174](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L174) |
| <a id="locationid"></a> `locationId?` | `string` | Filter by business location ID | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:176](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L176) |
| <a id="channelid"></a> `channelId?` | `string` | Filter by booking channel ID | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:178](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L178) |
| <a id="resourceid"></a> `resourceId?` | `string` | Filter by room resource ID | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:180](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L180) |
| <a id="primaryguestid"></a> `primaryGuestId?` | `string` | Filter by primary guest/customer ID | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:182](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L182) |
| <a id="status"></a> `status?` | [`ReservationStatus`](../../type-definitions/enumerations/ReservationStatus.md)[] | Filter by reservation statuses | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:184](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L184) |
| <a id="paymentstatus"></a> `paymentStatus?` | [`PaymentStatus`](../../type-definitions/enumerations/PaymentStatus.md)[] | Filter by payment statuses | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:186](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L186) |
| <a id="daterange"></a> `dateRange?` | \{ `start?`: `number`; `end?`: `number`; \} | Filter by check-in timestamp range | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:188](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L188) |
| `dateRange.start?` | `number` | - | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:188](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L188) |
| `dateRange.end?` | `number` | - | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:188](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L188) |
| <a id="enddaterange"></a> `endDateRange?` | \{ `start?`: `number`; `end?`: `number`; \} | Filter by scheduled check-out timestamp range (inclusive), independent of the check-in dateRange | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:190](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L190) |
| `endDateRange.start?` | `number` | - | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:190](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L190) |
| `endDateRange.end?` | `number` | - | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:190](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L190) |
| <a id="externalsource"></a> `externalSource?` | `string` | Filter by external source platform | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:192](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L192) |
