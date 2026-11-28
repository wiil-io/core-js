[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServiceScheduleException

# Type Alias: ServiceScheduleException

```ts
type ServiceScheduleException = {
  providerId?: string | null;
  serviceProviderId?: string | null;
  scheduleEntryId: string;
  localDate: string;
  isCancelled: boolean;
  startTimeOverride?: string | null;
  durationMinutesOverride?: number | null;
  capacityOverride?: number | null;
};
```

Defined in: src/core/business-mgt/service-management/service-scheduling.schema.ts:235

Date-specific cancellation or override of a recurring timetable entry.
Omitting providerId or serviceProviderId inherits the entry's value.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="providerid"></a> `providerId?` | `string` \| `null` | src/core/business-mgt/service-management/service-scheduling.schema.ts:29 |
| <a id="serviceproviderid"></a> `serviceProviderId?` | `string` \| `null` | src/core/business-mgt/service-management/service-scheduling.schema.ts:30 |
| <a id="scheduleentryid"></a> `scheduleEntryId` | `string` | src/core/business-mgt/service-management/service-scheduling.schema.ts:122 |
| <a id="localdate"></a> `localDate` | `string` | src/core/business-mgt/service-management/service-scheduling.schema.ts:123 |
| <a id="iscancelled"></a> `isCancelled` | `boolean` | src/core/business-mgt/service-management/service-scheduling.schema.ts:124 |
| <a id="starttimeoverride"></a> `startTimeOverride?` | `string` \| `null` | src/core/business-mgt/service-management/service-scheduling.schema.ts:125 |
| <a id="durationminutesoverride"></a> `durationMinutesOverride?` | `number` \| `null` | src/core/business-mgt/service-management/service-scheduling.schema.ts:126 |
| <a id="capacityoverride"></a> `capacityOverride?` | `number` \| `null` | src/core/business-mgt/service-management/service-scheduling.schema.ts:128 |
