[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / OrderAddress

# Type Alias: OrderAddress

```ts
type OrderAddress = 
  | {
  street: string;
  street2?: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  deliveryInstructions?: string;
  coordinates?:   | {
     latitude: number;
     longitude: number;
   }
     | null;
}
  | undefined;
```

Defined in: [src/core/business-mgt/order.schema.ts:30](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/order.schema.ts#L30)

Order address schema.
Extends base address with delivery-specific instructions and map placement.
