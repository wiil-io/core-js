[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RentalReservationSlotQueryRequestSchema

# Variable: RentalReservationSlotQueryRequestSchema

```ts
const RentalReservationSlotQueryRequestSchema: ZodObject<RentalReservationSlotQueryRequest>;
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts:100](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts#L100)

Rental reservation slot query request schema.
Requests candidate rental slots for one rental resource. The return time is calculated from
the resource's pricing: give `durationMinutes` for hourly pricing or `pricingOptionId` for
fixed-option pricing — exactly one of the two.
