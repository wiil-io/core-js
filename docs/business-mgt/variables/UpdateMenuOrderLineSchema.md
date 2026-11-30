[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateMenuOrderLineSchema

# Variable: UpdateMenuOrderLineSchema

```ts
const UpdateMenuOrderLineSchema: ZodObject<UpdateMenuOrderLine>;
```

Defined in: [src/core/business-mgt/menu-management/menu.order.schema.ts:137](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu.order.schema.ts#L137)

Menu order update line schema.
A line of an order update's full line list: with the `id` of one of the order's lines it
changes that line; without one it is a new line. Line defaults are not applied here, so an
omitted field is never sent as its default; the server applies defaults to new lines.
