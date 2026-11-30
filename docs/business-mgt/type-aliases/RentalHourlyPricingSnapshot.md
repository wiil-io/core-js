[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RentalHourlyPricingSnapshot

# Type Alias: RentalHourlyPricingSnapshot

```ts
type RentalHourlyPricingSnapshot = {
  kind: "hourly";
  durationMinutes: number;
  pricePerHour: number;
  quantityHours: number;
  rentalCharge: number;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:331](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L331)

Hourly rental pricing snapshot schema.
Captures an hourly-priced rental calculation at booking time.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="kind"></a> `kind` | `"hourly"` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:51](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L51) |
| <a id="durationminutes"></a> `durationMinutes` | `number` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:52](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L52) |
| <a id="priceperhour"></a> `pricePerHour` | `number` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:53](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L53) |
| <a id="quantityhours"></a> `quantityHours` | `number` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:54](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L54) |
| <a id="rentalcharge"></a> `rentalCharge` | `number` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:55](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L55) |
