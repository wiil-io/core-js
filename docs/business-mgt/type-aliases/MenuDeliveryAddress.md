[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / MenuDeliveryAddress

# Type Alias: MenuDeliveryAddress

```ts
type MenuDeliveryAddress = {
  street: string;
  street2: string | null;
  city: string | null;
  state: string | null;
  postalCode: string | null;
  country: string | null;
  deliveryInstructions: string | null;
  coordinates:   | {
     latitude: number;
     longitude: number;
   }
     | null;
};
```

Defined in: [src/core/business-mgt/menu-management/menu.order.schema.ts:314](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu.order.schema.ts#L314)

Menu delivery address schema.
A menu order's delivery address. Every field beyond the street is optional; a courier is only
quoted for an address with its street, city, state, postal code and country.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="street"></a> `street` | `string` | [src/core/business-mgt/menu-management/menu.order.schema.ts:43](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu.order.schema.ts#L43) |
| <a id="street2"></a> `street2` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:44](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu.order.schema.ts#L44) |
| <a id="city"></a> `city` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:45](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu.order.schema.ts#L45) |
| <a id="state"></a> `state` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:46](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu.order.schema.ts#L46) |
| <a id="postalcode"></a> `postalCode` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:47](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu.order.schema.ts#L47) |
| <a id="country"></a> `country` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:48](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu.order.schema.ts#L48) |
| <a id="deliveryinstructions"></a> `deliveryInstructions` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:49](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu.order.schema.ts#L49) |
| <a id="coordinates"></a> `coordinates` | \| \{ `latitude`: `number`; `longitude`: `number`; \} \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:50](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu.order.schema.ts#L50) |
