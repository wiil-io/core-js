[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateRoomInventoryCalendar

# Type Alias: UpdateRoomInventoryCalendar

```ts
type UpdateRoomInventoryCalendar = {
  locationId?: string | null;
  resourceId?: string;
  stayDate?: string;
  roomsToSell?: number;
  outOfServiceCount?: number;
  oversellLimit?: number;
  isClosed?: boolean;
  id: string;
};
```

Defined in: src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:30

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:7 |
| <a id="resourceid"></a> `resourceId?` | `string` | src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:8 |
| <a id="staydate"></a> `stayDate?` | `string` | src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:9 |
| <a id="roomstosell"></a> `roomsToSell?` | `number` | src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:10 |
| <a id="outofservicecount"></a> `outOfServiceCount?` | `number` | src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:11 |
| <a id="overselllimit"></a> `oversellLimit?` | `number` | src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:12 |
| <a id="isclosed"></a> `isClosed?` | `boolean` | src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:13 |
| <a id="id"></a> `id` | `string` | src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:24 |
