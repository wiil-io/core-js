[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateTableReservationSchema

# Variable: UpdateTableReservationSchema

```ts
const UpdateTableReservationSchema: ZodObject<UpdateTableReservation>;
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:96](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L96)

Schema for updating an existing table reservation.
All fields optional except id; omitted fields are left unchanged.
A payment link is requested only when the reservation is created, so paymentLinkRequested is not accepted.
