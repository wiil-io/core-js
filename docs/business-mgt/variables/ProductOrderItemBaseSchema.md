[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ProductOrderItemBaseSchema

# Variable: ProductOrderItemBaseSchema

```ts
const ProductOrderItemBaseSchema: ZodObject<ProductOrderItemBase>;
```

Defined in: [src/core/business-mgt/product-management/product-order.schema.ts:43](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-order.schema.ts#L43)

Base product order item schema (without id and productOrderId).
Includes the server-owned `requiresAmount` snapshot; clients supply items
through [CreateProductOrderItemSchema](CreateProductOrderItemSchema.md), which omits it.
