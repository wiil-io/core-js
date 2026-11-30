[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateRentalReservationSchema

# Variable: UpdateRentalReservationSchema

```ts
const UpdateRentalReservationSchema: ZodObject<UpdateRentalReservation>;
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:308](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L308)

Schema for updating an existing rental reservation.
All fields optional except id; omitted fields are left unchanged.
A payment link is requested only when the reservation is created, so paymentLinkRequested is not accepted.
