[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateMenuOrderSchema

# Variable: UpdateMenuOrderSchema

```ts
const UpdateMenuOrderSchema: ZodObject<UpdateMenuOrder>;
```

Defined in: [src/core/business-mgt/menu-management/menu.order.schema.ts:272](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu.order.schema.ts#L272)

Schema for updating an existing menu order.
All fields are optional except id; omitted fields are left unchanged.
`paymentLinkRequested` applies only when an order is created and is not accepted here.
When `items` is given it is the order's full line list: a line with an `id` changes that line,
a line without one is added, and lines not listed are removed.
