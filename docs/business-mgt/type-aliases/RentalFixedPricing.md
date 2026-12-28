[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RentalFixedPricing

# Type Alias: RentalFixedPricing

```ts
type RentalFixedPricing = {
  kind: "rentalFixed";
  currency?: string | null;
  options: {
     id: string;
     name: string;
     durationMinutes: number;
     price: number;
     sortOrder: number;
  }[];
};
```

Defined in: [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:509](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L509)

Fixed rental pricing schema.
Prices a rental with one or more fixed-duration options.

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="kind"></a> `kind` | `"rentalFixed"` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:206](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L206) |
| <a id="currency"></a> `currency?` | `string` \| `null` | `ResourcePricingCurrencySchema` | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:207](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L207) |
| <a id="options"></a> `options` | \{ `id`: `string`; `name`: `string`; `durationMinutes`: `number`; `price`: `number`; `sortOrder`: `number`; \}[] | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:208](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L208) |
