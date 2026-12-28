[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateTaxRule

# Type Alias: UpdateTaxRule

```ts
type UpdateTaxRule = {
  locationId?: string | null;
  name?: string;
  scope?:   | ORDER
     | ITEM
     | SERVICE
     | DELIVERY;
  rateType?:   | PERCENTAGE
     | FIXED;
  rateValue?: number;
  currency?: string;
  catalogScope?:   | ROOM
     | RENTAL
     | ALL
     | MENU
     | PRODUCT
     | SERVICE
     | SET
     | MEMBERSHIP;
  externalTaxId?: string;
  isInclusive?: boolean;
  priority?: number;
  isCompound?: boolean;
  effectiveFrom?: number | null;
  effectiveTo?: number | null;
  isActive?: boolean;
  channelMappings?:   | {
     externalTaxId: string;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
   }[]
     | null;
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

Defined in: [src/core/business-mgt/tax-rule.schema.ts:138](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/tax-rule.schema.ts#L138)

Schema for updating an existing tax rule.
All fields optional except id. An update carries only the fields it changes,
so the rate and effective-window rules are checked by the service against the
stored rule with the change applied.

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | - | [src/core/business-mgt/tax-rule.schema.ts:60](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/tax-rule.schema.ts#L60) |
| <a id="name"></a> `name?` | `string` | - | [src/core/business-mgt/tax-rule.schema.ts:61](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/tax-rule.schema.ts#L61) |
| <a id="scope"></a> `scope?` | \| [`ORDER`](../../type-definitions/enumerations/TaxScope.md#order) \| [`ITEM`](../../type-definitions/enumerations/TaxScope.md#item) \| [`SERVICE`](../../type-definitions/enumerations/TaxScope.md#service) \| [`DELIVERY`](../../type-definitions/enumerations/TaxScope.md#delivery) | - | [src/core/business-mgt/tax-rule.schema.ts:62](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/tax-rule.schema.ts#L62) |
| <a id="ratetype"></a> `rateType?` | \| [`PERCENTAGE`](../../type-definitions/enumerations/TaxRateType.md#percentage) \| [`FIXED`](../../type-definitions/enumerations/TaxRateType.md#fixed) | - | [src/core/business-mgt/tax-rule.schema.ts:63](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/tax-rule.schema.ts#L63) |
| <a id="ratevalue"></a> `rateValue?` | `number` | - | [src/core/business-mgt/tax-rule.schema.ts:64](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/tax-rule.schema.ts#L64) |
| <a id="currency"></a> `currency?` | `string` | - | [src/core/business-mgt/tax-rule.schema.ts:65](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/tax-rule.schema.ts#L65) |
| <a id="catalogscope"></a> `catalogScope?` | \| [`ROOM`](../../type-definitions/enumerations/TaxCatalogScope.md#room) \| [`RENTAL`](../../type-definitions/enumerations/TaxCatalogScope.md#rental) \| [`ALL`](../../type-definitions/enumerations/TaxCatalogScope.md#all) \| [`MENU`](../../type-definitions/enumerations/TaxCatalogScope.md#menu) \| [`PRODUCT`](../../type-definitions/enumerations/TaxCatalogScope.md#product) \| [`SERVICE`](../../type-definitions/enumerations/TaxCatalogScope.md#service) \| [`SET`](../../type-definitions/enumerations/TaxCatalogScope.md#set) \| [`MEMBERSHIP`](../../type-definitions/enumerations/TaxCatalogScope.md#membership) | - | [src/core/business-mgt/tax-rule.schema.ts:66](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/tax-rule.schema.ts#L66) |
| <a id="externaltaxid"></a> `externalTaxId?` | `string` | - | [src/core/business-mgt/tax-rule.schema.ts:67](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/tax-rule.schema.ts#L67) |
| <a id="isinclusive"></a> `isInclusive?` | `boolean` | - | [src/core/business-mgt/tax-rule.schema.ts:68](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/tax-rule.schema.ts#L68) |
| <a id="priority"></a> `priority?` | `number` | - | [src/core/business-mgt/tax-rule.schema.ts:69](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/tax-rule.schema.ts#L69) |
| <a id="iscompound"></a> `isCompound?` | `boolean` | - | [src/core/business-mgt/tax-rule.schema.ts:70](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/tax-rule.schema.ts#L70) |
| <a id="effectivefrom"></a> `effectiveFrom?` | `number` \| `null` | - | [src/core/business-mgt/tax-rule.schema.ts:71](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/tax-rule.schema.ts#L71) |
| <a id="effectiveto"></a> `effectiveTo?` | `number` \| `null` | - | [src/core/business-mgt/tax-rule.schema.ts:72](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/tax-rule.schema.ts#L72) |
| <a id="isactive"></a> `isActive?` | `boolean` | - | [src/core/business-mgt/tax-rule.schema.ts:73](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/tax-rule.schema.ts#L73) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalTaxId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | - | [src/core/business-mgt/tax-rule.schema.ts:74](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/tax-rule.schema.ts#L74) |
| <a id="placement"></a> `placement?` | \{ `placementIntent`: \{ `mode`: \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"`; \}; `anchorItemId?`: `string` \| `null`; `absoluteIndex?`: `number` \| `null`; \} | - | [src/core/business-mgt/tax-rule.schema.ts:111](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/tax-rule.schema.ts#L111) |
| `placement.placementIntent` | \{ `mode`: \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"`; \} | `DisplayOrderPositionIntentSchema` | [src/core/type-definitions/display-order.ts:77](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/type-definitions/display-order.ts#L77) |
| `placement.placementIntent.mode` | \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"` | - | [src/core/type-definitions/display-order.ts:24](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/type-definitions/display-order.ts#L24) |
| `placement.anchorItemId?` | `string` \| `null` | - | [src/core/type-definitions/display-order.ts:78](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/type-definitions/display-order.ts#L78) |
| `placement.absoluteIndex?` | `number` \| `null` | - | [src/core/type-definitions/display-order.ts:79](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/type-definitions/display-order.ts#L79) |
| <a id="id"></a> `id` | `string` | - | [src/core/business-mgt/tax-rule.schema.ts:128](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/tax-rule.schema.ts#L128) |
