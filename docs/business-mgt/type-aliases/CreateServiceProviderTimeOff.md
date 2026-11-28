[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / CreateServiceProviderTimeOff

# Type Alias: CreateServiceProviderTimeOff

```ts
type CreateServiceProviderTimeOff = {
  providerId: string;
  type: ServiceProviderTimeOffType;
  startDate: number;
  endDate: number;
  reason?: string | null;
  status?:   | APPROVED
     | PENDING
     | REJECTED;
  recurrence?:   | {
     dayOfWeek: string[];
   }
     | null;
};
```

Defined in: [src/core/business-mgt/service-management/service-time-off.schema.ts:111](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/service-management/service-time-off.schema.ts#L111)

Schema for creating a new service provider time off record.
Omits auto-generated fields.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="providerid"></a> `providerId` | `string` | [src/core/business-mgt/service-management/service-time-off.schema.ts:50](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/service-management/service-time-off.schema.ts#L50) |
| <a id="type"></a> `type` | [`ServiceProviderTimeOffType`](../../type-definitions/enumerations/ServiceProviderTimeOffType.md) | [src/core/business-mgt/service-management/service-time-off.schema.ts:51](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/service-management/service-time-off.schema.ts#L51) |
| <a id="startdate"></a> `startDate` | `number` | [src/core/business-mgt/service-management/service-time-off.schema.ts:52](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/service-management/service-time-off.schema.ts#L52) |
| <a id="enddate"></a> `endDate` | `number` | [src/core/business-mgt/service-management/service-time-off.schema.ts:53](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/service-management/service-time-off.schema.ts#L53) |
| <a id="reason"></a> `reason?` | `string` \| `null` | [src/core/business-mgt/service-management/service-time-off.schema.ts:54](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/service-management/service-time-off.schema.ts#L54) |
| <a id="status"></a> `status?` | \| [`APPROVED`](../../type-definitions/enumerations/ServiceProviderTimeOffStatus.md#approved) \| [`PENDING`](../../type-definitions/enumerations/ServiceProviderTimeOffStatus.md#pending) \| [`REJECTED`](../../type-definitions/enumerations/ServiceProviderTimeOffStatus.md#rejected) | [src/core/business-mgt/service-management/service-time-off.schema.ts:55](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/service-management/service-time-off.schema.ts#L55) |
| <a id="recurrence"></a> `recurrence?` | \| \{ `dayOfWeek`: `string`[]; \} \| `null` | [src/core/business-mgt/service-management/service-time-off.schema.ts:56](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/service-management/service-time-off.schema.ts#L56) |
