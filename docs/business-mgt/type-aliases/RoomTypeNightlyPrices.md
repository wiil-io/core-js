[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RoomTypeNightlyPrices

# Type Alias: RoomTypeNightlyPrices

```ts
type RoomTypeNightlyPrices = {
  resourceId: string;
  nights: {
     date: string;
     price: number | null;
     source:   | SAVED
        | WEEKDAY
        | EXTERNAL
        | null;
     closed: boolean;
     minimumStay: number;
  }[];
};
```

Defined in: [src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:177](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts#L177)

Room type nightly prices schema.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="resourceid"></a> `resourceId` | `string` | [src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:143](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts#L143) |
| <a id="nights"></a> `nights` | \{ `date`: `string`; `price`: `number` \| `null`; `source`: \| [`SAVED`](../enumerations/RoomNightlyPriceSource.md#saved) \| [`WEEKDAY`](../enumerations/RoomNightlyPriceSource.md#weekday) \| [`EXTERNAL`](../enumerations/RoomNightlyPriceSource.md#external) \| `null`; `closed`: `boolean`; `minimumStay`: `number`; \}[] | [src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:144](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts#L144) |
