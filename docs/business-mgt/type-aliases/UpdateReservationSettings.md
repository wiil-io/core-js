[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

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

Defined in: [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:287](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L287)

Schema for updating reservation settings.
All fields optional except id. Supplied table, room, and rental sections are partial:
omitted nested fields are left unchanged and no defaults are applied.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:237](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L237) |
| <a id="supporttablereservations"></a> `supportTableReservations?` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:241](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L241) |
| <a id="supportroomreservations"></a> `supportRoomReservations?` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:242](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L242) |
| <a id="supportrentalreservations"></a> `supportRentalReservations?` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:243](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L243) |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:268](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L268) |
| <a id="table"></a> `table?` | \| \{ `maxPartySize?`: `number` \| `null`; `customerActivityPolicy?`: \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \}; `disableWebCatalog?`: `boolean`; `settingType?`: \| [`CAPACITY`](../../type-definitions/enumerations/ReservationSettingType.md#capacity) \| [`RESOURCE_SPECIFIC`](../../type-definitions/enumerations/ReservationSettingType.md#resource_specific); `defaultDurationMinutes?`: `number`; `turnoverMinutes?`: `number`; `slotIntervalMinutes?`: `number`; `advanceBookingDays?`: `number`; `tableHoldMinutes?`: `number`; `waitlistEnabled?`: `boolean`; \} \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:269](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L269) |
| <a id="room"></a> `room?` | \| \{ `maxStayNights?`: `number` \| `null`; `customerActivityPolicy?`: \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \}; `disableWebCatalog?`: `boolean`; `checkInTime?`: `string`; `checkOutTime?`: `string`; `minStayNights?`: `number`; `advanceBookingDays?`: `number`; \} \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:270](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L270) |
| <a id="rental"></a> `rental?` | \| \{ `defaultDepositPercent?`: `number` \| `null`; `lateFeePolicy?`: \{ `enabled?`: `boolean`; `graceMinutes?`: `number`; `amount?`: `number`; \}; `customerActivityPolicy?`: \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \}; `disableWebCatalog?`: `boolean`; `requireWaiver?`: `boolean`; `requireIdVerification?`: `boolean`; \} \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:271](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L271) |
