[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RoomNightlyPriceSource

# Enumeration: RoomNightlyPriceSource

Defined in: src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:107

Where a night's price comes from.

## Enumeration Members

| Enumeration Member | Value | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="saved"></a> `SAVED` | `"saved"` | The merchant saved a price for this night | src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:109 |
| <a id="weekday"></a> `WEEKDAY` | `"weekday"` | No saved price; the room's weekday price applies | src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:111 |
| <a id="external"></a> `EXTERNAL` | `"external"` | The external system that manages prices set this night's price | src/core/business-mgt/reservation-mgt/room-rates/room-nightly-price.schema.ts:113 |
