[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateProductOrderSchema

# Variable: UpdateProductOrderSchema

```ts
const UpdateProductOrderSchema: ZodObject<UpdateProductOrder>;
```

Defined in: [src/core/business-mgt/product-management/product-order.schema.ts:234](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-order.schema.ts#L234)

Schema for updating an existing product order.
All fields are optional except id. `paymentLinkRequested` is not accepted.
`items`, when sent, replaces the order's items: each entry is either an
existing item (with `id` and `productOrderId`) or a new item; server-owned
item fields are not accepted.
