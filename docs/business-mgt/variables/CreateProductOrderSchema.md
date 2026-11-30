[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / CreateProductOrderSchema

# Variable: CreateProductOrderSchema

```ts
const CreateProductOrderSchema: ZodObject<CreateProductOrder>;
```

Defined in: [src/core/business-mgt/product-management/product-order.schema.ts:208](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-order.schema.ts#L208)

Schema for creating a new product order.
Omits server-generated, server-owned and lifecycle fields and uses client
items without IDs. Shipped/delivered dates are set through the status update;
cancellation goes through the cancel operation. `paymentLinkRequested` is
accepted only here.
