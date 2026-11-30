[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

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

Defined in: [src/core/business-mgt/order.schema.ts:30](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/order.schema.ts#L30)

Order address schema.
Extends base address with delivery-specific instructions and map placement.
