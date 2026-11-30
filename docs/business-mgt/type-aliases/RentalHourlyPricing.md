[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RentalHourlyPricing

# Type Alias: RentalHourlyPricing

```ts
type RentalHourlyPricing = {
  kind: "rentalHourly";
  currency?: string | null;
  pricePerHour: number;
  minimumDurationMinutes: number;
  maximumDurationMinutes?: number | null;
  incrementMinutes: number;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:507](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L507)

Hourly rental pricing schema.
Prices a rental by the hour within a minimum, optional maximum, and booking increment.

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="kind"></a> `kind` | `"rentalHourly"` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:161](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L161) |
| <a id="currency"></a> `currency?` | `string` \| `null` | `ResourcePricingCurrencySchema` | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:162](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L162) |
| <a id="priceperhour"></a> `pricePerHour` | `number` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:163](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L163) |
| <a id="minimumdurationminutes"></a> `minimumDurationMinutes` | `number` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:164](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L164) |
| <a id="maximumdurationminutes"></a> `maximumDurationMinutes?` | `number` \| `null` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:165](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L165) |
| <a id="incrementminutes"></a> `incrementMinutes` | `number` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:166](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L166) |
