[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RecurringTimetableSchedulingSchema

# Variable: RecurringTimetableSchedulingSchema

```ts
const RecurringTimetableSchedulingSchema: ZodObject<RecurringTimetableScheduling>;
```

Defined in: [src/core/business-mgt/service-management/service-scheduling.schema.ts:152](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/service-management/service-scheduling.schema.ts#L152)

Recurring timetable scheduling. Entry IDs are unique; each exception references an existing
entry, and at most one exception exists per entry and local date.
