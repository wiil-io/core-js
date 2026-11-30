[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ItemModifierBinding

# Type Alias: ItemModifierBinding

```ts
type ItemModifierBinding = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  locationId?: string | null;
  menuItemId?: string;
  menuItemVariantId?: string;
  menuSetId?: string;
  modifierGroupId: string;
  isRequiredOverride?: boolean;
  minSelectionOverride?: number;
  maxSelectionOverride?: number;
  excludedOptionIds?: string[];
  optionOverrides?: {
     modifierOptionId: string;
     priceDeltaOverride?: number;
     isDefaultOverride?: boolean;
     displayOrderOverride?: number;
  }[];
  displayOrder: number;
  isActive: boolean;
  draft?:   | {
     state: CatalogItemDraftState;
   }
     | null;
};
```

Defined in: [src/core/business-mgt/menu-management/modifier.schema.ts:397](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/modifier.schema.ts#L397)

Item modifier binding schema.
Attaches a modifier group to exactly one menu item (optionally one of its variants) or menu set.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L10) |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/business-mgt/menu-management/modifier.schema.ts:169](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/modifier.schema.ts#L169) |
| <a id="menuitemid"></a> `menuItemId?` | `string` | [src/core/business-mgt/menu-management/modifier.schema.ts:170](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/modifier.schema.ts#L170) |
| <a id="menuitemvariantid"></a> `menuItemVariantId?` | `string` | [src/core/business-mgt/menu-management/modifier.schema.ts:171](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/modifier.schema.ts#L171) |
| <a id="menusetid"></a> `menuSetId?` | `string` | [src/core/business-mgt/menu-management/modifier.schema.ts:172](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/modifier.schema.ts#L172) |
| <a id="modifiergroupid"></a> `modifierGroupId` | `string` | [src/core/business-mgt/menu-management/modifier.schema.ts:173](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/modifier.schema.ts#L173) |
| <a id="isrequiredoverride"></a> `isRequiredOverride?` | `boolean` | [src/core/business-mgt/menu-management/modifier.schema.ts:174](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/modifier.schema.ts#L174) |
| <a id="minselectionoverride"></a> `minSelectionOverride?` | `number` | [src/core/business-mgt/menu-management/modifier.schema.ts:175](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/modifier.schema.ts#L175) |
| <a id="maxselectionoverride"></a> `maxSelectionOverride?` | `number` | [src/core/business-mgt/menu-management/modifier.schema.ts:176](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/modifier.schema.ts#L176) |
| <a id="excludedoptionids"></a> `excludedOptionIds?` | `string`[] | [src/core/business-mgt/menu-management/modifier.schema.ts:177](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/modifier.schema.ts#L177) |
| <a id="optionoverrides"></a> `optionOverrides?` | \{ `modifierOptionId`: `string`; `priceDeltaOverride?`: `number`; `isDefaultOverride?`: `boolean`; `displayOrderOverride?`: `number`; \}[] | [src/core/business-mgt/menu-management/modifier.schema.ts:178](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/modifier.schema.ts#L178) |
| <a id="displayorder"></a> `displayOrder` | `number` | [src/core/business-mgt/menu-management/modifier.schema.ts:179](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/modifier.schema.ts#L179) |
| <a id="isactive"></a> `isActive` | `boolean` | [src/core/business-mgt/menu-management/modifier.schema.ts:180](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/modifier.schema.ts#L180) |
| <a id="draft"></a> `draft?` | \| \{ `state`: [`CatalogItemDraftState`](../../type-definitions/enumerations/CatalogItemDraftState.md); \} \| `null` | [src/core/business-mgt/menu-management/modifier.schema.ts:181](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/modifier.schema.ts#L181) |
