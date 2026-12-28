[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServiceBookingRules

# Type Alias: ServiceBookingRules

```ts
type ServiceBookingRules = {
  onlineEnabled: boolean;
  existingOnly: boolean;
  requiresConsult: boolean;
  maxDaysOut: number;
  minNoticeHours: number;
  lateCancelHours: number;
};
```

Defined in: [src/core/business-mgt/bookings.shared.schema.ts:52](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/bookings.shared.schema.ts#L52)

Service booking rules schema.
Configures online booking availability, customer restrictions, and cancellation policies.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="onlineenabled"></a> `onlineEnabled` | `boolean` | [src/core/business-mgt/bookings.shared.schema.ts:40](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/bookings.shared.schema.ts#L40) |
| <a id="existingonly"></a> `existingOnly` | `boolean` | [src/core/business-mgt/bookings.shared.schema.ts:41](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/bookings.shared.schema.ts#L41) |
| <a id="requiresconsult"></a> `requiresConsult` | `boolean` | [src/core/business-mgt/bookings.shared.schema.ts:42](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/bookings.shared.schema.ts#L42) |
| <a id="maxdaysout"></a> `maxDaysOut` | `number` | [src/core/business-mgt/bookings.shared.schema.ts:43](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/bookings.shared.schema.ts#L43) |
| <a id="minnoticehours"></a> `minNoticeHours` | `number` | [src/core/business-mgt/bookings.shared.schema.ts:44](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/bookings.shared.schema.ts#L44) |
| <a id="latecancelhours"></a> `lateCancelHours` | `number` | [src/core/business-mgt/bookings.shared.schema.ts:45](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/bookings.shared.schema.ts#L45) |
