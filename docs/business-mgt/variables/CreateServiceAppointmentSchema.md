[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / CreateServiceAppointmentSchema

# Variable: CreateServiceAppointmentSchema

```ts
const CreateServiceAppointmentSchema: ZodObject<CreateServiceAppointment>;
```

Defined in: [src/core/business-mgt/service-management/service-appointment.schema.ts:122](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L122)

Schema for creating a new service appointment.
Omits auto-generated fields, the platform-managed creation origin, event venue,
payment status and check-in, and cancelReason (set during cancellation).
