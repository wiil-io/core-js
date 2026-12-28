[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RoomNightlyPrice

# Type Alias: RoomNightlyPrice

```ts
type RoomNightlyPrice = {
  date: string;
  price: number | null;
  source:   | SAVED
     | WEEKDAY
     | EXTERNAL
     | null;
  closed: boolean;
  minimumStay: number;
};
```

Defined in: src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:176

Room nightly price schema.
The price and rules in effect for one night.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="date"></a> `date` | `string` | src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:128 |
| <a id="price"></a> `price` | `number` \| `null` | src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:129 |
| <a id="source"></a> `source` | \| [`SAVED`](../enumerations/RoomNightlyPriceSource.md#saved) \| [`WEEKDAY`](../enumerations/RoomNightlyPriceSource.md#weekday) \| [`EXTERNAL`](../enumerations/RoomNightlyPriceSource.md#external) \| `null` | src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:130 |
| <a id="closed"></a> `closed` | `boolean` | src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:131 |
| <a id="minimumstay"></a> `minimumStay` | `number` | src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:132 |
