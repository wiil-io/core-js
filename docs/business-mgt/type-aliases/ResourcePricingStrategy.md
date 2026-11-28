[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ResourcePricingStrategy

# Type Alias: ResourcePricingStrategy

```ts
type ResourcePricingStrategy = 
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
}
  | {
  kind: "none";
  holdPolicy?: string | null;
}
  | {
  kind: "dayOfWeek";
  currency?: string | null;
  rates: {
     mon: number;
     tue: number;
     wed: number;
     thu: number;
     fri: number;
     sat: number;
     sun: number;
  };
};
```

Defined in: [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:506](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L506)

Resource pricing strategy schema.
Discriminated union of supported reservation pricing models.
