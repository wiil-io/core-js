[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RentalFixedPricingSnapshot

# Type Alias: RentalFixedPricingSnapshot

```ts
type RentalFixedPricingSnapshot = {
  kind: "fixed";
  optionId: string;
  optionName: string;
  durationMinutes: number;
  rentalCharge: number;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:332](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L332)

Fixed-option rental pricing snapshot schema.
Captures the fixed-price option selected at booking time.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="kind"></a> `kind` | `"fixed"` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:70](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L70) |
| <a id="optionid"></a> `optionId` | `string` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:71](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L71) |
| <a id="optionname"></a> `optionName` | `string` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:72](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L72) |
| <a id="durationminutes"></a> `durationMinutes` | `number` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:73](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L73) |
| <a id="rentalcharge"></a> `rentalCharge` | `number` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:74](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L74) |
