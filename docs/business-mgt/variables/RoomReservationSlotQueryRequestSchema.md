[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RoomReservationSlotQueryRequestSchema

# Variable: RoomReservationSlotQueryRequestSchema

```ts
const RoomReservationSlotQueryRequestSchema: ZodObject<RoomReservationSlotQueryRequest>;
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts:85](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts#L85)

Room reservation slot query request schema.
Requests candidate room stay slots for a business-local check-in date. To price a change of a booked stay
before saving it, name the stay in `excludeReservationId`; `nightlyRate` and `discountRuleId` are accepted
only with it.
