[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RoomReAssignment

# Type Alias: RoomReAssignment

```ts
type RoomReAssignment = {
  reservationId: string;
  fromRoomInstanceId?: string | null;
  toRoomInstanceId: string;
  reason?: string | null;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:144](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L144)

Schema for reassigning a room reservation to a different room instance.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="reservationid"></a> `reservationId` | `string` | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:130](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L130) |
| <a id="fromroominstanceid"></a> `fromRoomInstanceId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:131](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L131) |
| <a id="toroominstanceid"></a> `toRoomInstanceId` | `string` | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:132](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L132) |
| <a id="reason"></a> `reason?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:133](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L133) |
