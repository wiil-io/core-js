[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateMenuItemVariant

# Type Alias: UpdateMenuItemVariant

```ts
type UpdateMenuItemVariant = {
  menuItemId?: string;
  variantChannelMappings?:   | {
     externalVariantId: string;
     externalMenuItemId?: string | null;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
   }[]
     | null;
  name?: string;
  description?: string | null;
  price?: number;
  isAvailable?: boolean;
  isActive?: boolean;
  isDefault?: boolean;
  metadata?: Record<string, any> | null;
  id: string;
};
```

Defined in: [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:111](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L111)

Schema for updating an existing menu item variant.
All fields are optional except id; omitted fields are left unchanged.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="menuitemid"></a> `menuItemId?` | `string` | [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:58](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L58) |
| <a id="variantchannelmappings"></a> `variantChannelMappings?` | \| \{ `externalVariantId`: `string`; `externalMenuItemId?`: `string` \| `null`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:60](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L60) |
| <a id="name"></a> `name?` | `string` | [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:62](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L62) |
| <a id="description"></a> `description?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:63](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L63) |
| <a id="price"></a> `price?` | `number` | [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:64](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L64) |
| <a id="isavailable"></a> `isAvailable?` | `boolean` | [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:66](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L66) |
| <a id="isactive"></a> `isActive?` | `boolean` | [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:67](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L67) |
| <a id="isdefault"></a> `isDefault?` | `boolean` | [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:68](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L68) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:75](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L75) |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:102](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L102) |
