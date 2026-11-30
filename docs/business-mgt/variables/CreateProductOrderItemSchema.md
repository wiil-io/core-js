[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / CreateProductOrderItemSchema

# Variable: CreateProductOrderItemSchema

```ts
const CreateProductOrderItemSchema: ZodObject<CreateProductOrderItem>;
```

Defined in: [src/core/business-mgt/product-management/product-order.schema.ts:80](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/product-management/product-order.schema.ts#L80)

Product order item schema as a client supplies it on create.
Omits the server-owned `requiresAmount` snapshot.
