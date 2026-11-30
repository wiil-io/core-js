[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / CreateServiceAppointmentSchema

# Variable: CreateServiceAppointmentSchema

```ts
const CreateServiceAppointmentSchema: ZodObject<CreateServiceAppointment>;
```

Defined in: [src/core/business-mgt/service-management/service-appointment.schema.ts:122](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-appointment.schema.ts#L122)

Schema for creating a new service appointment.
Omits auto-generated fields, the platform-managed creation origin, event venue,
payment status and check-in, and cancelReason (set during cancellation).
