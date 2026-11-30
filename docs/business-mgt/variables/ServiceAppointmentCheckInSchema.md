[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServiceAppointmentCheckInSchema

# Variable: ServiceAppointmentCheckInSchema

```ts
const ServiceAppointmentCheckInSchema: ZodObject<ServiceAppointmentCheckIn>;
```

Defined in: [src/core/business-mgt/service-management/service-check-in.schema.ts:57](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-check-in.schema.ts#L57)

An appointment's check-in; null until the attendee has checked in. Set by the platform
through check-in only; read-only.
