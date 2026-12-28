[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateBusinessProductSchema

# Variable: UpdateBusinessProductSchema

```ts
const UpdateBusinessProductSchema: ZodObject<UpdateBusinessProduct>;
```

Defined in: [src/core/business-mgt/product-management/product-config.schema.ts:352](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/product-management/product-config.schema.ts#L352)

Schema for updating an existing business product.
All fields optional except id (required). Variants and axis bindings are
accepted only at creation, not through a product update.
