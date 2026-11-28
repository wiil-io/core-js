[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateRentalReservationSchema

# Variable: UpdateRentalReservationSchema

```ts
const UpdateRentalReservationSchema: ZodObject<UpdateRentalReservation>;
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:308](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L308)

Schema for updating an existing rental reservation.
All fields optional except id; omitted fields are left unchanged.
A payment link is requested only when the reservation is created, so paymentLinkRequested is not accepted.
