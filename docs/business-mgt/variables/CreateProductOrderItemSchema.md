[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / CreateProductOrderItemSchema

# Variable: CreateProductOrderItemSchema

```ts
const CreateProductOrderItemSchema: ZodObject<CreateProductOrderItem>;
```

Defined in: [src/core/business-mgt/product-management/product-order.schema.ts:80](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-order.schema.ts#L80)

Product order item schema as a client supplies it on create.
Omits the server-owned `requiresAmount` snapshot.
