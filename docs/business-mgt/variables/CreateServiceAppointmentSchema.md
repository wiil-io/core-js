[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / CreateServiceAppointmentSchema

# Variable: CreateServiceAppointmentSchema

```ts
const CreateServiceAppointmentSchema: ZodObject<CreateServiceAppointment>;
```

Defined in: [src/core/business-mgt/service-management/service-appointment.schema.ts:122](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-appointment.schema.ts#L122)

Schema for creating a new service appointment.
Omits auto-generated fields, the platform-managed creation origin, event venue,
payment status and check-in, and cancelReason (set during cancellation).
