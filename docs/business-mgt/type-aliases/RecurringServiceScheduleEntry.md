[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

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

Defined in: [src/core/business-mgt/service-management/service-scheduling.schema.ts:233](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-scheduling.schema.ts#L233)

Recurring timetable entry.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="providerid"></a> `providerId?` | `string` \| `null` | [src/core/business-mgt/service-management/service-scheduling.schema.ts:29](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-scheduling.schema.ts#L29) |
| <a id="serviceproviderid"></a> `serviceProviderId?` | `string` \| `null` | [src/core/business-mgt/service-management/service-scheduling.schema.ts:30](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-scheduling.schema.ts#L30) |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/service-management/service-scheduling.schema.ts:35](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-scheduling.schema.ts#L35) |
| <a id="starttime"></a> `startTime` | `string` | [src/core/business-mgt/service-management/service-scheduling.schema.ts:36](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-scheduling.schema.ts#L36) |
| <a id="durationminutes"></a> `durationMinutes?` | `number` \| `null` | [src/core/business-mgt/service-management/service-scheduling.schema.ts:37](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-scheduling.schema.ts#L37) |
| <a id="capacity"></a> `capacity?` | `number` \| `null` | [src/core/business-mgt/service-management/service-scheduling.schema.ts:39](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-scheduling.schema.ts#L39) |
| <a id="daysofweek"></a> `daysOfWeek` | `number`[] | [src/core/business-mgt/service-management/service-scheduling.schema.ts:75](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-scheduling.schema.ts#L75) |
| <a id="effectivefrom"></a> `effectiveFrom?` | `string` \| `null` | [src/core/business-mgt/service-management/service-scheduling.schema.ts:78](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-scheduling.schema.ts#L78) |
| <a id="effectiveuntil"></a> `effectiveUntil?` | `string` \| `null` | [src/core/business-mgt/service-management/service-scheduling.schema.ts:79](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-scheduling.schema.ts#L79) |
