[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServiceCandidateSlotSchema

# Variable: ServiceCandidateSlotSchema

```ts
const ServiceCandidateSlotSchema: ZodObject<ServiceCandidateSlot>;
```

Defined in: [src/core/business-mgt/service-management/service-slot-query.schema.ts:93](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-slot-query.schema.ts#L93)

Service candidate slot schema.
Represents an available time slot for booking.

Minute-of-day values are relative to the requested local date; a slot that
runs past midnight carries a 1440-minute offset for the next day.
