[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / CreateProductOrderItemSchema

# Variable: CreateProductOrderItemSchema

```ts
const CreateProductOrderItemSchema: ZodObject<CreateProductOrderItem>;
```

Defined in: [src/core/business-mgt/product-management/product-order.schema.ts:80](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L80)

Product order item schema as a client supplies it on create.
Omits the server-owned `requiresAmount` snapshot.
