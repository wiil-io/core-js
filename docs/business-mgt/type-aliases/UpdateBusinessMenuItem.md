[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateBusinessMenuItem

# Type Alias: UpdateBusinessMenuItem

```ts
type UpdateBusinessMenuItem = {
  name?: string;
  description?: string | null;
  imageUrl?: string | null;
  modifierGroupIds?: string[];
  taxRuleIds?: string[] | null;
  ingredients?: string[] | null;
  allergens?: string[] | null;
  dietaryTags?: string[] | null;
  isAlcoholic?: boolean | null;
  requiresAmount?: boolean;
  nutritionalInfo?:   | {
     calories?: number | null;
     protein?: number | null;
     carbs?: number | null;
     fat?: number | null;
   }
     | null;
  isAvailable?: boolean;
  preparationTime?: number | null;
  isActive?: boolean;
  trackStock?: boolean;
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
  metadata?: Record<string, any> | null;
  categoryId?: string | null;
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
  category?: string | null;
};
```

Defined in: [src/core/business-mgt/menu-management/menu-config.schema.ts:235](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-config.schema.ts#L235)

Schema for updating an existing business menu item.
All fields optional except id; omitted fields are left unchanged.
Variants are managed through the menu item variant endpoints.

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="name"></a> `name?` | `string` | - | [src/core/business-mgt/menu-management/menu-config.schema.ts:114](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-config.schema.ts#L114) |
| <a id="description"></a> `description?` | `string` \| `null` | - | [src/core/business-mgt/menu-management/menu-config.schema.ts:115](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-config.schema.ts#L115) |
| <a id="imageurl"></a> `imageUrl?` | `string` \| `null` | - | [src/core/business-mgt/menu-management/menu-config.schema.ts:116](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-config.schema.ts#L116) |
| <a id="modifiergroupids"></a> `modifierGroupIds?` | `string`[] | - | [src/core/business-mgt/menu-management/menu-config.schema.ts:118](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-config.schema.ts#L118) |
| <a id="taxruleids"></a> `taxRuleIds?` | `string`[] \| `null` | - | [src/core/business-mgt/menu-management/menu-config.schema.ts:119](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-config.schema.ts#L119) |
| <a id="ingredients"></a> `ingredients?` | `string`[] \| `null` | - | [src/core/business-mgt/menu-management/menu-config.schema.ts:122](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-config.schema.ts#L122) |
| <a id="allergens"></a> `allergens?` | `string`[] \| `null` | - | [src/core/business-mgt/menu-management/menu-config.schema.ts:123](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-config.schema.ts#L123) |
| <a id="dietarytags"></a> `dietaryTags?` | `string`[] \| `null` | - | [src/core/business-mgt/menu-management/menu-config.schema.ts:124](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-config.schema.ts#L124) |
| <a id="isalcoholic"></a> `isAlcoholic?` | `boolean` \| `null` | - | [src/core/business-mgt/menu-management/menu-config.schema.ts:125](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-config.schema.ts#L125) |
| <a id="requiresamount"></a> `requiresAmount?` | `boolean` | - | [src/core/business-mgt/menu-management/menu-config.schema.ts:126](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-config.schema.ts#L126) |
| <a id="nutritionalinfo"></a> `nutritionalInfo?` | \| \{ `calories?`: `number` \| `null`; `protein?`: `number` \| `null`; `carbs?`: `number` \| `null`; `fat?`: `number` \| `null`; \} \| `null` | - | [src/core/business-mgt/menu-management/menu-config.schema.ts:127](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-config.schema.ts#L127) |
| <a id="isavailable"></a> `isAvailable?` | `boolean` | - | [src/core/business-mgt/menu-management/menu-config.schema.ts:135](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-config.schema.ts#L135) |
| <a id="preparationtime"></a> `preparationTime?` | `number` \| `null` | - | [src/core/business-mgt/menu-management/menu-config.schema.ts:136](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-config.schema.ts#L136) |
| <a id="isactive"></a> `isActive?` | `boolean` | - | [src/core/business-mgt/menu-management/menu-config.schema.ts:139](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-config.schema.ts#L139) |
| <a id="trackstock"></a> `trackStock?` | `boolean` | - | [src/core/business-mgt/menu-management/menu-config.schema.ts:140](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-config.schema.ts#L140) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalMenuItemId`: `string`; `externalCategoryId?`: `string` \| `null`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | - | [src/core/business-mgt/menu-management/menu-config.schema.ts:141](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-config.schema.ts#L141) |
| <a id="displayorder"></a> `displayOrder?` | `number` \| `null` | - | [src/core/business-mgt/menu-management/menu-config.schema.ts:142](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-config.schema.ts#L142) |
| <a id="dayparts"></a> `dayParts?` | \| \{ `name`: `string`; `startTime`: `string`; `endTime`: `string`; `daysOfWeek?`: `string`[]; \}[] \| `null` | - | [src/core/business-mgt/menu-management/menu-config.schema.ts:145](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-config.schema.ts#L145) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | - | [src/core/business-mgt/menu-management/menu-config.schema.ts:152](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-config.schema.ts#L152) |
| <a id="categoryid"></a> `categoryId?` | `string` \| `null` | - | [src/core/business-mgt/menu-management/menu-config.schema.ts:197](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-config.schema.ts#L197) |
| <a id="placement"></a> `placement?` | \{ `placementIntent`: \{ `mode`: \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"`; \}; `anchorItemId?`: `string` \| `null`; `absoluteIndex?`: `number` \| `null`; \} | - | [src/core/business-mgt/menu-management/menu-config.schema.ts:198](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-config.schema.ts#L198) |
| `placement.placementIntent` | \{ `mode`: \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"`; \} | `DisplayOrderPositionIntentSchema` | [src/core/type-definitions/display-order.ts:77](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/type-definitions/display-order.ts#L77) |
| `placement.placementIntent.mode` | \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"` | - | [src/core/type-definitions/display-order.ts:24](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/type-definitions/display-order.ts#L24) |
| `placement.anchorItemId?` | `string` \| `null` | - | [src/core/type-definitions/display-order.ts:78](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/type-definitions/display-order.ts#L78) |
| `placement.absoluteIndex?` | `number` \| `null` | - | [src/core/type-definitions/display-order.ts:79](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/type-definitions/display-order.ts#L79) |
| <a id="id"></a> `id` | `string` | - | [src/core/business-mgt/menu-management/menu-config.schema.ts:222](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-config.schema.ts#L222) |
| <a id="category"></a> `category?` | `string` \| `null` | - | [src/core/business-mgt/menu-management/menu-config.schema.ts:223](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-config.schema.ts#L223) |
