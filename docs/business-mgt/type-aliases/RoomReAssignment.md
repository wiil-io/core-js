[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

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

Defined in: [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:162](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L162)

Schema for reassigning a room reservation to a different room instance.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="reservationid"></a> `reservationId` | `string` | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:147](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L147) |
| <a id="fromroominstanceid"></a> `fromRoomInstanceId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:148](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L148) |
| <a id="toroominstanceid"></a> `toRoomInstanceId` | `string` | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:149](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L149) |
| <a id="reason"></a> `reason?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:150](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L150) |
