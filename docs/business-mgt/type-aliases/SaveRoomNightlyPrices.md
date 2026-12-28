[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / SaveRoomNightlyPrices

# Type Alias: SaveRoomNightlyPrices

```ts
type SaveRoomNightlyPrices = {
  from: string;
  to: string;
  nights: {
     date: string;
     price: number;
     closed?: boolean;
     minimumStay?: number;
  }[];
};
```

Defined in: src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:175

Save room nightly prices schema.
Replaces one room type's prices and rules for a range of nights. A night of the range left out
of `nights` returns to the weekday price with no rules.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="from"></a> `from` | `string` | src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:30 |
| <a id="to"></a> `to` | `string` | src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:31 |
| <a id="nights"></a> `nights` | \{ `date`: `string`; `price`: `number`; `closed?`: `boolean`; `minimumStay?`: `number`; \}[] | src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:83 |
