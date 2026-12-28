[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ReplaceRoomReservationOccupants

# Type Alias: ReplaceRoomReservationOccupants

```ts
type ReplaceRoomReservationOccupants = {
  customerId: string;
  role?:   | PRIMARY
     | ADDITIONAL;
}[];
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-room-occupant.schema.ts:65](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room-occupant.schema.ts#L65)

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| `customerId` | `string` | [src/core/business-mgt/reservation-mgt/reservation-room-occupant.schema.ts:11](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room-occupant.schema.ts#L11) |
| `role?` | \| [`PRIMARY`](../enumerations/RoomReservationOccupantRole.md#primary) \| [`ADDITIONAL`](../enumerations/RoomReservationOccupantRole.md#additional) | [src/core/business-mgt/reservation-mgt/reservation-room-occupant.schema.ts:12](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room-occupant.schema.ts#L12) |
