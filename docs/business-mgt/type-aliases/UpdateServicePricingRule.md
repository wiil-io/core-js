[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateServicePricingRule

# Type Alias: UpdateServicePricingRule

```ts
type UpdateServicePricingRule = {
  locationId?: string | null;
  name?: string;
  applyLevel?:   | ITEM
     | ORDER;
  isStackable?: boolean;
  priority?: number;
  channelMappings?:   | {
     externalPricingRuleId: string;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
   }[]
     | null;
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
     allServices?: boolean;
     serviceIdsAny?: string[];
     serviceIdsAll?: string[];
  };
  action?: {
     adjustmentType: PricingRuleAdjustmentType;
     adjustmentValue: number;
     currency?: string;
     maxAdjustmentAmount?: number;
  };
  effectiveFrom?: number | null;
  effectiveTo?: number | null;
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
  id: string;
};
```

Defined in: [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:142](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L142)

Schema for updating an existing service pricing rule.
All fields optional except id (required).

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | - | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:74](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L74) |
| <a id="name"></a> `name?` | `string` | - | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:75](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L75) |
| <a id="applylevel"></a> `applyLevel?` | \| [`ITEM`](../../type-definitions/enumerations/PricingRuleApplyLevel.md#item) \| [`ORDER`](../../type-definitions/enumerations/PricingRuleApplyLevel.md#order) | - | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:76](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L76) |
| <a id="isstackable"></a> `isStackable?` | `boolean` | - | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:77](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L77) |
| <a id="priority"></a> `priority?` | `number` | - | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:78](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L78) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalPricingRuleId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | - | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:79](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L79) |
| <a id="condition"></a> `condition?` | \{ `daysOfWeek?`: `number`[]; `startMinute?`: `number`; `endMinute?`: `number`; `customerSegmentIds?`: `string`[]; `channel?`: \| [`ALL`](../../type-definitions/enumerations/PricingChannel.md#all) \| [`DIRECT`](../../type-definitions/enumerations/PricingChannel.md#direct) \| [`ONLINE`](../../type-definitions/enumerations/PricingChannel.md#online) \| [`PHONE`](../../type-definitions/enumerations/PricingChannel.md#phone) \| [`WALK_IN`](../../type-definitions/enumerations/PricingChannel.md#walk_in); `allServices?`: `boolean`; `serviceIdsAny?`: `string`[]; `serviceIdsAll?`: `string`[]; \} | - | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:80](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L80) |
| `condition.daysOfWeek?` | `number`[] | - | [src/core/business-mgt/pricing-rule.shared.schema.ts:52](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/pricing-rule.shared.schema.ts#L52) |
| `condition.startMinute?` | `number` | - | [src/core/business-mgt/pricing-rule.shared.schema.ts:53](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/pricing-rule.shared.schema.ts#L53) |
| `condition.endMinute?` | `number` | - | [src/core/business-mgt/pricing-rule.shared.schema.ts:54](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/pricing-rule.shared.schema.ts#L54) |
| `condition.customerSegmentIds?` | `string`[] | - | [src/core/business-mgt/pricing-rule.shared.schema.ts:55](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/pricing-rule.shared.schema.ts#L55) |
| `condition.channel?` | \| [`ALL`](../../type-definitions/enumerations/PricingChannel.md#all) \| [`DIRECT`](../../type-definitions/enumerations/PricingChannel.md#direct) \| [`ONLINE`](../../type-definitions/enumerations/PricingChannel.md#online) \| [`PHONE`](../../type-definitions/enumerations/PricingChannel.md#phone) \| [`WALK_IN`](../../type-definitions/enumerations/PricingChannel.md#walk_in) | - | [src/core/business-mgt/pricing-rule.shared.schema.ts:56](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/pricing-rule.shared.schema.ts#L56) |
| `condition.allServices?` | `boolean` | - | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:37](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L37) |
| `condition.serviceIdsAny?` | `string`[] | - | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:38](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L38) |
| `condition.serviceIdsAll?` | `string`[] | - | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:39](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L39) |
| <a id="action"></a> `action?` | \{ `adjustmentType`: [`PricingRuleAdjustmentType`](../../type-definitions/enumerations/PricingRuleAdjustmentType.md); `adjustmentValue`: `number`; `currency?`: `string`; `maxAdjustmentAmount?`: `number`; \} | - | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:87](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L87) |
| `action.adjustmentType` | [`PricingRuleAdjustmentType`](../../type-definitions/enumerations/PricingRuleAdjustmentType.md) | - | [src/core/business-mgt/pricing-rule.shared.schema.ts:78](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/pricing-rule.shared.schema.ts#L78) |
| `action.adjustmentValue` | `number` | - | [src/core/business-mgt/pricing-rule.shared.schema.ts:79](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/pricing-rule.shared.schema.ts#L79) |
| `action.currency?` | `string` | - | [src/core/business-mgt/pricing-rule.shared.schema.ts:80](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/pricing-rule.shared.schema.ts#L80) |
| `action.maxAdjustmentAmount?` | `number` | - | [src/core/business-mgt/pricing-rule.shared.schema.ts:81](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/pricing-rule.shared.schema.ts#L81) |
| <a id="effectivefrom"></a> `effectiveFrom?` | `number` \| `null` | - | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:88](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L88) |
| <a id="effectiveto"></a> `effectiveTo?` | `number` \| `null` | - | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:89](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L89) |
| <a id="isactive"></a> `isActive?` | `boolean` | - | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:90](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L90) |
| <a id="placement"></a> `placement?` | \{ `placementIntent`: \{ `mode`: \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"`; \}; `anchorItemId?`: `string` \| `null`; `absoluteIndex?`: `number` \| `null`; \} | - | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:124](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L124) |
| `placement.placementIntent` | \{ `mode`: \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"`; \} | `DisplayOrderPositionIntentSchema` | [src/core/type-definitions/display-order.ts:77](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/type-definitions/display-order.ts#L77) |
| `placement.placementIntent.mode` | \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"` | - | [src/core/type-definitions/display-order.ts:24](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/type-definitions/display-order.ts#L24) |
| `placement.anchorItemId?` | `string` \| `null` | - | [src/core/type-definitions/display-order.ts:78](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/type-definitions/display-order.ts#L78) |
| `placement.absoluteIndex?` | `number` \| `null` | - | [src/core/type-definitions/display-order.ts:79](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/type-definitions/display-order.ts#L79) |
| <a id="id"></a> `id` | `string` | - | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:132](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L132) |
