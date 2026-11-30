[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / MenuDeliveryAddressSchema

# Variable: MenuDeliveryAddressSchema

```ts
const MenuDeliveryAddressSchema: ZodObject<MenuDeliveryAddress>;
```

Defined in: [src/core/business-mgt/menu-management/menu.order.schema.ts:42](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu.order.schema.ts#L42)

Menu delivery address schema.
A menu order's delivery address. Every field beyond the street is optional; a courier is only
quoted for an address with its street, city, state, postal code and country.
