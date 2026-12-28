[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RoomNightlyPriceInput

# Type Alias: RoomNightlyPriceInput

```ts
type RoomNightlyPriceInput = {
  date: string;
  price: number;
  closed?: boolean;
  minimumStay?: number;
};
```

Defined in: src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:174

Room nightly price input schema.
The price and rules to save for one night.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="date"></a> `date` | `string` | src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:65 |
| <a id="price"></a> `price` | `number` | src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:66 |
| <a id="closed"></a> `closed?` | `boolean` | src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:67 |
| <a id="minimumstay"></a> `minimumStay?` | `number` | src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:68 |
