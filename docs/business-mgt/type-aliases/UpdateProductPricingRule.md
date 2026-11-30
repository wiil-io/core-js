[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateProductPricingRule

# Type Alias: UpdateProductPricingRule

```ts
type UpdateProductPricingRule = {
  locationId?: string | null;
  name?: string;
  channelMappings?:   | {
     externalPricingRuleId: string;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
   }[]
     | null;
  discountId?: string;
  condition?: {
     daysOfWeek?: number[];
     startMinute?: number;
     endMinute?: number;
     customerSegmentIds?: string[];
     channel?:   | ALL
        | DIRECT
        | ONLINE
        | PHONE
        | WALK_IN;
     productSetId: string;
  };
  effectiveFrom?: number;
  effectiveTo?: number;
  isActive?: boolean;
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

Defined in: [src/core/business-mgt/product-management/product-pricing-rule.schema.ts:98](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-pricing-rule.schema.ts#L98)

Schema for updating an existing product pricing rule.
All fields optional except id (required).

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | - | [src/core/business-mgt/product-management/product-pricing-rule.schema.ts:46](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-pricing-rule.schema.ts#L46) |
| <a id="name"></a> `name?` | `string` | - | [src/core/business-mgt/product-management/product-pricing-rule.schema.ts:47](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-pricing-rule.schema.ts#L47) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalPricingRuleId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | - | [src/core/business-mgt/product-management/product-pricing-rule.schema.ts:48](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-pricing-rule.schema.ts#L48) |
| <a id="discountid"></a> `discountId?` | `string` | - | [src/core/business-mgt/product-management/product-pricing-rule.schema.ts:49](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-pricing-rule.schema.ts#L49) |
| <a id="condition"></a> `condition?` | \{ `daysOfWeek?`: `number`[]; `startMinute?`: `number`; `endMinute?`: `number`; `customerSegmentIds?`: `string`[]; `channel?`: \| [`ALL`](../../type-definitions/enumerations/PricingChannel.md#all) \| [`DIRECT`](../../type-definitions/enumerations/PricingChannel.md#direct) \| [`ONLINE`](../../type-definitions/enumerations/PricingChannel.md#online) \| [`PHONE`](../../type-definitions/enumerations/PricingChannel.md#phone) \| [`WALK_IN`](../../type-definitions/enumerations/PricingChannel.md#walk_in); `productSetId`: `string`; \} | - | [src/core/business-mgt/product-management/product-pricing-rule.schema.ts:50](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-pricing-rule.schema.ts#L50) |
| `condition.daysOfWeek?` | `number`[] | - | [src/core/business-mgt/pricing-rule.shared.schema.ts:52](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/pricing-rule.shared.schema.ts#L52) |
| `condition.startMinute?` | `number` | - | [src/core/business-mgt/pricing-rule.shared.schema.ts:53](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/pricing-rule.shared.schema.ts#L53) |
| `condition.endMinute?` | `number` | - | [src/core/business-mgt/pricing-rule.shared.schema.ts:54](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/pricing-rule.shared.schema.ts#L54) |
| `condition.customerSegmentIds?` | `string`[] | - | [src/core/business-mgt/pricing-rule.shared.schema.ts:55](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/pricing-rule.shared.schema.ts#L55) |
| `condition.channel?` | \| [`ALL`](../../type-definitions/enumerations/PricingChannel.md#all) \| [`DIRECT`](../../type-definitions/enumerations/PricingChannel.md#direct) \| [`ONLINE`](../../type-definitions/enumerations/PricingChannel.md#online) \| [`PHONE`](../../type-definitions/enumerations/PricingChannel.md#phone) \| [`WALK_IN`](../../type-definitions/enumerations/PricingChannel.md#walk_in) | - | [src/core/business-mgt/pricing-rule.shared.schema.ts:56](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/pricing-rule.shared.schema.ts#L56) |
| `condition.productSetId` | `string` | - | [src/core/business-mgt/product-management/product-pricing-rule.schema.ts:22](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-pricing-rule.schema.ts#L22) |
| <a id="effectivefrom"></a> `effectiveFrom?` | `number` | - | [src/core/business-mgt/product-management/product-pricing-rule.schema.ts:51](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-pricing-rule.schema.ts#L51) |
| <a id="effectiveto"></a> `effectiveTo?` | `number` | - | [src/core/business-mgt/product-management/product-pricing-rule.schema.ts:52](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-pricing-rule.schema.ts#L52) |
| <a id="isactive"></a> `isActive?` | `boolean` | - | [src/core/business-mgt/product-management/product-pricing-rule.schema.ts:53](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-pricing-rule.schema.ts#L53) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | - | [src/core/business-mgt/product-management/product-pricing-rule.schema.ts:54](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-pricing-rule.schema.ts#L54) |
| <a id="placement"></a> `placement?` | \{ `placementIntent`: \{ `mode`: \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"`; \}; `anchorItemId?`: `string` \| `null`; `absoluteIndex?`: `number` \| `null`; \} | - | [src/core/business-mgt/product-management/product-pricing-rule.schema.ts:80](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-pricing-rule.schema.ts#L80) |
| `placement.placementIntent` | \{ `mode`: \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"`; \} | `DisplayOrderPositionIntentSchema` | [src/core/type-definitions/display-order.ts:77](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/type-definitions/display-order.ts#L77) |
| `placement.placementIntent.mode` | \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"` | - | [src/core/type-definitions/display-order.ts:24](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/type-definitions/display-order.ts#L24) |
| `placement.anchorItemId?` | `string` \| `null` | - | [src/core/type-definitions/display-order.ts:78](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/type-definitions/display-order.ts#L78) |
| `placement.absoluteIndex?` | `number` \| `null` | - | [src/core/type-definitions/display-order.ts:79](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/type-definitions/display-order.ts#L79) |
| <a id="id"></a> `id` | `string` | - | [src/core/business-mgt/product-management/product-pricing-rule.schema.ts:88](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-pricing-rule.schema.ts#L88) |
