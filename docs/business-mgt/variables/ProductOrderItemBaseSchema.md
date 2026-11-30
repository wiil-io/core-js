[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ProductOrderItemBaseSchema

# Variable: ProductOrderItemBaseSchema

```ts
const ProductOrderItemBaseSchema: ZodObject<ProductOrderItemBase>;
```

Defined in: [src/core/business-mgt/product-management/product-order.schema.ts:43](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/product-management/product-order.schema.ts#L43)

Base product order item schema (without id and productOrderId).
Includes the server-owned `requiresAmount` snapshot; clients supply items
through [CreateProductOrderItemSchema](CreateProductOrderItemSchema.md), which omits it.
