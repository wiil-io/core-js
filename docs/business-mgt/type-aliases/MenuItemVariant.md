[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / MenuItemVariant

# Type Alias: MenuItemVariant

```ts
type MenuItemVariant = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  menuItemId: string;
  variantChannelMappings?:   | {
     externalVariantId: string;
     externalMenuItemId?: string | null;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
   }[]
     | null;
  name: string;
  description?: string | null;
  price: number;
  isAvailable: boolean;
  isActive: boolean;
  isDefault: boolean;
  orderCount?: number | null;
  recentOrderCount?: number | null;
  lastOrderedAt?: number | null;
  metadata?: Record<string, any> | null;
  draft?:   | {
     state: CatalogItemDraftState;
   }
     | null;
};
```

Defined in: [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:109](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L109)

Menu item variant schema.
Different sizes/options for the same menu item. Every menu item has at least one variant,
and the variant's price is the price a customer pays for that option.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/base.schema.ts#L10) |
| <a id="menuitemid"></a> `menuItemId` | `string` | [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:58](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L58) |
| <a id="variantchannelmappings"></a> `variantChannelMappings?` | \| \{ `externalVariantId`: `string`; `externalMenuItemId?`: `string` \| `null`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:60](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L60) |
| <a id="name"></a> `name` | `string` | [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:62](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L62) |
| <a id="description"></a> `description?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:63](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L63) |
| <a id="price"></a> `price` | `number` | [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:64](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L64) |
| <a id="isavailable"></a> `isAvailable` | `boolean` | [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:66](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L66) |
| <a id="isactive"></a> `isActive` | `boolean` | [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:67](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L67) |
| <a id="isdefault"></a> `isDefault` | `boolean` | [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:68](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L68) |
| <a id="ordercount"></a> `orderCount?` | `number` \| `null` | [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:71](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L71) |
| <a id="recentordercount"></a> `recentOrderCount?` | `number` \| `null` | [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:72](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L72) |
| <a id="lastorderedat"></a> `lastOrderedAt?` | `number` \| `null` | [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:73](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L73) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:75](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L75) |
| <a id="draft"></a> `draft?` | \| \{ `state`: [`CatalogItemDraftState`](../../type-definitions/enumerations/CatalogItemDraftState.md); \} \| `null` | [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:76](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L76) |
