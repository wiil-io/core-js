[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / SingleEventScheduling

# Type Alias: SingleEventScheduling

```ts
type SingleEventScheduling = {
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
};
```

Defined in: [src/core/business-mgt/service-management/service-scheduling.schema.ts:238](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/service-management/service-scheduling.schema.ts#L238)

Single-event scheduling. Event IDs are unique.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="mode"></a> `mode` | [`SINGLE_EVENT`](../enumerations/ServiceSchedulingMode.md#single_event) | [src/core/business-mgt/service-management/service-scheduling.schema.ts:207](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/service-management/service-scheduling.schema.ts#L207) |
| <a id="events"></a> `events` | \{ `providerId?`: `string` \| `null`; `serviceProviderId?`: `string` \| `null`; `id`: `string`; `startTime`: `string`; `durationMinutes?`: `number` \| `null`; `capacity?`: `number` \| `null`; `localDate`: `string`; `isCancelled`: `boolean`; \}[] | [src/core/business-mgt/service-management/service-scheduling.schema.ts:208](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/service-management/service-scheduling.schema.ts#L208) |
