[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RoomReservationOccupantInput

# Type Alias: RoomReservationOccupantInput

```ts
type RoomReservationOccupantInput = {
  customerId: string;
  role?:   | PRIMARY
     | ADDITIONAL;
};
```

Defined in: src/core/business-mgt/reservation-mgt/reservation-room-occupant.schema.ts:62

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="customerid"></a> `customerId` | `string` | src/core/business-mgt/reservation-mgt/reservation-room-occupant.schema.ts:11 |
| <a id="role"></a> `role?` | \| [`PRIMARY`](../enumerations/RoomReservationOccupantRole.md#primary) \| [`ADDITIONAL`](../enumerations/RoomReservationOccupantRole.md#additional) | src/core/business-mgt/reservation-mgt/reservation-room-occupant.schema.ts:12 |
