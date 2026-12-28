[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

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

Defined in: [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:333](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L333)

Rental pricing snapshot schema.
Discriminated union of the hourly and fixed-option booking-time pricing calculations.
