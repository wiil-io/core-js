[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / CreateProductOrderSchema

# Variable: CreateProductOrderSchema

```ts
const CreateProductOrderSchema: ZodObject<CreateProductOrder>;
```

Defined in: [src/core/business-mgt/product-management/product-order.schema.ts:208](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/product-management/product-order.schema.ts#L208)

Schema for creating a new product order.
Omits server-generated, server-owned and lifecycle fields and uses client
items without IDs. Shipped/delivered dates are set through the status update;
cancellation goes through the cancel operation. `paymentLinkRequested` is
accepted only here.
