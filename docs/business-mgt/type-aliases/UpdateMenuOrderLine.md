[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateMenuOrderLine

# Type Alias: UpdateMenuOrderLine

```ts
type UpdateMenuOrderLine = {
  menuItemId: string;
  variantId: string;
  menuSetId?: string | null;
  itemName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  specialInstructions?: string | null;
  customizations?:   | {
     name: string;
     value: string;
     additionalCost?: number;
   }[]
     | null;
  modifiers?:   | {
     modifierGroupId?: string;
     modifierOptionId?: string;
     externalModifierGroupId?: string;
     externalModifierOptionId?: string;
     groupName: string;
     optionName: string;
     quantity?: number;
     priceDelta?: number;
   }[]
     | null;
  status?:   | PENDING
     | CONFIRMED
     | PREPARING
     | READY
     | SHIPPED
     | OUT_FOR_DELIVERY
     | COMPLETED
     | CANCELLED
     | RETURNED;
  preparationTime?: number | null;
  notes?: string | null;
  id?: string;
};
```

Defined in: [src/core/business-mgt/menu-management/menu.order.schema.ts:318](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu.order.schema.ts#L318)

Menu order update line schema.
A line of an order update's full line list: with the `id` of one of the order's lines it
changes that line; without one it is a new line. Line defaults are not applied here, so an
omitted field is never sent as its default; the server applies defaults to new lines.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="menuitemid"></a> `menuItemId` | `string` | [src/core/business-mgt/menu-management/menu.order.schema.ts:89](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu.order.schema.ts#L89) |
| <a id="variantid"></a> `variantId` | `string` | [src/core/business-mgt/menu-management/menu.order.schema.ts:90](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu.order.schema.ts#L90) |
| <a id="menusetid"></a> `menuSetId?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:91](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu.order.schema.ts#L91) |
| <a id="itemname"></a> `itemName` | `string` | [src/core/business-mgt/menu-management/menu.order.schema.ts:92](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu.order.schema.ts#L92) |
| <a id="quantity"></a> `quantity` | `number` | [src/core/business-mgt/menu-management/menu.order.schema.ts:93](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu.order.schema.ts#L93) |
| <a id="unitprice"></a> `unitPrice` | `number` | [src/core/business-mgt/menu-management/menu.order.schema.ts:94](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu.order.schema.ts#L94) |
| <a id="totalprice"></a> `totalPrice` | `number` | [src/core/business-mgt/menu-management/menu.order.schema.ts:95](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu.order.schema.ts#L95) |
| <a id="specialinstructions"></a> `specialInstructions?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:98](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu.order.schema.ts#L98) |
| <a id="customizations"></a> `customizations?` | \| \{ `name`: `string`; `value`: `string`; `additionalCost?`: `number`; \}[] \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:99](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu.order.schema.ts#L99) |
| <a id="modifiers"></a> `modifiers?` | \| \{ `modifierGroupId?`: `string`; `modifierOptionId?`: `string`; `externalModifierGroupId?`: `string`; `externalModifierOptionId?`: `string`; `groupName`: `string`; `optionName`: `string`; `quantity?`: `number`; `priceDelta?`: `number`; \}[] \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:104](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu.order.schema.ts#L104) |
| <a id="status"></a> `status?` | \| [`PENDING`](../../type-definitions/enumerations/OrderStatus.md#pending) \| [`CONFIRMED`](../../type-definitions/enumerations/OrderStatus.md#confirmed) \| [`PREPARING`](../../type-definitions/enumerations/OrderStatus.md#preparing) \| [`READY`](../../type-definitions/enumerations/OrderStatus.md#ready) \| [`SHIPPED`](../../type-definitions/enumerations/OrderStatus.md#shipped) \| [`OUT_FOR_DELIVERY`](../../type-definitions/enumerations/OrderStatus.md#out_for_delivery) \| [`COMPLETED`](../../type-definitions/enumerations/OrderStatus.md#completed) \| [`CANCELLED`](../../type-definitions/enumerations/OrderStatus.md#cancelled) \| [`RETURNED`](../../type-definitions/enumerations/OrderStatus.md#returned) | [src/core/business-mgt/menu-management/menu.order.schema.ts:106](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu.order.schema.ts#L106) |
| <a id="preparationtime"></a> `preparationTime?` | `number` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:107](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu.order.schema.ts#L107) |
| <a id="notes"></a> `notes?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:108](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu.order.schema.ts#L108) |
| <a id="id"></a> `id?` | `string` | [src/core/business-mgt/menu-management/menu.order.schema.ts:138](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu.order.schema.ts#L138) |
