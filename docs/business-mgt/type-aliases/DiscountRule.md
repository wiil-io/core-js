[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / DiscountRule

# Type Alias: DiscountRule

```ts
type DiscountRule = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  locationId?: string | null;
  name: string;
  code?: string;
  scope: DiscountScope;
  type: DiscountType;
  value: number;
  currency: string;
  catalogScope: DiscountCatalogScope;
  externalDiscountId?: string | null;
  minSubtotal?: number | null;
  customerSegment?: string | null;
  firstOrderOnly: boolean;
  maxUses?: number | null;
  maxUsesPerCustomer?: number | null;
  isStackable: boolean;
  priority: number;
  effectiveFrom?: number | null;
  effectiveTo?: number | null;
  isActive: boolean;
  channelMappings?:   | {
     externalDiscountId: string;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
   }[]
     | null;
};
```

Defined in: [src/core/business-mgt/discount-rule.schema.ts:135](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/discount-rule.schema.ts#L135)

Discount rule schema.
Defines discount configurations for orders including percentage and fixed amount discounts.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L10) |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/business-mgt/discount-rule.schema.ts:65](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/discount-rule.schema.ts#L65) |
| <a id="name"></a> `name` | `string` | [src/core/business-mgt/discount-rule.schema.ts:66](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/discount-rule.schema.ts#L66) |
| <a id="code"></a> `code?` | `string` | [src/core/business-mgt/discount-rule.schema.ts:67](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/discount-rule.schema.ts#L67) |
| <a id="scope"></a> `scope` | [`DiscountScope`](../../type-definitions/enumerations/DiscountScope.md) | [src/core/business-mgt/discount-rule.schema.ts:68](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/discount-rule.schema.ts#L68) |
| <a id="type"></a> `type` | [`DiscountType`](../../type-definitions/enumerations/DiscountType.md) | [src/core/business-mgt/discount-rule.schema.ts:69](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/discount-rule.schema.ts#L69) |
| <a id="value"></a> `value` | `number` | [src/core/business-mgt/discount-rule.schema.ts:70](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/discount-rule.schema.ts#L70) |
| <a id="currency"></a> `currency` | `string` | [src/core/business-mgt/discount-rule.schema.ts:71](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/discount-rule.schema.ts#L71) |
| <a id="catalogscope"></a> `catalogScope` | [`DiscountCatalogScope`](../../type-definitions/enumerations/DiscountCatalogScope.md) | [src/core/business-mgt/discount-rule.schema.ts:72](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/discount-rule.schema.ts#L72) |
| <a id="externaldiscountid"></a> `externalDiscountId?` | `string` \| `null` | [src/core/business-mgt/discount-rule.schema.ts:73](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/discount-rule.schema.ts#L73) |
| <a id="minsubtotal"></a> `minSubtotal?` | `number` \| `null` | [src/core/business-mgt/discount-rule.schema.ts:74](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/discount-rule.schema.ts#L74) |
| <a id="customersegment"></a> `customerSegment?` | `string` \| `null` | [src/core/business-mgt/discount-rule.schema.ts:75](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/discount-rule.schema.ts#L75) |
| <a id="firstorderonly"></a> `firstOrderOnly` | `boolean` | [src/core/business-mgt/discount-rule.schema.ts:76](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/discount-rule.schema.ts#L76) |
| <a id="maxuses"></a> `maxUses?` | `number` \| `null` | [src/core/business-mgt/discount-rule.schema.ts:77](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/discount-rule.schema.ts#L77) |
| <a id="maxusespercustomer"></a> `maxUsesPerCustomer?` | `number` \| `null` | [src/core/business-mgt/discount-rule.schema.ts:78](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/discount-rule.schema.ts#L78) |
| <a id="isstackable"></a> `isStackable` | `boolean` | [src/core/business-mgt/discount-rule.schema.ts:79](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/discount-rule.schema.ts#L79) |
| <a id="priority"></a> `priority` | `number` | [src/core/business-mgt/discount-rule.schema.ts:80](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/discount-rule.schema.ts#L80) |
| <a id="effectivefrom"></a> `effectiveFrom?` | `number` \| `null` | [src/core/business-mgt/discount-rule.schema.ts:81](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/discount-rule.schema.ts#L81) |
| <a id="effectiveto"></a> `effectiveTo?` | `number` \| `null` | [src/core/business-mgt/discount-rule.schema.ts:82](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/discount-rule.schema.ts#L82) |
| <a id="isactive"></a> `isActive` | `boolean` | [src/core/business-mgt/discount-rule.schema.ts:83](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/discount-rule.schema.ts#L83) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalDiscountId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | [src/core/business-mgt/discount-rule.schema.ts:84](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/discount-rule.schema.ts#L84) |
