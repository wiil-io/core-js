[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServiceAvailability

# Type Alias: ServiceAvailability

```ts
type ServiceAvailability = {
  mode: ServiceAvailabilityMode;
  weeklySchedule?: Record<string, {
     isOpen: boolean;
     startTime: string;
     endTime: string;
  }>;
  dateRanges?: {
     startDate: string;
     endDate: string;
     isExclusion: boolean;
  }[];
};
```

Defined in: [src/core/business-mgt/service-management/business-service-config.schema.ts:181](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/business-service-config.schema.ts#L181)

Service availability schema.
Configures when a service is available for booking.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="mode"></a> `mode` | [`ServiceAvailabilityMode`](../enumerations/ServiceAvailabilityMode.md) | [src/core/business-mgt/service-management/business-service-config.schema.ts:164](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/business-service-config.schema.ts#L164) |
| <a id="weeklyschedule"></a> `weeklySchedule?` | `Record`\<`string`, \{ `isOpen`: `boolean`; `startTime`: `string`; `endTime`: `string`; \}\> | [src/core/business-mgt/service-management/business-service-config.schema.ts:166](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/business-service-config.schema.ts#L166) |
| <a id="dateranges"></a> `dateRanges?` | \{ `startDate`: `string`; `endDate`: `string`; `isExclusion`: `boolean`; \}[] | [src/core/business-mgt/service-management/business-service-config.schema.ts:168](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/business-service-config.schema.ts#L168) |
