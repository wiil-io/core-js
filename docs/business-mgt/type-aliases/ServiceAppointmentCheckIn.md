[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServiceAppointmentCheckIn

# Type Alias: ServiceAppointmentCheckIn

```ts
type ServiceAppointmentCheckIn = {
  checkedInAt: number;
  checkedInBy: string;
  method: ServiceAppointmentCheckInMethod;
  accessEventId: string | null;
};
```

Defined in: [src/core/business-mgt/service-management/service-check-in.schema.ts:91](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/service-management/service-check-in.schema.ts#L91)

An appointment's check-in; null until the attendee has checked in. Set by the platform
through check-in only; read-only.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="checkedinat"></a> `checkedInAt` | `number` | [src/core/business-mgt/service-management/service-check-in.schema.ts:58](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/service-management/service-check-in.schema.ts#L58) |
| <a id="checkedinby"></a> `checkedInBy` | `string` | [src/core/business-mgt/service-management/service-check-in.schema.ts:59](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/service-management/service-check-in.schema.ts#L59) |
| <a id="method"></a> `method` | [`ServiceAppointmentCheckInMethod`](../enumerations/ServiceAppointmentCheckInMethod.md) | [src/core/business-mgt/service-management/service-check-in.schema.ts:60](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/service-management/service-check-in.schema.ts#L60) |
| <a id="accesseventid"></a> `accessEventId` | `string` \| `null` | [src/core/business-mgt/service-management/service-check-in.schema.ts:61](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/service-management/service-check-in.schema.ts#L61) |
