[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateRoomReservationSettings

# Type Alias: UpdateRoomReservationSettings

```ts
type UpdateRoomReservationSettings = {
  maxStayNights?: number | null;
  customerActivityPolicy?: {
     creationLimits: {
        maxCount: number;
        windowMinutes: number;
     }[];
     maxOutstanding: number | null;
  };
  disableWebCatalog?: boolean;
  checkInTime?: string;
  checkOutTime?: string;
  minStayNights?: number;
  advanceBookingDays?: number;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:283](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L283)

Partial room reservation settings update.
Omitted fields are left unchanged; no defaults are applied.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="maxstaynights"></a> `maxStayNights?` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:145](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L145) |
| <a id="customeractivitypolicy"></a> `customerActivityPolicy?` | \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \} | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:198](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L198) |
| `customerActivityPolicy.creationLimits` | \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[] | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:30](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L30) |
| `customerActivityPolicy.maxOutstanding` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:45](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L45) |
| <a id="disablewebcatalog"></a> `disableWebCatalog?` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:199](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L199) |
| <a id="checkintime"></a> `checkInTime?` | `string` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:200](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L200) |
| <a id="checkouttime"></a> `checkOutTime?` | `string` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:201](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L201) |
| <a id="minstaynights"></a> `minStayNights?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:202](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L202) |
| <a id="advancebookingdays"></a> `advanceBookingDays?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:203](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L203) |
