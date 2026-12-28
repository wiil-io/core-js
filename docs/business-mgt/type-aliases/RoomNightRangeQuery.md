[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RoomNightRangeQuery

# Type Alias: RoomNightRangeQuery

```ts
type RoomNightRangeQuery = {
  from: string;
  to: string;
  locationId: string;
  resourceId?: string;
};
```

Defined in: src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:173

Room night range query schema.
A range of nights for one or all room types at a location.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="from"></a> `from` | `string` | src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:30 |
| <a id="to"></a> `to` | `string` | src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:31 |
| <a id="locationid"></a> `locationId` | `string` | src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:49 |
| <a id="resourceid"></a> `resourceId?` | `string` | src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:51 |
