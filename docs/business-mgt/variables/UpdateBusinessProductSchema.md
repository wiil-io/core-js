[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateBusinessProductSchema

# Variable: UpdateBusinessProductSchema

```ts
const UpdateBusinessProductSchema: ZodObject<UpdateBusinessProduct>;
```

Defined in: [src/core/business-mgt/product-management/product-config.schema.ts:352](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L352)

Schema for updating an existing business product.
All fields optional except id (required). Variants and axis bindings are
accepted only at creation, not through a product update.
