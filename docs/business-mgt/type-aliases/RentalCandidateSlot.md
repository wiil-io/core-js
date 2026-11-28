[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RentalCandidateSlot

# Type Alias: RentalCandidateSlot

```ts
type RentalCandidateSlot = {
  resourceId: string;
  pickupDate: string;
  returnDate: string;
  pickupTimeOfDay?: string | null;
  returnTimeOfDay?: string | null;
  durationMinutes: number;
  startTimeUtcSec: number;
  endTimeUtcSec: number;
  unitsAvailable: number;
  totalWithTax: number;
  priceQuote: number;
  isAvailable: boolean;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts:343](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts#L343)

Rental candidate slot schema.
Hybrid model supporting both intra-day time windows and multi-day date ranges.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="resourceid"></a> `resourceId` | `string` | [src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts:219](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts#L219) |
| <a id="pickupdate"></a> `pickupDate` | `string` | [src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts:220](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts#L220) |
| <a id="returndate"></a> `returnDate` | `string` | [src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts:221](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts#L221) |
| <a id="pickuptimeofday"></a> `pickupTimeOfDay?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts:222](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts#L222) |
| <a id="returntimeofday"></a> `returnTimeOfDay?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts:223](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts#L223) |
| <a id="durationminutes"></a> `durationMinutes` | `number` | [src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts:224](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts#L224) |
| <a id="starttimeutcsec"></a> `startTimeUtcSec` | `number` | [src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts:225](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts#L225) |
| <a id="endtimeutcsec"></a> `endTimeUtcSec` | `number` | [src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts:226](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts#L226) |
| <a id="unitsavailable"></a> `unitsAvailable` | `number` | [src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts:227](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts#L227) |
| <a id="totalwithtax"></a> `totalWithTax` | `number` | [src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts:228](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts#L228) |
| <a id="pricequote"></a> `priceQuote` | `number` | [src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts:229](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts#L229) |
| <a id="isavailable"></a> `isAvailable` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts:230](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts#L230) |
