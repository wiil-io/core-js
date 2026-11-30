[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServiceAppointmentCheckInSchema

# Variable: ServiceAppointmentCheckInSchema

```ts
const ServiceAppointmentCheckInSchema: ZodObject<ServiceAppointmentCheckIn>;
```

Defined in: [src/core/business-mgt/service-management/service-check-in.schema.ts:57](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-check-in.schema.ts#L57)

An appointment's check-in; null until the attendee has checked in. Set by the platform
through check-in only; read-only.
