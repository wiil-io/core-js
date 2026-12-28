[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ProductOrderItemBaseSchema

# Variable: ProductOrderItemBaseSchema

```ts
const ProductOrderItemBaseSchema: ZodObject<ProductOrderItemBase>;
```

Defined in: [src/core/business-mgt/product-management/product-order.schema.ts:43](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L43)

Base product order item schema (without id and productOrderId).
Includes the server-owned `requiresAmount` snapshot; clients supply items
through [CreateProductOrderItemSchema](CreateProductOrderItemSchema.md), which omits it.
