[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / TableReservationSlotQueryResponse

# Type Alias: TableReservationSlotQueryResponse

```ts
type TableReservationSlotQueryResponse = {
  resourceType: TABLE;
  localDate: string;
  generatedAt: number;
  slots: {
     resourceId: string;
     startTimeOfDay: string;
     startMinuteOfDay: number;
     endMinuteOfDay: number;
     startTimeUtcSec: number;
     endTimeUtcSec: number;
     isAvailable: boolean;
     capacityRemaining?: number | null;
     priceQuote?: number | null;
  }[];
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts:344](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts#L344)

Table reservation slot query response schema.
Returns generated table slot candidates for the requested date.

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="resourcetype"></a> `resourceType` | [`TABLE`](../../type-definitions/enumerations/ResourceType.md#table) | - | [src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts:272](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts#L272) |
| <a id="localdate"></a> `localDate` | `string` | `ReservationLocalDateSchema` | [src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts:273](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts#L273) |
| <a id="generatedat"></a> `generatedAt` | `number` | - | [src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts:274](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts#L274) |
| <a id="slots"></a> `slots` | \{ `resourceId`: `string`; `startTimeOfDay`: `string`; `startMinuteOfDay`: `number`; `endMinuteOfDay`: `number`; `startTimeUtcSec`: `number`; `endTimeUtcSec`: `number`; `isAvailable`: `boolean`; `capacityRemaining?`: `number` \| `null`; `priceQuote?`: `number` \| `null`; \}[] | - | [src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts:275](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts#L275) |
