[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateReservationSettings

# Type Alias: UpdateReservationSettings

```ts
type UpdateReservationSettings = {
  locationId?: string | null;
  supportTableReservations?: boolean;
  supportRoomReservations?: boolean;
  supportRentalReservations?: boolean;
  id: string;
  table?:   | {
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
   }
     | null;
  room?:   | {
     maxStayNights?: number | null;
     seasons?: {
        name: string;
        firstDate: string;
        lastDate: string;
        percentChange: number;
        repeatsYearly: boolean;
     }[];
     pricesManagedBy?:   | WIIL
        | EXTERNAL
        | null;
     externalRatePlanId?: string | null;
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
   }
     | null;
  rental?:   | {
     defaultDepositPercent?: number | null;
     lateFeePolicy?: {
        enabled?: boolean;
        graceMinutes?: number;
        amount?: number;
     };
     customerActivityPolicy?: {
        creationLimits: {
           maxCount: number;
           windowMinutes: number;
        }[];
        maxOutstanding: number | null;
     };
     disableWebCatalog?: boolean;
     requireWaiver?: boolean;
     requireIdVerification?: boolean;
   }
     | null;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:295](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L295)

Schema for updating reservation settings.
All fields optional except id. Supplied table, room, and rental sections are partial:
omitted nested fields are left unchanged and no defaults are applied.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:245](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L245) |
| <a id="supporttablereservations"></a> `supportTableReservations?` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:249](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L249) |
| <a id="supportroomreservations"></a> `supportRoomReservations?` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:250](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L250) |
| <a id="supportrentalreservations"></a> `supportRentalReservations?` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:251](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L251) |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:276](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L276) |
| <a id="table"></a> `table?` | \| \{ `maxPartySize?`: `number` \| `null`; `customerActivityPolicy?`: \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \}; `disableWebCatalog?`: `boolean`; `settingType?`: \| [`CAPACITY`](../../type-definitions/enumerations/ReservationSettingType.md#capacity) \| [`RESOURCE_SPECIFIC`](../../type-definitions/enumerations/ReservationSettingType.md#resource_specific); `defaultDurationMinutes?`: `number`; `turnoverMinutes?`: `number`; `slotIntervalMinutes?`: `number`; `advanceBookingDays?`: `number`; `tableHoldMinutes?`: `number`; `waitlistEnabled?`: `boolean`; \} \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:277](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L277) |
| <a id="room"></a> `room?` | \| \{ `maxStayNights?`: `number` \| `null`; `seasons?`: \{ `name`: `string`; `firstDate`: `string`; `lastDate`: `string`; `percentChange`: `number`; `repeatsYearly`: `boolean`; \}[]; `pricesManagedBy?`: \| [`WIIL`](../enumerations/RoomPriceManager.md#wiil) \| [`EXTERNAL`](../enumerations/RoomPriceManager.md#external) \| `null`; `externalRatePlanId?`: `string` \| `null`; `customerActivityPolicy?`: \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \}; `disableWebCatalog?`: `boolean`; `checkInTime?`: `string`; `checkOutTime?`: `string`; `minStayNights?`: `number`; `advanceBookingDays?`: `number`; \} \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:278](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L278) |
| <a id="rental"></a> `rental?` | \| \{ `defaultDepositPercent?`: `number` \| `null`; `lateFeePolicy?`: \{ `enabled?`: `boolean`; `graceMinutes?`: `number`; `amount?`: `number`; \}; `customerActivityPolicy?`: \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \}; `disableWebCatalog?`: `boolean`; `requireWaiver?`: `boolean`; `requireIdVerification?`: `boolean`; \} \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:279](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L279) |
