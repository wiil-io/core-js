[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / CreateRentalReservationSchema

# Variable: CreateRentalReservationSchema

```ts
const CreateRentalReservationSchema: ZodObject<CreateRentalReservation>;
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:301](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L301)

Schema for creating a new rental reservation.
Omits auto-generated and server-managed fields (creation origin, payment status, amount paid)
and requires a pricing snapshot.
