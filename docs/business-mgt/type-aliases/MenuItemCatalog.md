[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / MenuItemCatalog

# Type Alias: MenuItemCatalog

```ts
type MenuItemCatalog = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  variants: {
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
  }[];
  priceRange?:   | {
     min: number;
     max: number;
   }
     | null;
  isVariantSelectable: boolean;
  modifierGroups: {
     id: string;
     name: string;
     description?: string;
     displayOrder: number;
     channelMappings?:   | {
        externalModifierGroupId: string;
        businessIntegrationConfigurationId: string;
        businessIntegrationProvider: BusinessIntegrationProvider;
      }[]
        | null;
     isActive: boolean;
     isRequired: boolean;
     minSelection: number;
     maxSelection?: number;
     options: {
        id: string;
        name: string;
        description?: string;
        priceDelta: number;
        isDefault: boolean;
        displayOrder: number;
        channelMappings?:   | {
           externalModifierOptionId: string;
           externalModifierGroupId?: string | null;
           businessIntegrationConfigurationId: string;
           businessIntegrationProvider: BusinessIntegrationProvider;
         }[]
           | null;
        isActive: boolean;
     }[];
  }[];
  name: string;
  description?: string | null;
  imageUrl?: string | null;
  modifierGroupIds: string[];
  taxRuleIds?: string[] | null;
  categoryId: string;
  category?:   | {
     id: string;
     createdAt?: number;
     updatedAt?: number;
     name: string;
     channelMappings?:   | {
        externalCategoryId: string;
        businessIntegrationConfigurationId: string;
        businessIntegrationProvider: BusinessIntegrationProvider;
      }[]
        | null;
     description?: string | null;
     displayOrder?: number | null;
     isDefault: boolean;
     draft?:   | {
        state: CatalogItemDraftState;
      }
        | null;
   }
     | null;
  ingredients?: string[] | null;
  allergens?: string[] | null;
  dietaryTags?: string[] | null;
  isAlcoholic: boolean | null;
  requiresAmount: boolean;
  nutritionalInfo?:   | {
     calories?: number | null;
     protein?: number | null;
     carbs?: number | null;
     fat?: number | null;
   }
     | null;
  isAvailable: boolean;
  preparationTime?: number | null;
  isActive: boolean;
  trackStock: boolean;
  channelMappings?:   | {
     externalMenuItemId: string;
     externalCategoryId?: string | null;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
   }[]
     | null;
  displayOrder?: number | null;
  dayParts?:   | {
     name: string;
     startTime: string;
     endTime: string;
     daysOfWeek?: string[];
   }[]
     | null;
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

Defined in: [src/core/business-mgt/menu-management/menu-catalog.schema.ts:43](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-catalog.schema.ts#L43)

Menu item catalog schema.
Menu item with its variants, price range, and modifier groups. Carries every
[BusinessMenuItemSchema](../variables/BusinessMenuItemSchema.md) field, including `requiresAmount` and `taxRuleIds`.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L10) |
| <a id="variants"></a> `variants` | \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `menuItemId`: `string`; `variantChannelMappings?`: \| \{ `externalVariantId`: `string`; `externalMenuItemId?`: `string` \| `null`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null`; `name`: `string`; `description?`: `string` \| `null`; `price`: `number`; `isAvailable`: `boolean`; `isActive`: `boolean`; `isDefault`: `boolean`; `orderCount?`: `number` \| `null`; `recentOrderCount?`: `number` \| `null`; `lastOrderedAt?`: `number` \| `null`; `metadata?`: `Record`\<`string`, `any`\> \| `null`; `draft?`: \| \{ `state`: [`CatalogItemDraftState`](../../type-definitions/enumerations/CatalogItemDraftState.md); \} \| `null`; \}[] | [src/core/business-mgt/menu-management/menu-catalog.schema.ts:30](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-catalog.schema.ts#L30) |
| <a id="pricerange"></a> `priceRange?` | \| \{ `min`: `number`; `max`: `number`; \} \| `null` | [src/core/business-mgt/menu-management/menu-catalog.schema.ts:31](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-catalog.schema.ts#L31) |
| <a id="isvariantselectable"></a> `isVariantSelectable` | `boolean` | [src/core/business-mgt/menu-management/menu-catalog.schema.ts:35](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-catalog.schema.ts#L35) |
| <a id="modifiergroups"></a> `modifierGroups` | \{ `id`: `string`; `name`: `string`; `description?`: `string`; `displayOrder`: `number`; `channelMappings?`: \| \{ `externalModifierGroupId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null`; `isActive`: `boolean`; `isRequired`: `boolean`; `minSelection`: `number`; `maxSelection?`: `number`; `options`: \{ `id`: `string`; `name`: `string`; `description?`: `string`; `priceDelta`: `number`; `isDefault`: `boolean`; `displayOrder`: `number`; `channelMappings?`: \| \{ `externalModifierOptionId`: `string`; `externalModifierGroupId?`: `string` \| `null`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null`; `isActive`: `boolean`; \}[]; \}[] | [src/core/business-mgt/menu-management/menu-catalog.schema.ts:36](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-catalog.schema.ts#L36) |
| <a id="name"></a> `name` | `string` | [src/core/business-mgt/menu-management/menu-config.schema.ts:114](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-config.schema.ts#L114) |
| <a id="description"></a> `description?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu-config.schema.ts:115](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-config.schema.ts#L115) |
| <a id="imageurl"></a> `imageUrl?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu-config.schema.ts:116](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-config.schema.ts#L116) |
| <a id="modifiergroupids"></a> `modifierGroupIds` | `string`[] | [src/core/business-mgt/menu-management/menu-config.schema.ts:118](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-config.schema.ts#L118) |
| <a id="taxruleids"></a> `taxRuleIds?` | `string`[] \| `null` | [src/core/business-mgt/menu-management/menu-config.schema.ts:119](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-config.schema.ts#L119) |
| <a id="categoryid"></a> `categoryId` | `string` | [src/core/business-mgt/menu-management/menu-config.schema.ts:120](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-config.schema.ts#L120) |
| <a id="category"></a> `category?` | \| \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `name`: `string`; `channelMappings?`: \| \{ `externalCategoryId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null`; `description?`: `string` \| `null`; `displayOrder?`: `number` \| `null`; `isDefault`: `boolean`; `draft?`: \| \{ `state`: [`CatalogItemDraftState`](../../type-definitions/enumerations/CatalogItemDraftState.md); \} \| `null`; \} \| `null` | [src/core/business-mgt/menu-management/menu-config.schema.ts:121](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-config.schema.ts#L121) |
| <a id="ingredients"></a> `ingredients?` | `string`[] \| `null` | [src/core/business-mgt/menu-management/menu-config.schema.ts:122](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-config.schema.ts#L122) |
| <a id="allergens"></a> `allergens?` | `string`[] \| `null` | [src/core/business-mgt/menu-management/menu-config.schema.ts:123](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-config.schema.ts#L123) |
| <a id="dietarytags"></a> `dietaryTags?` | `string`[] \| `null` | [src/core/business-mgt/menu-management/menu-config.schema.ts:124](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-config.schema.ts#L124) |
| <a id="isalcoholic"></a> `isAlcoholic` | `boolean` \| `null` | [src/core/business-mgt/menu-management/menu-config.schema.ts:125](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-config.schema.ts#L125) |
| <a id="requiresamount"></a> `requiresAmount` | `boolean` | [src/core/business-mgt/menu-management/menu-config.schema.ts:126](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-config.schema.ts#L126) |
| <a id="nutritionalinfo"></a> `nutritionalInfo?` | \| \{ `calories?`: `number` \| `null`; `protein?`: `number` \| `null`; `carbs?`: `number` \| `null`; `fat?`: `number` \| `null`; \} \| `null` | [src/core/business-mgt/menu-management/menu-config.schema.ts:127](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-config.schema.ts#L127) |
| <a id="isavailable"></a> `isAvailable` | `boolean` | [src/core/business-mgt/menu-management/menu-config.schema.ts:135](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-config.schema.ts#L135) |
| <a id="preparationtime"></a> `preparationTime?` | `number` \| `null` | [src/core/business-mgt/menu-management/menu-config.schema.ts:136](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-config.schema.ts#L136) |
| <a id="isactive"></a> `isActive` | `boolean` | [src/core/business-mgt/menu-management/menu-config.schema.ts:139](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-config.schema.ts#L139) |
| <a id="trackstock"></a> `trackStock` | `boolean` | [src/core/business-mgt/menu-management/menu-config.schema.ts:140](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-config.schema.ts#L140) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalMenuItemId`: `string`; `externalCategoryId?`: `string` \| `null`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | [src/core/business-mgt/menu-management/menu-config.schema.ts:141](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-config.schema.ts#L141) |
| <a id="displayorder"></a> `displayOrder?` | `number` \| `null` | [src/core/business-mgt/menu-management/menu-config.schema.ts:142](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-config.schema.ts#L142) |
| <a id="dayparts"></a> `dayParts?` | \| \{ `name`: `string`; `startTime`: `string`; `endTime`: `string`; `daysOfWeek?`: `string`[]; \}[] \| `null` | [src/core/business-mgt/menu-management/menu-config.schema.ts:145](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-config.schema.ts#L145) |
| <a id="ordercount"></a> `orderCount?` | `number` \| `null` | [src/core/business-mgt/menu-management/menu-config.schema.ts:148](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-config.schema.ts#L148) |
| <a id="recentordercount"></a> `recentOrderCount?` | `number` \| `null` | [src/core/business-mgt/menu-management/menu-config.schema.ts:149](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-config.schema.ts#L149) |
| <a id="lastorderedat"></a> `lastOrderedAt?` | `number` \| `null` | [src/core/business-mgt/menu-management/menu-config.schema.ts:150](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-config.schema.ts#L150) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | [src/core/business-mgt/menu-management/menu-config.schema.ts:152](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-config.schema.ts#L152) |
| <a id="draft"></a> `draft?` | \| \{ `state`: [`CatalogItemDraftState`](../../type-definitions/enumerations/CatalogItemDraftState.md); \} \| `null` | [src/core/business-mgt/menu-management/menu-config.schema.ts:153](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-config.schema.ts#L153) |
