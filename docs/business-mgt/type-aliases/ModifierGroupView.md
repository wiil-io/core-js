[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ModifierGroupView

# Type Alias: ModifierGroupView

```ts
type ModifierGroupView = {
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
};
```

Defined in: [src/core/business-mgt/menu-management/modifier.schema.ts:400](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/modifier.schema.ts#L400)

Modifier group view schema.
Group as hydrated into a menu item catalog view, with binding overrides merged.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/menu-management/modifier.schema.ts:290](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/modifier.schema.ts#L290) |
| <a id="name"></a> `name` | `string` | [src/core/business-mgt/menu-management/modifier.schema.ts:291](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/modifier.schema.ts#L291) |
| <a id="description"></a> `description?` | `string` | [src/core/business-mgt/menu-management/modifier.schema.ts:292](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/modifier.schema.ts#L292) |
| <a id="displayorder"></a> `displayOrder` | `number` | [src/core/business-mgt/menu-management/modifier.schema.ts:293](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/modifier.schema.ts#L293) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalModifierGroupId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | [src/core/business-mgt/menu-management/modifier.schema.ts:294](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/modifier.schema.ts#L294) |
| <a id="isactive"></a> `isActive` | `boolean` | [src/core/business-mgt/menu-management/modifier.schema.ts:295](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/modifier.schema.ts#L295) |
| <a id="isrequired"></a> `isRequired` | `boolean` | [src/core/business-mgt/menu-management/modifier.schema.ts:296](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/modifier.schema.ts#L296) |
| <a id="minselection"></a> `minSelection` | `number` | [src/core/business-mgt/menu-management/modifier.schema.ts:297](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/modifier.schema.ts#L297) |
| <a id="maxselection"></a> `maxSelection?` | `number` | [src/core/business-mgt/menu-management/modifier.schema.ts:298](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/modifier.schema.ts#L298) |
| <a id="options"></a> `options` | \{ `id`: `string`; `name`: `string`; `description?`: `string`; `priceDelta`: `number`; `isDefault`: `boolean`; `displayOrder`: `number`; `channelMappings?`: \| \{ `externalModifierOptionId`: `string`; `externalModifierGroupId?`: `string` \| `null`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null`; `isActive`: `boolean`; \}[] | [src/core/business-mgt/menu-management/modifier.schema.ts:299](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/modifier.schema.ts#L299) |
