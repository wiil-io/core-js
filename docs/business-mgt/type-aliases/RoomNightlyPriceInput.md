[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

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

Defined in: [src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:174](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts#L174)

Room nightly price input schema.
The price and rules to save for one night.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="date"></a> `date` | `string` | [src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:65](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts#L65) |
| <a id="price"></a> `price` | `number` | [src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:66](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts#L66) |
| <a id="closed"></a> `closed?` | `boolean` | [src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:67](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts#L67) |
| <a id="minimumstay"></a> `minimumStay?` | `number` | [src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:68](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts#L68) |
