[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateModifierGroupSchema

# Variable: UpdateModifierGroupSchema

```ts
const UpdateModifierGroupSchema: ZodObject<UpdateModifierGroup>;
```

Defined in: [src/core/business-mgt/menu-management/modifier.schema.ts:378](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/modifier.schema.ts#L378)

Schema for updating an existing modifier group.
All fields optional except id; omitted fields are left unchanged.
When `options` is provided, it replaces the group's options.
