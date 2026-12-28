[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / CreateBusinessMenuItemSchema

# Variable: CreateBusinessMenuItemSchema

```ts
const CreateBusinessMenuItemSchema: ZodObject<CreateBusinessMenuItem>;
```

Defined in: [src/core/business-mgt/menu-management/menu-config.schema.ts:209](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/menu-management/menu-config.schema.ts#L209)

Schema for creating a new business menu item together with its variants.

## Remarks

A menu item must be created with at least one variant; prices are set on the variants.
Nested variants use the menu item variant create schema with `menuItemId` omitted; the
parent link is assigned by the server once the menu item is created.
