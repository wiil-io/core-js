[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / SaveRoomNightlyPricesSchema

# Variable: SaveRoomNightlyPricesSchema

```ts
const SaveRoomNightlyPricesSchema: ZodObject<SaveRoomNightlyPrices>;
```

Defined in: src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:81

Save room nightly prices schema.
Replaces one room type's prices and rules for a range of nights. A night of the range left out
of `nights` returns to the weekday price with no rules.
