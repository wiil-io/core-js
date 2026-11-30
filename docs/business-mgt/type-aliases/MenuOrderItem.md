[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / MenuOrderItem

# Type Alias: MenuOrderItem

```ts
type MenuOrderItem = {
  menuItemId: string;
  variantId: string;
  menuSetId?: string | null;
  itemName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  specialInstructions: string | null;
  customizations:   | {
     name: string;
     value: string;
     additionalCost: number;
   }[]
     | null;
  modifiers?:   | {
     modifierGroupId?: string;
     modifierOptionId?: string;
     externalModifierGroupId?: string;
     externalModifierOptionId?: string;
     groupName: string;
     optionName: string;
     quantity: number;
     priceDelta: number;
   }[]
     | null;
  status: OrderStatus;
  preparationTime: number | null;
  notes: string | null;
  id: string;
  menuOrderId: string;
  requiresAmount: boolean;
  roundNumber?: number | null;
};
```

Defined in: [src/core/business-mgt/menu-management/menu.order.schema.ts:317](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu.order.schema.ts#L317)

Menu order item schema.
Item with IDs (for existing items).

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="menuitemid"></a> `menuItemId` | `string` | [src/core/business-mgt/menu-management/menu.order.schema.ts:89](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu.order.schema.ts#L89) |
| <a id="variantid"></a> `variantId` | `string` | [src/core/business-mgt/menu-management/menu.order.schema.ts:90](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu.order.schema.ts#L90) |
| <a id="menusetid"></a> `menuSetId?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:91](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu.order.schema.ts#L91) |
| <a id="itemname"></a> `itemName` | `string` | [src/core/business-mgt/menu-management/menu.order.schema.ts:92](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu.order.schema.ts#L92) |
| <a id="quantity"></a> `quantity` | `number` | [src/core/business-mgt/menu-management/menu.order.schema.ts:93](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu.order.schema.ts#L93) |
| <a id="unitprice"></a> `unitPrice` | `number` | [src/core/business-mgt/menu-management/menu.order.schema.ts:94](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu.order.schema.ts#L94) |
| <a id="totalprice"></a> `totalPrice` | `number` | [src/core/business-mgt/menu-management/menu.order.schema.ts:95](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu.order.schema.ts#L95) |
| <a id="specialinstructions"></a> `specialInstructions` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:98](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu.order.schema.ts#L98) |
| <a id="customizations"></a> `customizations` | \| \{ `name`: `string`; `value`: `string`; `additionalCost`: `number`; \}[] \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:99](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu.order.schema.ts#L99) |
| <a id="modifiers"></a> `modifiers?` | \| \{ `modifierGroupId?`: `string`; `modifierOptionId?`: `string`; `externalModifierGroupId?`: `string`; `externalModifierOptionId?`: `string`; `groupName`: `string`; `optionName`: `string`; `quantity`: `number`; `priceDelta`: `number`; \}[] \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:104](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu.order.schema.ts#L104) |
| <a id="status"></a> `status` | [`OrderStatus`](../../type-definitions/enumerations/OrderStatus.md) | [src/core/business-mgt/menu-management/menu.order.schema.ts:106](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu.order.schema.ts#L106) |
| <a id="preparationtime"></a> `preparationTime` | `number` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:107](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu.order.schema.ts#L107) |
| <a id="notes"></a> `notes` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:108](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu.order.schema.ts#L108) |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/menu-management/menu.order.schema.ts:122](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu.order.schema.ts#L122) |
| <a id="menuorderid"></a> `menuOrderId` | `string` | [src/core/business-mgt/menu-management/menu.order.schema.ts:123](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu.order.schema.ts#L123) |
| <a id="requiresamount"></a> `requiresAmount` | `boolean` | [src/core/business-mgt/menu-management/menu.order.schema.ts:124](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu.order.schema.ts#L124) |
| <a id="roundnumber"></a> `roundNumber?` | `number` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:125](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu.order.schema.ts#L125) |
