[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / CreateRoomInventoryCalendar

# Type Alias: CreateRoomInventoryCalendar

```ts
type CreateRoomInventoryCalendar = {
  locationId?: string | null;
  resourceId: string;
  stayDate: string;
  roomsToSell: number;
  outOfServiceCount?: number;
  oversellLimit?: number;
  isClosed?: boolean;
};
```

Defined in: src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:29

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:7 |
| <a id="resourceid"></a> `resourceId` | `string` | src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:8 |
| <a id="staydate"></a> `stayDate` | `string` | src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:9 |
| <a id="roomstosell"></a> `roomsToSell` | `number` | src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:10 |
| <a id="outofservicecount"></a> `outOfServiceCount?` | `number` | src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:11 |
| <a id="overselllimit"></a> `oversellLimit?` | `number` | src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:12 |
| <a id="isclosed"></a> `isClosed?` | `boolean` | src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:13 |
