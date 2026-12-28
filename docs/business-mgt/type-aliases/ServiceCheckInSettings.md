[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServiceCheckInSettings

# Type Alias: ServiceCheckInSettings

```ts
type ServiceCheckInSettings = {
  requireConfirmedBooking: boolean;
  opensMinutesBefore: number;
  closesMinutesAfterEnd: number;
  attendance: ServiceCheckInAttendance;
};
```

Defined in: [src/core/business-mgt/service-management/service-check-in.schema.ts:92](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-check-in.schema.ts#L92)

When and how a class or service accepts check-in. Absent settings use the defaults.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="requireconfirmedbooking"></a> `requireConfirmedBooking` | `boolean` | [src/core/business-mgt/service-management/service-check-in.schema.ts:77](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-check-in.schema.ts#L77) |
| <a id="opensminutesbefore"></a> `opensMinutesBefore` | `number` | [src/core/business-mgt/service-management/service-check-in.schema.ts:79](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-check-in.schema.ts#L79) |
| <a id="closesminutesafterend"></a> `closesMinutesAfterEnd` | `number` | [src/core/business-mgt/service-management/service-check-in.schema.ts:81](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-check-in.schema.ts#L81) |
| <a id="attendance"></a> `attendance` | [`ServiceCheckInAttendance`](../enumerations/ServiceCheckInAttendance.md) | [src/core/business-mgt/service-management/service-check-in.schema.ts:83](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-check-in.schema.ts#L83) |
