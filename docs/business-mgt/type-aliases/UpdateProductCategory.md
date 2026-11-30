[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateProductCategory

# Type Alias: UpdateProductCategory

```ts
type UpdateProductCategory = {
  parentId?: string | null;
  name?: string;
  slug?: string | null;
  description?: string | null;
  channelMappings?:   | {
     externalCategoryId: string;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
   }[]
     | null;
  iconId?: string | null;
  heroImageId?: string | null;
  displayOrder?: number | null;
  isDefault?: boolean;
  attributeBindings?:   | {
     attributeDefId: string;
     required?: boolean;
     displayOrder?: number;
   }[]
     | null;
  defaultAxisIds?: string[] | null;
  defaultChannelIds?: string[] | null;
  taxClassId?: string | null;
  targetMargin?: number | null;
  ageRestricted?: boolean | null;
  requireImage?: boolean | null;
  locationScope?:   | INHERITED
     | LOCAL
     | null;
  metadata?: Record<string, any> | null;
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

Defined in: [src/core/business-mgt/product-management/product-config.schema.ts:370](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-config.schema.ts#L370)

Schema for updating an existing product category.
All fields optional except id (required).

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="parentid"></a> `parentId?` | `string` \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:147](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-config.schema.ts#L147) |
| <a id="name"></a> `name?` | `string` | - | [src/core/business-mgt/product-management/product-config.schema.ts:148](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-config.schema.ts#L148) |
| <a id="slug"></a> `slug?` | `string` \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:149](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-config.schema.ts#L149) |
| <a id="description"></a> `description?` | `string` \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:150](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-config.schema.ts#L150) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalCategoryId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:151](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-config.schema.ts#L151) |
| <a id="iconid"></a> `iconId?` | `string` \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:154](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-config.schema.ts#L154) |
| <a id="heroimageid"></a> `heroImageId?` | `string` \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:155](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-config.schema.ts#L155) |
| <a id="displayorder"></a> `displayOrder?` | `number` \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:158](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-config.schema.ts#L158) |
| <a id="isdefault"></a> `isDefault?` | `boolean` | - | [src/core/business-mgt/product-management/product-config.schema.ts:159](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-config.schema.ts#L159) |
| <a id="attributebindings"></a> `attributeBindings?` | \| \{ `attributeDefId`: `string`; `required?`: `boolean`; `displayOrder?`: `number`; \}[] \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:162](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-config.schema.ts#L162) |
| <a id="defaultaxisids"></a> `defaultAxisIds?` | `string`[] \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:165](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-config.schema.ts#L165) |
| <a id="defaultchannelids"></a> `defaultChannelIds?` | `string`[] \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:168](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-config.schema.ts#L168) |
| <a id="taxclassid"></a> `taxClassId?` | `string` \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:171](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-config.schema.ts#L171) |
| <a id="targetmargin"></a> `targetMargin?` | `number` \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:172](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-config.schema.ts#L172) |
| <a id="agerestricted"></a> `ageRestricted?` | `boolean` \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:175](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-config.schema.ts#L175) |
| <a id="requireimage"></a> `requireImage?` | `boolean` \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:176](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-config.schema.ts#L176) |
| <a id="locationscope"></a> `locationScope?` | \| [`INHERITED`](../enumerations/CategoryLocationScope.md#inherited) \| [`LOCAL`](../enumerations/CategoryLocationScope.md#local) \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:179](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-config.schema.ts#L179) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | - | [src/core/business-mgt/product-management/product-config.schema.ts:181](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-config.schema.ts#L181) |
| <a id="placement"></a> `placement?` | \{ `placementIntent`: \{ `mode`: \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"`; \}; `anchorItemId?`: `string` \| `null`; `absoluteIndex?`: `number` \| `null`; \} | - | [src/core/business-mgt/product-management/product-config.schema.ts:310](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-config.schema.ts#L310) |
| `placement.placementIntent` | \{ `mode`: \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"`; \} | `DisplayOrderPositionIntentSchema` | [src/core/type-definitions/display-order.ts:77](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/type-definitions/display-order.ts#L77) |
| `placement.placementIntent.mode` | \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"` | - | [src/core/type-definitions/display-order.ts:24](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/type-definitions/display-order.ts#L24) |
| `placement.anchorItemId?` | `string` \| `null` | - | [src/core/type-definitions/display-order.ts:78](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/type-definitions/display-order.ts#L78) |
| `placement.absoluteIndex?` | `number` \| `null` | - | [src/core/type-definitions/display-order.ts:79](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/type-definitions/display-order.ts#L79) |
| <a id="id"></a> `id` | `string` | - | [src/core/business-mgt/product-management/product-config.schema.ts:318](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-config.schema.ts#L318) |
