[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServiceAppointmentCheckInSchema

# Variable: ServiceAppointmentCheckInSchema

```ts
const ServiceAppointmentCheckInSchema: ZodObject<ServiceAppointmentCheckIn>;
```

Defined in: [src/core/business-mgt/service-management/service-check-in.schema.ts:57](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-check-in.schema.ts#L57)

An appointment's check-in; null until the attendee has checked in. Set by the platform
through check-in only; read-only.
