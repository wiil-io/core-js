[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ReplaceRoomInventoryCalendar

# Type Alias: ReplaceRoomInventoryCalendar

```ts
type ReplaceRoomInventoryCalendar = {
  locationId?: string | null;
  stayDate: string;
  roomsToSell: number;
  outOfServiceCount: number;
  oversellLimit: number;
  isClosed: boolean;
}[];
```

Defined in: [src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:37](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts#L37)

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| `locationId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:7](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts#L7) |
| `stayDate` | `string` | [src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:9](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts#L9) |
| `roomsToSell` | `number` | [src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:10](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts#L10) |
| `outOfServiceCount` | `number` | [src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:11](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts#L11) |
| `oversellLimit` | `number` | [src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:12](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts#L12) |
| `isClosed` | `boolean` | [src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:13](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts#L13) |
