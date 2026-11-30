[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateAppointmentAdditionalInfo

# Type Alias: UpdateAppointmentAdditionalInfo

```ts
type UpdateAppointmentAdditionalInfo = {
  businessServiceId?: string;
  appointmentId?: string;
  customerId?: string;
  data?: Record<string, any>;
  id: string;
};
```

Defined in: [src/core/business-mgt/service-management/appointment-additional-info.schema.ts:91](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/appointment-additional-info.schema.ts#L91)

Schema for updating appointment additional info.
All fields optional except id (required).

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="businessserviceid"></a> `businessServiceId?` | `string` | [src/core/business-mgt/service-management/appointment-additional-info.schema.ts:57](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/appointment-additional-info.schema.ts#L57) |
| <a id="appointmentid"></a> `appointmentId?` | `string` | [src/core/business-mgt/service-management/appointment-additional-info.schema.ts:58](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/appointment-additional-info.schema.ts#L58) |
| <a id="customerid"></a> `customerId?` | `string` | [src/core/business-mgt/service-management/appointment-additional-info.schema.ts:59](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/appointment-additional-info.schema.ts#L59) |
| <a id="data"></a> `data?` | `Record`\<`string`, `any`\> | [src/core/business-mgt/service-management/appointment-additional-info.schema.ts:60](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/appointment-additional-info.schema.ts#L60) |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/service-management/appointment-additional-info.schema.ts:82](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/appointment-additional-info.schema.ts#L82) |
