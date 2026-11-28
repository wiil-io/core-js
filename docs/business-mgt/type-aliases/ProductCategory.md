[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ProductCategory

# Type Alias: ProductCategory

```ts
type ProductCategory = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  parentId?: string | null;
  name: string;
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
  isDefault: boolean;
  attributeBindings?:   | {
     attributeDefId: string;
     required: boolean;
     displayOrder: number;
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
  draft?:   | {
     state: CatalogItemDraftState;
   }
     | null;
};
```

Defined in: [src/core/business-mgt/product-management/product-config.schema.ts:368](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L368)

Product category schema.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/base.schema.ts#L10) |
| <a id="parentid"></a> `parentId?` | `string` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:147](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L147) |
| <a id="name"></a> `name` | `string` | [src/core/business-mgt/product-management/product-config.schema.ts:148](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L148) |
| <a id="slug"></a> `slug?` | `string` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:149](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L149) |
| <a id="description"></a> `description?` | `string` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:150](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L150) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalCategoryId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:151](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L151) |
| <a id="iconid"></a> `iconId?` | `string` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:154](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L154) |
| <a id="heroimageid"></a> `heroImageId?` | `string` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:155](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L155) |
| <a id="displayorder"></a> `displayOrder?` | `number` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:158](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L158) |
| <a id="isdefault"></a> `isDefault` | `boolean` | [src/core/business-mgt/product-management/product-config.schema.ts:159](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L159) |
| <a id="attributebindings"></a> `attributeBindings?` | \| \{ `attributeDefId`: `string`; `required`: `boolean`; `displayOrder`: `number`; \}[] \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:162](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L162) |
| <a id="defaultaxisids"></a> `defaultAxisIds?` | `string`[] \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:165](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L165) |
| <a id="defaultchannelids"></a> `defaultChannelIds?` | `string`[] \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:168](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L168) |
| <a id="taxclassid"></a> `taxClassId?` | `string` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:171](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L171) |
| <a id="targetmargin"></a> `targetMargin?` | `number` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:172](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L172) |
| <a id="agerestricted"></a> `ageRestricted?` | `boolean` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:175](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L175) |
| <a id="requireimage"></a> `requireImage?` | `boolean` \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:176](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L176) |
| <a id="locationscope"></a> `locationScope?` | \| [`INHERITED`](../enumerations/CategoryLocationScope.md#inherited) \| [`LOCAL`](../enumerations/CategoryLocationScope.md#local) \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:179](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L179) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:181](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L181) |
| <a id="draft"></a> `draft?` | \| \{ `state`: [`CatalogItemDraftState`](../../type-definitions/enumerations/CatalogItemDraftState.md); \} \| `null` | [src/core/business-mgt/product-management/product-config.schema.ts:182](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-config.schema.ts#L182) |
