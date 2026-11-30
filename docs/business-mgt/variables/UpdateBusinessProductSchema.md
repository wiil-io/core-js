[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateBusinessProductSchema

# Variable: UpdateBusinessProductSchema

```ts
const UpdateBusinessProductSchema: ZodObject<UpdateBusinessProduct>;
```

Defined in: [src/core/business-mgt/product-management/product-config.schema.ts:352](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/product-management/product-config.schema.ts#L352)

Schema for updating an existing business product.
All fields optional except id (required). Variants and axis bindings are
accepted only at creation, not through a product update.
