[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / CreateRentalReservationSchema

# Variable: CreateRentalReservationSchema

```ts
const CreateRentalReservationSchema: ZodObject<CreateRentalReservation>;
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:301](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L301)

Schema for creating a new rental reservation.
Omits auto-generated and server-managed fields (creation origin, payment status, amount paid)
and requires a pricing snapshot.
