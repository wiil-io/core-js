[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ReservationSettings

# Type Alias: ReservationSettings

```ts
type ReservationSettings = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  locationId?: string | null;
  table?:   | {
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
   }
     | null;
  room?:   | {
     customerActivityPolicy: {
        creationLimits: {
           maxCount: number;
           windowMinutes: number;
        }[];
        maxOutstanding: number | null;
     };
     disableWebCatalog: boolean;
     checkInTime: string;
     checkOutTime: string;
     minStayNights: number;
     maxStayNights?: number | null;
     advanceBookingDays: number;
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
   }
     | null;
  rental?:   | {
     lateFeePolicy?: {
        enabled: boolean;
        graceMinutes: number;
        amount: number;
     };
     customerActivityPolicy: {
        creationLimits: {
           maxCount: number;
           windowMinutes: number;
        }[];
        maxOutstanding: number | null;
     };
     disableWebCatalog: boolean;
     requireWaiver: boolean;
     requireIdVerification: boolean;
     defaultDepositPercent?: number | null;
   }
     | null;
  supportTableReservations: boolean;
  supportRoomReservations: boolean;
  supportRentalReservations: boolean;
  externalMaster?:   | {
     provider: BusinessIntegrationProvider;
     integrationConfigId: string;
     assignedAt: number;
   }
     | null;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:293](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L293)

Reservation settings schema.
Stores organization-wide or location-level reservation configuration for table, room, and rental bookings.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/base.schema.ts#L10) |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:245](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L245) |
| <a id="table"></a> `table?` | \| \{ `customerActivityPolicy`: \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \}; `disableWebCatalog`: `boolean`; `settingType`: [`ReservationSettingType`](../../type-definitions/enumerations/ReservationSettingType.md); `defaultDurationMinutes`: `number`; `turnoverMinutes`: `number`; `slotIntervalMinutes`: `number`; `maxPartySize?`: `number` \| `null`; `advanceBookingDays`: `number`; `tableHoldMinutes`: `number`; `waitlistEnabled`: `boolean`; \} \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:246](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L246) |
| <a id="room"></a> `room?` | \| \{ `customerActivityPolicy`: \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \}; `disableWebCatalog`: `boolean`; `checkInTime`: `string`; `checkOutTime`: `string`; `minStayNights`: `number`; `maxStayNights?`: `number` \| `null`; `advanceBookingDays`: `number`; `seasons?`: \{ `name`: `string`; `firstDate`: `string`; `lastDate`: `string`; `percentChange`: `number`; `repeatsYearly`: `boolean`; \}[]; `pricesManagedBy?`: \| [`WIIL`](../enumerations/RoomPriceManager.md#wiil) \| [`EXTERNAL`](../enumerations/RoomPriceManager.md#external) \| `null`; `externalRatePlanId?`: `string` \| `null`; \} \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:247](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L247) |
| <a id="rental"></a> `rental?` | \| \{ `lateFeePolicy?`: \{ `enabled`: `boolean`; `graceMinutes`: `number`; `amount`: `number`; \}; `customerActivityPolicy`: \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \}; `disableWebCatalog`: `boolean`; `requireWaiver`: `boolean`; `requireIdVerification`: `boolean`; `defaultDepositPercent?`: `number` \| `null`; \} \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:248](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L248) |
| <a id="supporttablereservations"></a> `supportTableReservations` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:249](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L249) |
| <a id="supportroomreservations"></a> `supportRoomReservations` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:250](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L250) |
| <a id="supportrentalreservations"></a> `supportRentalReservations` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:251](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L251) |
| <a id="externalmaster"></a> `externalMaster?` | \| \{ `provider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); `integrationConfigId`: `string`; `assignedAt`: `number`; \} \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:252](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L252) |
