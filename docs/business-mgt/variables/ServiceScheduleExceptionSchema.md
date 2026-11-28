[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServiceScheduleExceptionSchema

# Variable: ServiceScheduleExceptionSchema

```ts
const ServiceScheduleExceptionSchema: ZodObject<ServiceScheduleException>;
```

Defined in: src/core/business-mgt/service-management/service-scheduling.schema.ts:121

Date-specific cancellation or override of a recurring timetable entry.
Omitting providerId or serviceProviderId inherits the entry's value.
