[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RentalReservationSlotQueryResponse

# Type Alias: RentalReservationSlotQueryResponse

```ts
type RentalReservationSlotQueryResponse = {
  resourceType: RENTAL;
  pickupDate: string;
  returnDate: string;
  generatedAt: number;
  slots: {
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
  }[];
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts:346](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts#L346)

Rental reservation slot query response schema.
Returns generated rental slot candidates for the requested period.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="resourcetype"></a> `resourceType` | [`RENTAL`](../../type-definitions/enumerations/ResourceType.md#rental) | [src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts:311](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts#L311) |
| <a id="pickupdate"></a> `pickupDate` | `string` | [src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts:312](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts#L312) |
| <a id="returndate"></a> `returnDate` | `string` | [src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts:313](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts#L313) |
| <a id="generatedat"></a> `generatedAt` | `number` | [src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts:314](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts#L314) |
| <a id="slots"></a> `slots` | \{ `resourceId`: `string`; `pickupDate`: `string`; `returnDate`: `string`; `pickupTimeOfDay?`: `string` \| `null`; `returnTimeOfDay?`: `string` \| `null`; `durationMinutes`: `number`; `startTimeUtcSec`: `number`; `endTimeUtcSec`: `number`; `unitsAvailable`: `number`; `totalWithTax`: `number`; `priceQuote`: `number`; `isAvailable`: `boolean`; \}[] | [src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts:315](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts#L315) |
