[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / CreateBusinessMenuItemSchema

# Variable: CreateBusinessMenuItemSchema

```ts
const CreateBusinessMenuItemSchema: ZodObject<CreateBusinessMenuItem>;
```

Defined in: [src/core/business-mgt/menu-management/menu-config.schema.ts:209](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/menu-config.schema.ts#L209)

Schema for creating a new business menu item together with its variants.

## Remarks

A menu item must be created with at least one variant; prices are set on the variants.
Nested variants use the menu item variant create schema with `menuItemId` omitted; the
parent link is assigned by the server once the menu item is created.
