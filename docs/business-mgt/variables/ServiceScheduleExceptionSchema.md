[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServiceScheduleExceptionSchema

# Variable: ServiceScheduleExceptionSchema

```ts
const ServiceScheduleExceptionSchema: ZodObject<ServiceScheduleException>;
```

Defined in: [src/core/business-mgt/service-management/service-scheduling.schema.ts:121](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-scheduling.schema.ts#L121)

Date-specific cancellation or override of a recurring timetable entry.
Omitting providerId or serviceProviderId inherits the entry's value.
