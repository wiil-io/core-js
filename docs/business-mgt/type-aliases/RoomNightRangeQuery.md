[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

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

Defined in: [src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:173](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts#L173)

Room night range query schema.
A range of nights for one or all room types at a location.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="from"></a> `from` | `string` | [src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:30](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts#L30) |
| <a id="to"></a> `to` | `string` | [src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:31](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts#L31) |
| <a id="locationid"></a> `locationId` | `string` | [src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:49](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts#L49) |
| <a id="resourceid"></a> `resourceId?` | `string` | [src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:51](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts#L51) |
