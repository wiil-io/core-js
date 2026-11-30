[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / MenuSet

# Type Alias: MenuSet

```ts
type MenuSet = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  code?: string | null;
  name: string;
  description?: string | null;
  channelMappings?:   | {
     externalMenuSetId: string;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
   }[]
     | null;
  targetingMode: MenuSetTargetingMode;
  pricingMode: MenuSetPricingMode;
  fixedPrice?: number | null;
  items?:   | {
     menuItemId: string;
     menuItemVariantId: string;
     quantity: number;
     isRequired: boolean;
     displayOrder?: number | null;
   }[]
     | null;
  selector?:   | {
     menuItemIdsAny: string[];
     menuItemIdsAll: string[];
     allMenuItems: boolean;
     quantityExact?: number;
     quantityMin?: number;
     quantityMax?: number;
   }
     | null;
  isActive: boolean;
  imageUrl?: string | null;
  imageUrls?: string[] | null;
  displayOrder?: number | null;
  metadata?: Record<string, any> | null;
  draft?:   | {
     state: CatalogItemDraftState;
   }
     | null;
};
```

Defined in: [src/core/business-mgt/menu-management/menu-set.schema.ts:281](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/menu-set.schema.ts#L281)

Menu set schema.
Bundled menu items (combos, deals, meal sets).

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/base.schema.ts#L10) |
| <a id="code"></a> `code?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu-set.schema.ts:165](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/menu-set.schema.ts#L165) |
| <a id="name"></a> `name` | `string` | [src/core/business-mgt/menu-management/menu-set.schema.ts:166](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/menu-set.schema.ts#L166) |
| <a id="description"></a> `description?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu-set.schema.ts:167](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/menu-set.schema.ts#L167) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalMenuSetId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | [src/core/business-mgt/menu-management/menu-set.schema.ts:168](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/menu-set.schema.ts#L168) |
| <a id="targetingmode"></a> `targetingMode` | [`MenuSetTargetingMode`](../enumerations/MenuSetTargetingMode.md) | [src/core/business-mgt/menu-management/menu-set.schema.ts:169](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/menu-set.schema.ts#L169) |
| <a id="pricingmode"></a> `pricingMode` | [`MenuSetPricingMode`](../enumerations/MenuSetPricingMode.md) | [src/core/business-mgt/menu-management/menu-set.schema.ts:170](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/menu-set.schema.ts#L170) |
| <a id="fixedprice"></a> `fixedPrice?` | `number` \| `null` | [src/core/business-mgt/menu-management/menu-set.schema.ts:171](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/menu-set.schema.ts#L171) |
| <a id="items"></a> `items?` | \| \{ `menuItemId`: `string`; `menuItemVariantId`: `string`; `quantity`: `number`; `isRequired`: `boolean`; `displayOrder?`: `number` \| `null`; \}[] \| `null` | [src/core/business-mgt/menu-management/menu-set.schema.ts:172](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/menu-set.schema.ts#L172) |
| <a id="selector"></a> `selector?` | \| \{ `menuItemIdsAny`: `string`[]; `menuItemIdsAll`: `string`[]; `allMenuItems`: `boolean`; `quantityExact?`: `number`; `quantityMin?`: `number`; `quantityMax?`: `number`; \} \| `null` | [src/core/business-mgt/menu-management/menu-set.schema.ts:173](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/menu-set.schema.ts#L173) |
| <a id="isactive"></a> `isActive` | `boolean` | [src/core/business-mgt/menu-management/menu-set.schema.ts:174](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/menu-set.schema.ts#L174) |
| <a id="imageurl"></a> `imageUrl?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu-set.schema.ts:175](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/menu-set.schema.ts#L175) |
| <a id="imageurls"></a> `imageUrls?` | `string`[] \| `null` | [src/core/business-mgt/menu-management/menu-set.schema.ts:176](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/menu-set.schema.ts#L176) |
| <a id="displayorder"></a> `displayOrder?` | `number` \| `null` | [src/core/business-mgt/menu-management/menu-set.schema.ts:177](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/menu-set.schema.ts#L177) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | [src/core/business-mgt/menu-management/menu-set.schema.ts:178](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/menu-set.schema.ts#L178) |
| <a id="draft"></a> `draft?` | \| \{ `state`: [`CatalogItemDraftState`](../../type-definitions/enumerations/CatalogItemDraftState.md); \} \| `null` | [src/core/business-mgt/menu-management/menu-set.schema.ts:179](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/menu-management/menu-set.schema.ts#L179) |
