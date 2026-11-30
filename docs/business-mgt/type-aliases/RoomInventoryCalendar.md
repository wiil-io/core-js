[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RoomInventoryCalendar

# Type Alias: RoomInventoryCalendar

```ts
type RoomInventoryCalendar = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  locationId?: string | null;
  resourceId: string;
  stayDate: string;
  roomsToSell: number;
  outOfServiceCount: number;
  oversellLimit: number;
  isClosed: boolean;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:28](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts#L28)

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L10) |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:7](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts#L7) |
| <a id="resourceid"></a> `resourceId` | `string` | [src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:8](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts#L8) |
| <a id="staydate"></a> `stayDate` | `string` | [src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:9](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts#L9) |
| <a id="roomstosell"></a> `roomsToSell` | `number` | [src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:10](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts#L10) |
| <a id="outofservicecount"></a> `outOfServiceCount` | `number` | [src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:11](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts#L11) |
| <a id="overselllimit"></a> `oversellLimit` | `number` | [src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:12](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts#L12) |
| <a id="isclosed"></a> `isClosed` | `boolean` | [src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts:13](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/room-rates/room-inventory-calendar.schema.ts#L13) |
