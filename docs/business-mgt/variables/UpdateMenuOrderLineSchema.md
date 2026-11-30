[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateMenuOrderLineSchema

# Variable: UpdateMenuOrderLineSchema

```ts
const UpdateMenuOrderLineSchema: ZodObject<UpdateMenuOrderLine>;
```

Defined in: [src/core/business-mgt/menu-management/menu.order.schema.ts:137](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu.order.schema.ts#L137)

Menu order update line schema.
A line of an order update's full line list: with the `id` of one of the order's lines it
changes that line; without one it is a new line. Line defaults are not applied here, so an
omitted field is never sent as its default; the server applies defaults to new lines.
