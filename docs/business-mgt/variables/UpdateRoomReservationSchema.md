[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateRoomReservationSchema

# Variable: UpdateRoomReservationSchema

```ts
const UpdateRoomReservationSchema: ZodObject<UpdateRoomReservation>;
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:118](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L118)

Schema for updating an existing room reservation.
All fields optional except id; omitted fields are left unchanged.
A payment link is requested only when the reservation is created, so paymentLinkRequested is not accepted.
