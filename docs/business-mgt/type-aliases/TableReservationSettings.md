[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / TableReservationSettings

# Type Alias: TableReservationSettings

```ts
type TableReservationSettings = {
  customerActivityPolicy: {
     creationLimits: {
        maxCount: number;
        windowMinutes: number;
     }[];
     maxOutstanding: number | null;
  };
  disableWebCatalog: boolean;
  settingType: ReservationSettingType;
  defaultDurationMinutes: number;
  turnoverMinutes: number;
  slotIntervalMinutes: number;
  maxPartySize?: number | null;
  advanceBookingDays: number;
  tableHoldMinutes: number;
  waitlistEnabled: boolean;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:279](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L279)

Table reservation settings schema.
Configures customer limits, catalog visibility, slot duration, turnover, party limits,
booking window, table holds, and waitlist for table reservations.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="customeractivitypolicy"></a> `customerActivityPolicy` | \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \} | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:113](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L113) |
| `customerActivityPolicy.creationLimits` | \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[] | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:30](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L30) |
| `customerActivityPolicy.maxOutstanding` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:45](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L45) |
| <a id="disablewebcatalog"></a> `disableWebCatalog` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:114](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L114) |
| <a id="settingtype"></a> `settingType` | [`ReservationSettingType`](../../type-definitions/enumerations/ReservationSettingType.md) | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:115](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L115) |
| <a id="defaultdurationminutes"></a> `defaultDurationMinutes` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:116](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L116) |
| <a id="turnoverminutes"></a> `turnoverMinutes` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:117](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L117) |
| <a id="slotintervalminutes"></a> `slotIntervalMinutes` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:118](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L118) |
| <a id="maxpartysize"></a> `maxPartySize?` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:119](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L119) |
| <a id="advancebookingdays"></a> `advanceBookingDays` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:120](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L120) |
| <a id="tableholdminutes"></a> `tableHoldMinutes` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:121](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L121) |
| <a id="waitlistenabled"></a> `waitlistEnabled` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:122](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L122) |
