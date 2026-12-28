[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / MenuItemCatalogSchema

# Variable: MenuItemCatalogSchema

```ts
const MenuItemCatalogSchema: ZodObject<MenuItemCatalog>;
```

Defined in: [src/core/business-mgt/menu-management/menu-catalog.schema.ts:29](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu-catalog.schema.ts#L29)

Menu item catalog schema.
Menu item with its variants, price range, and modifier groups. Carries every
[BusinessMenuItemSchema](BusinessMenuItemSchema.md) field, including `requiresAmount` and `taxRuleIds`.
