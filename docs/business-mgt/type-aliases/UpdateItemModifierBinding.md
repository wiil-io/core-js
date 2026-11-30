[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateItemModifierBinding

# Type Alias: UpdateItemModifierBinding

```ts
type UpdateItemModifierBinding = {
  locationId?: string | null;
  menuItemId?: string;
  menuItemVariantId?: string;
  menuSetId?: string;
  modifierGroupId?: string;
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
  displayOrder?: number;
  isActive?: boolean;
  placement?: {
     placementIntent: {
        mode:   | "BEGINNING"
           | "END"
           | "KEEP_CURRENT"
           | "BEFORE_ITEM"
           | "AFTER_ITEM"
           | "ABSOLUTE_INDEX";
     };
     anchorItemId?: string | null;
     absoluteIndex?: number | null;
  };
  id: string;
};
```

Defined in: [src/core/business-mgt/menu-management/modifier.schema.ts:409](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/modifier.schema.ts#L409)

Schema for updating an existing item modifier binding.
All fields optional except id; omitted fields are left unchanged.

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | - | [src/core/business-mgt/menu-management/modifier.schema.ts:169](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/modifier.schema.ts#L169) |
| <a id="menuitemid"></a> `menuItemId?` | `string` | - | [src/core/business-mgt/menu-management/modifier.schema.ts:170](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/modifier.schema.ts#L170) |
| <a id="menuitemvariantid"></a> `menuItemVariantId?` | `string` | - | [src/core/business-mgt/menu-management/modifier.schema.ts:171](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/modifier.schema.ts#L171) |
| <a id="menusetid"></a> `menuSetId?` | `string` | - | [src/core/business-mgt/menu-management/modifier.schema.ts:172](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/modifier.schema.ts#L172) |
| <a id="modifiergroupid"></a> `modifierGroupId?` | `string` | - | [src/core/business-mgt/menu-management/modifier.schema.ts:173](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/modifier.schema.ts#L173) |
| <a id="isrequiredoverride"></a> `isRequiredOverride?` | `boolean` | - | [src/core/business-mgt/menu-management/modifier.schema.ts:174](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/modifier.schema.ts#L174) |
| <a id="minselectionoverride"></a> `minSelectionOverride?` | `number` | - | [src/core/business-mgt/menu-management/modifier.schema.ts:175](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/modifier.schema.ts#L175) |
| <a id="maxselectionoverride"></a> `maxSelectionOverride?` | `number` | - | [src/core/business-mgt/menu-management/modifier.schema.ts:176](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/modifier.schema.ts#L176) |
| <a id="excludedoptionids"></a> `excludedOptionIds?` | `string`[] | - | [src/core/business-mgt/menu-management/modifier.schema.ts:177](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/modifier.schema.ts#L177) |
| <a id="optionoverrides"></a> `optionOverrides?` | \{ `modifierOptionId`: `string`; `priceDeltaOverride?`: `number`; `isDefaultOverride?`: `boolean`; `displayOrderOverride?`: `number`; \}[] | - | [src/core/business-mgt/menu-management/modifier.schema.ts:178](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/modifier.schema.ts#L178) |
| <a id="displayorder"></a> `displayOrder?` | `number` | - | [src/core/business-mgt/menu-management/modifier.schema.ts:179](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/modifier.schema.ts#L179) |
| <a id="isactive"></a> `isActive?` | `boolean` | - | [src/core/business-mgt/menu-management/modifier.schema.ts:180](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/modifier.schema.ts#L180) |
| <a id="placement"></a> `placement?` | \{ `placementIntent`: \{ `mode`: \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"`; \}; `anchorItemId?`: `string` \| `null`; `absoluteIndex?`: `number` \| `null`; \} | - | [src/core/business-mgt/menu-management/modifier.schema.ts:362](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/modifier.schema.ts#L362) |
| `placement.placementIntent` | \{ `mode`: \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"`; \} | `DisplayOrderPositionIntentSchema` | [src/core/type-definitions/display-order.ts:77](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/type-definitions/display-order.ts#L77) |
| `placement.placementIntent.mode` | \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"` | - | [src/core/type-definitions/display-order.ts:24](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/type-definitions/display-order.ts#L24) |
| `placement.anchorItemId?` | `string` \| `null` | - | [src/core/type-definitions/display-order.ts:78](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/type-definitions/display-order.ts#L78) |
| `placement.absoluteIndex?` | `number` \| `null` | - | [src/core/type-definitions/display-order.ts:79](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/type-definitions/display-order.ts#L79) |
| <a id="id"></a> `id` | `string` | - | [src/core/business-mgt/menu-management/modifier.schema.ts:387](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/modifier.schema.ts#L387) |
