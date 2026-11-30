[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateTableReservationSettings

# Type Alias: UpdateTableReservationSettings

```ts
type UpdateTableReservationSettings = {
  maxPartySize?: number | null;
  customerActivityPolicy?: {
     creationLimits: {
        maxCount: number;
        windowMinutes: number;
     }[];
     maxOutstanding: number | null;
  };
  disableWebCatalog?: boolean;
  settingType?:   | CAPACITY
     | RESOURCE_SPECIFIC;
  defaultDurationMinutes?: number;
  turnoverMinutes?: number;
  slotIntervalMinutes?: number;
  advanceBookingDays?: number;
  tableHoldMinutes?: number;
  waitlistEnabled?: boolean;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:282](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L282)

Partial table reservation settings update.
Omitted fields are left unchanged; no defaults are applied.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="maxpartysize"></a> `maxPartySize?` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:119](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L119) |
| <a id="customeractivitypolicy"></a> `customerActivityPolicy?` | \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \} | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:182](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L182) |
| `customerActivityPolicy.creationLimits` | \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[] | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:30](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L30) |
| `customerActivityPolicy.maxOutstanding` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:45](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L45) |
| <a id="disablewebcatalog"></a> `disableWebCatalog?` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:183](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L183) |
| <a id="settingtype"></a> `settingType?` | \| [`CAPACITY`](../../type-definitions/enumerations/ReservationSettingType.md#capacity) \| [`RESOURCE_SPECIFIC`](../../type-definitions/enumerations/ReservationSettingType.md#resource_specific) | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:184](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L184) |
| <a id="defaultdurationminutes"></a> `defaultDurationMinutes?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:185](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L185) |
| <a id="turnoverminutes"></a> `turnoverMinutes?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:186](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L186) |
| <a id="slotintervalminutes"></a> `slotIntervalMinutes?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:187](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L187) |
| <a id="advancebookingdays"></a> `advanceBookingDays?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:188](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L188) |
| <a id="tableholdminutes"></a> `tableHoldMinutes?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:189](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L189) |
| <a id="waitlistenabled"></a> `waitlistEnabled?` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:190](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L190) |
