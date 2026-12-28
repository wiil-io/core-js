[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServiceScheduleExceptionSchema

# Variable: ServiceScheduleExceptionSchema

```ts
const ServiceScheduleExceptionSchema: ZodObject<ServiceScheduleException>;
```

Defined in: [src/core/business-mgt/service-management/service-scheduling.schema.ts:121](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/service-scheduling.schema.ts#L121)

Date-specific cancellation or override of a recurring timetable entry.
Omitting providerId or serviceProviderId inherits the entry's value.
