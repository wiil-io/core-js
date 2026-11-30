[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServiceSchedulingConfiguration

# Type Alias: ServiceSchedulingConfiguration

```ts
type ServiceSchedulingConfiguration = 
  | {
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
}
  | {
  mode: SINGLE_EVENT;
  events: {
     providerId?: string | null;
     serviceProviderId?: string | null;
     id: string;
     startTime: string;
     durationMinutes?: number | null;
     capacity?: number | null;
     localDate: string;
     isCancelled: boolean;
  }[];
}
  | {
  mode: FLEXIBLE_APPOINTMENT;
};
```

Defined in: [src/core/business-mgt/service-management/service-scheduling.schema.ts:239](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-scheduling.schema.ts#L239)

Service scheduling configuration, discriminated by `mode`.
