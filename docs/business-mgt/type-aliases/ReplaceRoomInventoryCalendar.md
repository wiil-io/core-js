[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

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

Defined in: src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:37

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| `locationId?` | `string` \| `null` | src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:7 |
| `stayDate` | `string` | src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:9 |
| `roomsToSell` | `number` | src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:10 |
| `outOfServiceCount` | `number` | src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:11 |
| `oversellLimit` | `number` | src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:12 |
| `isClosed` | `boolean` | src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:13 |
