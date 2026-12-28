[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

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

Defined in: [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:290](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L290)

Partial table reservation settings update.
Omitted fields are left unchanged; no defaults are applied.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="maxpartysize"></a> `maxPartySize?` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:121](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L121) |
| <a id="customeractivitypolicy"></a> `customerActivityPolicy?` | \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \} | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:190](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L190) |
| `customerActivityPolicy.creationLimits` | \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[] | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:32](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L32) |
| `customerActivityPolicy.maxOutstanding` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:47](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L47) |
| <a id="disablewebcatalog"></a> `disableWebCatalog?` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:191](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L191) |
| <a id="settingtype"></a> `settingType?` | \| [`CAPACITY`](../../type-definitions/enumerations/ReservationSettingType.md#capacity) \| [`RESOURCE_SPECIFIC`](../../type-definitions/enumerations/ReservationSettingType.md#resource_specific) | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:192](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L192) |
| <a id="defaultdurationminutes"></a> `defaultDurationMinutes?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:193](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L193) |
| <a id="turnoverminutes"></a> `turnoverMinutes?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:194](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L194) |
| <a id="slotintervalminutes"></a> `slotIntervalMinutes?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:195](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L195) |
| <a id="advancebookingdays"></a> `advanceBookingDays?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:196](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L196) |
| <a id="tableholdminutes"></a> `tableHoldMinutes?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:197](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L197) |
| <a id="waitlistenabled"></a> `waitlistEnabled?` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:198](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L198) |
