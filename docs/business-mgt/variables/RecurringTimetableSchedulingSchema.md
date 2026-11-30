[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RecurringTimetableSchedulingSchema

# Variable: RecurringTimetableSchedulingSchema

```ts
const RecurringTimetableSchedulingSchema: ZodObject<RecurringTimetableScheduling>;
```

Defined in: [src/core/business-mgt/service-management/service-scheduling.schema.ts:152](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-scheduling.schema.ts#L152)

Recurring timetable scheduling. Entry IDs are unique; each exception references an existing
entry, and at most one exception exists per entry and local date.
