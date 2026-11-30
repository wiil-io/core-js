[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / SingleServiceEventScheduleEntry

# Type Alias: SingleServiceEventScheduleEntry

```ts
type SingleServiceEventScheduleEntry = {
  providerId?: string | null;
  serviceProviderId?: string | null;
  id: string;
  startTime: string;
  durationMinutes?: number | null;
  capacity?: number | null;
  localDate: string;
  isCancelled: boolean;
};
```

Defined in: [src/core/business-mgt/service-management/service-scheduling.schema.ts:234](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-scheduling.schema.ts#L234)

One-off dated event entry.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="providerid"></a> `providerId?` | `string` \| `null` | [src/core/business-mgt/service-management/service-scheduling.schema.ts:29](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-scheduling.schema.ts#L29) |
| <a id="serviceproviderid"></a> `serviceProviderId?` | `string` \| `null` | [src/core/business-mgt/service-management/service-scheduling.schema.ts:30](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-scheduling.schema.ts#L30) |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/service-management/service-scheduling.schema.ts:35](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-scheduling.schema.ts#L35) |
| <a id="starttime"></a> `startTime` | `string` | [src/core/business-mgt/service-management/service-scheduling.schema.ts:36](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-scheduling.schema.ts#L36) |
| <a id="durationminutes"></a> `durationMinutes?` | `number` \| `null` | [src/core/business-mgt/service-management/service-scheduling.schema.ts:37](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-scheduling.schema.ts#L37) |
| <a id="capacity"></a> `capacity?` | `number` \| `null` | [src/core/business-mgt/service-management/service-scheduling.schema.ts:39](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-scheduling.schema.ts#L39) |
| <a id="localdate"></a> `localDate` | `string` | [src/core/business-mgt/service-management/service-scheduling.schema.ts:104](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-scheduling.schema.ts#L104) |
| <a id="iscancelled"></a> `isCancelled` | `boolean` | [src/core/business-mgt/service-management/service-scheduling.schema.ts:105](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-scheduling.schema.ts#L105) |
