[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / CreateReservationSettings

# Type Alias: CreateReservationSettings

```ts
type CreateReservationSettings = {
  locationId?: string | null;
  table?:   | {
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
     maxPartySize?: number | null;
     advanceBookingDays?: number;
     tableHoldMinutes?: number;
     waitlistEnabled?: boolean;
   }
     | null;
  room?:   | {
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
     maxStayNights?: number | null;
     advanceBookingDays?: number;
   }
     | null;
  rental?:   | {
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
     defaultDepositPercent?: number | null;
   }
     | null;
  supportTableReservations?: boolean;
  supportRoomReservations?: boolean;
  supportRentalReservations?: boolean;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:286](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L286)

Schema for creating reservation settings.
Omits auto-generated fields and the read-only catalog external master.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:237](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L237) |
| <a id="table"></a> `table?` | \| \{ `customerActivityPolicy?`: \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \}; `disableWebCatalog?`: `boolean`; `settingType?`: \| [`CAPACITY`](../../type-definitions/enumerations/ReservationSettingType.md#capacity) \| [`RESOURCE_SPECIFIC`](../../type-definitions/enumerations/ReservationSettingType.md#resource_specific); `defaultDurationMinutes?`: `number`; `turnoverMinutes?`: `number`; `slotIntervalMinutes?`: `number`; `maxPartySize?`: `number` \| `null`; `advanceBookingDays?`: `number`; `tableHoldMinutes?`: `number`; `waitlistEnabled?`: `boolean`; \} \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:238](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L238) |
| <a id="room"></a> `room?` | \| \{ `customerActivityPolicy?`: \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \}; `disableWebCatalog?`: `boolean`; `checkInTime?`: `string`; `checkOutTime?`: `string`; `minStayNights?`: `number`; `maxStayNights?`: `number` \| `null`; `advanceBookingDays?`: `number`; \} \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:239](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L239) |
| <a id="rental"></a> `rental?` | \| \{ `lateFeePolicy?`: \{ `enabled?`: `boolean`; `graceMinutes?`: `number`; `amount?`: `number`; \}; `customerActivityPolicy?`: \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \}; `disableWebCatalog?`: `boolean`; `requireWaiver?`: `boolean`; `requireIdVerification?`: `boolean`; `defaultDepositPercent?`: `number` \| `null`; \} \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:240](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L240) |
| <a id="supporttablereservations"></a> `supportTableReservations?` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:241](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L241) |
| <a id="supportroomreservations"></a> `supportRoomReservations?` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:242](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L242) |
| <a id="supportrentalreservations"></a> `supportRentalReservations?` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:243](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L243) |
