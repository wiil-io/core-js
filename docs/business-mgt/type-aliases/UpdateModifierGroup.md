[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateModifierGroup

# Type Alias: UpdateModifierGroup

```ts
type UpdateModifierGroup = {
  locationId?: string | null;
  name?: string;
  description?: string;
  minSelection?: number;
  maxSelection?: number;
  isRequired?: boolean;
  displayOrder?: number;
  channelMappings?:   | {
     externalModifierGroupId: string;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
   }[]
     | null;
  isActive?: boolean;
  trackStock?: boolean;
  options?: {
     locationId?: string | null;
     name: string;
     description?: string;
     priceDelta?: number;
     isDefault?: boolean;
     displayOrder?: number;
     channelMappings?:   | {
        externalModifierOptionId: string;
        externalModifierGroupId?: string | null;
        businessIntegrationConfigurationId: string;
        businessIntegrationProvider: BusinessIntegrationProvider;
      }[]
        | null;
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
  }[];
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

Defined in: [src/core/business-mgt/menu-management/modifier.schema.ts:408](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/modifier.schema.ts#L408)

Schema for updating an existing modifier group.
All fields optional except id; omitted fields are left unchanged.
When `options` is provided, it replaces the group's options.

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | - | [src/core/business-mgt/menu-management/modifier.schema.ts:106](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/modifier.schema.ts#L106) |
| <a id="name"></a> `name?` | `string` | - | [src/core/business-mgt/menu-management/modifier.schema.ts:107](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/modifier.schema.ts#L107) |
| <a id="description"></a> `description?` | `string` | - | [src/core/business-mgt/menu-management/modifier.schema.ts:108](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/modifier.schema.ts#L108) |
| <a id="minselection"></a> `minSelection?` | `number` | - | [src/core/business-mgt/menu-management/modifier.schema.ts:110](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/modifier.schema.ts#L110) |
| <a id="maxselection"></a> `maxSelection?` | `number` | - | [src/core/business-mgt/menu-management/modifier.schema.ts:111](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/modifier.schema.ts#L111) |
| <a id="isrequired"></a> `isRequired?` | `boolean` | - | [src/core/business-mgt/menu-management/modifier.schema.ts:112](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/modifier.schema.ts#L112) |
| <a id="displayorder"></a> `displayOrder?` | `number` | - | [src/core/business-mgt/menu-management/modifier.schema.ts:113](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/modifier.schema.ts#L113) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalModifierGroupId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | - | [src/core/business-mgt/menu-management/modifier.schema.ts:114](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/modifier.schema.ts#L114) |
| <a id="isactive"></a> `isActive?` | `boolean` | - | [src/core/business-mgt/menu-management/modifier.schema.ts:115](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/modifier.schema.ts#L115) |
| <a id="trackstock"></a> `trackStock?` | `boolean` | - | [src/core/business-mgt/menu-management/modifier.schema.ts:116](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/modifier.schema.ts#L116) |
| <a id="options"></a> `options?` | \{ `locationId?`: `string` \| `null`; `name`: `string`; `description?`: `string`; `priceDelta?`: `number`; `isDefault?`: `boolean`; `displayOrder?`: `number`; `channelMappings?`: \| \{ `externalModifierOptionId`: `string`; `externalModifierGroupId?`: `string` \| `null`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null`; `isActive?`: `boolean`; `placement?`: \{ `placementIntent`: \{ `mode`: \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"`; \}; `anchorItemId?`: `string` \| `null`; `absoluteIndex?`: `number` \| `null`; \}; \}[] | - | [src/core/business-mgt/menu-management/modifier.schema.ts:338](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/modifier.schema.ts#L338) |
| <a id="placement"></a> `placement?` | \{ `placementIntent`: \{ `mode`: \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"`; \}; `anchorItemId?`: `string` \| `null`; `absoluteIndex?`: `number` \| `null`; \} | - | [src/core/business-mgt/menu-management/modifier.schema.ts:339](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/modifier.schema.ts#L339) |
| `placement.placementIntent` | \{ `mode`: \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"`; \} | `DisplayOrderPositionIntentSchema` | [src/core/type-definitions/display-order.ts:77](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/type-definitions/display-order.ts#L77) |
| `placement.placementIntent.mode` | \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"` | - | [src/core/type-definitions/display-order.ts:24](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/type-definitions/display-order.ts#L24) |
| `placement.anchorItemId?` | `string` \| `null` | - | [src/core/type-definitions/display-order.ts:78](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/type-definitions/display-order.ts#L78) |
| `placement.absoluteIndex?` | `number` \| `null` | - | [src/core/type-definitions/display-order.ts:79](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/type-definitions/display-order.ts#L79) |
| <a id="id"></a> `id` | `string` | - | [src/core/business-mgt/menu-management/modifier.schema.ts:379](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/modifier.schema.ts#L379) |
