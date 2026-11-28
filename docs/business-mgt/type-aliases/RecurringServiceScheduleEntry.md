[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RecurringServiceScheduleEntry

# Type Alias: RecurringServiceScheduleEntry

```ts
type RecurringServiceScheduleEntry = {
  providerId?: string | null;
  serviceProviderId?: string | null;
  id: string;
  startTime: string;
  durationMinutes?: number | null;
  capacity?: number | null;
  daysOfWeek: number[];
  effectiveFrom?: string | null;
  effectiveUntil?: string | null;
};
```

Defined in: src/core/business-mgt/service-management/service-scheduling.schema.ts:233

Recurring timetable entry.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="providerid"></a> `providerId?` | `string` \| `null` | src/core/business-mgt/service-management/service-scheduling.schema.ts:29 |
| <a id="serviceproviderid"></a> `serviceProviderId?` | `string` \| `null` | src/core/business-mgt/service-management/service-scheduling.schema.ts:30 |
| <a id="id"></a> `id` | `string` | src/core/business-mgt/service-management/service-scheduling.schema.ts:35 |
| <a id="starttime"></a> `startTime` | `string` | src/core/business-mgt/service-management/service-scheduling.schema.ts:36 |
| <a id="durationminutes"></a> `durationMinutes?` | `number` \| `null` | src/core/business-mgt/service-management/service-scheduling.schema.ts:37 |
| <a id="capacity"></a> `capacity?` | `number` \| `null` | src/core/business-mgt/service-management/service-scheduling.schema.ts:39 |
| <a id="daysofweek"></a> `daysOfWeek` | `number`[] | src/core/business-mgt/service-management/service-scheduling.schema.ts:75 |
| <a id="effectivefrom"></a> `effectiveFrom?` | `string` \| `null` | src/core/business-mgt/service-management/service-scheduling.schema.ts:78 |
| <a id="effectiveuntil"></a> `effectiveUntil?` | `string` \| `null` | src/core/business-mgt/service-management/service-scheduling.schema.ts:79 |
