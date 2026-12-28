[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServiceAppointmentCheckInSchema

# Variable: ServiceAppointmentCheckInSchema

```ts
const ServiceAppointmentCheckInSchema: ZodObject<ServiceAppointmentCheckIn>;
```

Defined in: [src/core/business-mgt/service-management/service-check-in.schema.ts:57](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/service-check-in.schema.ts#L57)

An appointment's check-in; null until the attendee has checked in. Set by the platform
through check-in only; read-only.
