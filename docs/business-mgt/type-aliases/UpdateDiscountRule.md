[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateDiscountRule

# Type Alias: UpdateDiscountRule

```ts
type UpdateDiscountRule = {
  locationId?: string | null;
  name?: string;
  code?: string;
  scope?:   | ORDER
     | ITEM
     | SHIPPING
     | SET;
  type?:   | PERCENTAGE
     | FIXED;
  value?: number;
  currency?: string;
  catalogScope?:   | ROOM
     | RENTAL
     | ALL
     | MENU
     | PRODUCT
     | SERVICE
     | SET;
  externalDiscountId?: string | null;
  minSubtotal?: number | null;
  customerSegment?: string | null;
  firstOrderOnly?: boolean;
  maxUses?: number | null;
  maxUsesPerCustomer?: number | null;
  isStackable?: boolean;
  priority?: number;
  effectiveFrom?: number | null;
  effectiveTo?: number | null;
  isActive?: boolean;
  channelMappings?:   | {
     externalDiscountId: string;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
   }[]
     | null;
  id: string;
};
```

Defined in: [src/core/business-mgt/discount-rule.schema.ts:137](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/discount-rule.schema.ts#L137)

Schema for updating an existing discount rule.
All fields optional except id. Fields that carry a default on create
(scope, type, currency, catalogScope, firstOrderOnly, isStackable, priority,
isActive) accept a value but not null. Display placement is set on create only.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/business-mgt/discount-rule.schema.ts:65](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/discount-rule.schema.ts#L65) |
| <a id="name"></a> `name?` | `string` | [src/core/business-mgt/discount-rule.schema.ts:66](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/discount-rule.schema.ts#L66) |
| <a id="code"></a> `code?` | `string` | [src/core/business-mgt/discount-rule.schema.ts:67](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/discount-rule.schema.ts#L67) |
| <a id="scope"></a> `scope?` | \| [`ORDER`](../../type-definitions/enumerations/DiscountScope.md#order) \| [`ITEM`](../../type-definitions/enumerations/DiscountScope.md#item) \| [`SHIPPING`](../../type-definitions/enumerations/DiscountScope.md#shipping) \| [`SET`](../../type-definitions/enumerations/DiscountScope.md#set) | [src/core/business-mgt/discount-rule.schema.ts:68](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/discount-rule.schema.ts#L68) |
| <a id="type"></a> `type?` | \| [`PERCENTAGE`](../../type-definitions/enumerations/DiscountType.md#percentage) \| [`FIXED`](../../type-definitions/enumerations/DiscountType.md#fixed) | [src/core/business-mgt/discount-rule.schema.ts:69](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/discount-rule.schema.ts#L69) |
| <a id="value"></a> `value?` | `number` | [src/core/business-mgt/discount-rule.schema.ts:70](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/discount-rule.schema.ts#L70) |
| <a id="currency"></a> `currency?` | `string` | [src/core/business-mgt/discount-rule.schema.ts:71](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/discount-rule.schema.ts#L71) |
| <a id="catalogscope"></a> `catalogScope?` | \| [`ROOM`](../../type-definitions/enumerations/DiscountCatalogScope.md#room) \| [`RENTAL`](../../type-definitions/enumerations/DiscountCatalogScope.md#rental) \| [`ALL`](../../type-definitions/enumerations/DiscountCatalogScope.md#all) \| [`MENU`](../../type-definitions/enumerations/DiscountCatalogScope.md#menu) \| [`PRODUCT`](../../type-definitions/enumerations/DiscountCatalogScope.md#product) \| [`SERVICE`](../../type-definitions/enumerations/DiscountCatalogScope.md#service) \| [`SET`](../../type-definitions/enumerations/DiscountCatalogScope.md#set) | [src/core/business-mgt/discount-rule.schema.ts:72](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/discount-rule.schema.ts#L72) |
| <a id="externaldiscountid"></a> `externalDiscountId?` | `string` \| `null` | [src/core/business-mgt/discount-rule.schema.ts:73](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/discount-rule.schema.ts#L73) |
| <a id="minsubtotal"></a> `minSubtotal?` | `number` \| `null` | [src/core/business-mgt/discount-rule.schema.ts:74](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/discount-rule.schema.ts#L74) |
| <a id="customersegment"></a> `customerSegment?` | `string` \| `null` | [src/core/business-mgt/discount-rule.schema.ts:75](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/discount-rule.schema.ts#L75) |
| <a id="firstorderonly"></a> `firstOrderOnly?` | `boolean` | [src/core/business-mgt/discount-rule.schema.ts:76](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/discount-rule.schema.ts#L76) |
| <a id="maxuses"></a> `maxUses?` | `number` \| `null` | [src/core/business-mgt/discount-rule.schema.ts:77](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/discount-rule.schema.ts#L77) |
| <a id="maxusespercustomer"></a> `maxUsesPerCustomer?` | `number` \| `null` | [src/core/business-mgt/discount-rule.schema.ts:78](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/discount-rule.schema.ts#L78) |
| <a id="isstackable"></a> `isStackable?` | `boolean` | [src/core/business-mgt/discount-rule.schema.ts:79](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/discount-rule.schema.ts#L79) |
| <a id="priority"></a> `priority?` | `number` | [src/core/business-mgt/discount-rule.schema.ts:80](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/discount-rule.schema.ts#L80) |
| <a id="effectivefrom"></a> `effectiveFrom?` | `number` \| `null` | [src/core/business-mgt/discount-rule.schema.ts:81](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/discount-rule.schema.ts#L81) |
| <a id="effectiveto"></a> `effectiveTo?` | `number` \| `null` | [src/core/business-mgt/discount-rule.schema.ts:82](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/discount-rule.schema.ts#L82) |
| <a id="isactive"></a> `isActive?` | `boolean` | [src/core/business-mgt/discount-rule.schema.ts:83](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/discount-rule.schema.ts#L83) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalDiscountId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | [src/core/business-mgt/discount-rule.schema.ts:84](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/discount-rule.schema.ts#L84) |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/discount-rule.schema.ts:127](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/discount-rule.schema.ts#L127) |
