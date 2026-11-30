[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / CreateRoomReservationOccupant

# Type Alias: CreateRoomReservationOccupant

```ts
type CreateRoomReservationOccupant = {
  reservationId: string;
  customerId: string;
  role?:   | PRIMARY
     | ADDITIONAL;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-room-occupant.schema.ts:59](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-room-occupant.schema.ts#L59)

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="reservationid"></a> `reservationId` | `string` | [src/core/business-mgt/reservation-mgt/reservation-room-occupant.schema.ts:10](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-room-occupant.schema.ts#L10) |
| <a id="customerid"></a> `customerId` | `string` | [src/core/business-mgt/reservation-mgt/reservation-room-occupant.schema.ts:11](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-room-occupant.schema.ts#L11) |
| <a id="role"></a> `role?` | \| [`PRIMARY`](../enumerations/RoomReservationOccupantRole.md#primary) \| [`ADDITIONAL`](../enumerations/RoomReservationOccupantRole.md#additional) | [src/core/business-mgt/reservation-mgt/reservation-room-occupant.schema.ts:12](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-room-occupant.schema.ts#L12) |
