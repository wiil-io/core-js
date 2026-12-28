[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RoomSeason

# Type Alias: RoomSeason

```ts
type RoomSeason = {
  name: string;
  firstDate: string;
  lastDate: string;
  percentChange: number;
  repeatsYearly: boolean;
};
```

Defined in: src/core/business-mgt/reservation-mgt/room-rates/room-season.schema.ts:30

Room season schema.
A named stretch of dates whose nightly room prices are a percent above or below the weekday price.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="name"></a> `name` | `string` | src/core/business-mgt/reservation-mgt/room-rates/room-season.schema.ts:20 |
| <a id="firstdate"></a> `firstDate` | `string` | src/core/business-mgt/reservation-mgt/room-rates/room-season.schema.ts:21 |
| <a id="lastdate"></a> `lastDate` | `string` | src/core/business-mgt/reservation-mgt/room-rates/room-season.schema.ts:22 |
| <a id="percentchange"></a> `percentChange` | `number` | src/core/business-mgt/reservation-mgt/room-rates/room-season.schema.ts:23 |
| <a id="repeatsyearly"></a> `repeatsYearly` | `boolean` | src/core/business-mgt/reservation-mgt/room-rates/room-season.schema.ts:24 |
