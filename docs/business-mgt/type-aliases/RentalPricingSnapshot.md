[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RentalPricingSnapshot

# Type Alias: RentalPricingSnapshot

```ts
type RentalPricingSnapshot = 
  | {
  kind: "hourly";
  durationMinutes: number;
  pricePerHour: number;
  quantityHours: number;
  rentalCharge: number;
}
  | {
  kind: "fixed";
  optionId: string;
  optionName: string;
  durationMinutes: number;
  rentalCharge: number;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:333](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L333)

Rental pricing snapshot schema.
Discriminated union of the hourly and fixed-option booking-time pricing calculations.
