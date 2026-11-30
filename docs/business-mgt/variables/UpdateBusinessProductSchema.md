[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateBusinessProductSchema

# Variable: UpdateBusinessProductSchema

```ts
const UpdateBusinessProductSchema: ZodObject<UpdateBusinessProduct>;
```

Defined in: [src/core/business-mgt/product-management/product-config.schema.ts:352](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/product-management/product-config.schema.ts#L352)

Schema for updating an existing business product.
All fields optional except id (required). Variants and axis bindings are
accepted only at creation, not through a product update.
