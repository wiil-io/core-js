[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateTableReservationSchema

# Variable: UpdateTableReservationSchema

```ts
const UpdateTableReservationSchema: ZodObject<UpdateTableReservation>;
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:96](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L96)

Schema for updating an existing table reservation.
All fields optional except id; omitted fields are left unchanged.
A payment link is requested only when the reservation is created, so paymentLinkRequested is not accepted.
