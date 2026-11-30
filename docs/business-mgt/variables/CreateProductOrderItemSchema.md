[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / CreateProductOrderItemSchema

# Variable: CreateProductOrderItemSchema

```ts
const CreateProductOrderItemSchema: ZodObject<CreateProductOrderItem>;
```

Defined in: [src/core/business-mgt/product-management/product-order.schema.ts:80](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/product-management/product-order.schema.ts#L80)

Product order item schema as a client supplies it on create.
Omits the server-owned `requiresAmount` snapshot.
