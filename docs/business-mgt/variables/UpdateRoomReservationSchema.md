[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateRoomReservationSchema

# Variable: UpdateRoomReservationSchema

```ts
const UpdateRoomReservationSchema: ZodObject<UpdateRoomReservation>;
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:134](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L134)

Schema for updating an existing room reservation.
All fields optional except id; omitted fields are left unchanged.
A payment link is requested only when the reservation is created, so paymentLinkRequested is not accepted.
nightlyRate and discountRuleId set the price of the booked stay and are not returned as fields; the
reservation's ratePerNight and pricing carry the result. The API refuses them once the stay has a payment,
where an external system manages room prices, and for a discount the stay does not qualify for.
