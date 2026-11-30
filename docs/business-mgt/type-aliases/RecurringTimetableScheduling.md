[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RecurringTimetableScheduling

# Type Alias: RecurringTimetableScheduling

```ts
type RecurringTimetableScheduling = {
  mode: RECURRING_TIMETABLE;
  entries: {
     providerId?: string | null;
     serviceProviderId?: string | null;
     id: string;
     startTime: string;
     durationMinutes?: number | null;
     capacity?: number | null;
     daysOfWeek: number[];
     effectiveFrom?: string | null;
     effectiveUntil?: string | null;
  }[];
  exceptions: {
     providerId?: string | null;
     serviceProviderId?: string | null;
     scheduleEntryId: string;
     localDate: string;
     isCancelled: boolean;
     startTimeOverride?: string | null;
     durationMinutesOverride?: number | null;
     capacityOverride?: number | null;
  }[];
};
```

Defined in: [src/core/business-mgt/service-management/service-scheduling.schema.ts:237](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-scheduling.schema.ts#L237)

Recurring timetable scheduling. Entry IDs are unique; each exception references an existing
entry, and at most one exception exists per entry and local date.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="mode"></a> `mode` | [`RECURRING_TIMETABLE`](../enumerations/ServiceSchedulingMode.md#recurring_timetable) | [src/core/business-mgt/service-management/service-scheduling.schema.ts:153](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-scheduling.schema.ts#L153) |
| <a id="entries"></a> `entries` | \{ `providerId?`: `string` \| `null`; `serviceProviderId?`: `string` \| `null`; `id`: `string`; `startTime`: `string`; `durationMinutes?`: `number` \| `null`; `capacity?`: `number` \| `null`; `daysOfWeek`: `number`[]; `effectiveFrom?`: `string` \| `null`; `effectiveUntil?`: `string` \| `null`; \}[] | [src/core/business-mgt/service-management/service-scheduling.schema.ts:154](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-scheduling.schema.ts#L154) |
| <a id="exceptions"></a> `exceptions` | \{ `providerId?`: `string` \| `null`; `serviceProviderId?`: `string` \| `null`; `scheduleEntryId`: `string`; `localDate`: `string`; `isCancelled`: `boolean`; `startTimeOverride?`: `string` \| `null`; `durationMinutesOverride?`: `number` \| `null`; `capacityOverride?`: `number` \| `null`; \}[] | [src/core/business-mgt/service-management/service-scheduling.schema.ts:155](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-scheduling.schema.ts#L155) |
