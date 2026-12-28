[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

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

Defined in: [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:506](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L506)

Resource pricing strategy schema.
Discriminated union of supported reservation pricing models.
