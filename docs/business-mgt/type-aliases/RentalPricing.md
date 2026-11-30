[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RentalPricing

# Type Alias: RentalPricing

```ts
type RentalPricing = 
  | {
  kind: "rentalHourly";
  currency?: string | null;
  pricePerHour: number;
  minimumDurationMinutes: number;
  maximumDurationMinutes?: number | null;
  incrementMinutes: number;
}
  | {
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

Defined in: [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:510](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L510)

Rental pricing schema.
Discriminated union of the pricing models available to rental resources.
