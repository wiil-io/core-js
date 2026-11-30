[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServicePricingRule

# Type Alias: ServicePricingRule

```ts
type ServicePricingRule = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  locationId?: string | null;
  name: string;
  applyLevel: PricingRuleApplyLevel;
  isStackable: boolean;
  priority: number;
  channelMappings?:   | {
     externalPricingRuleId: string;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
   }[]
     | null;
  condition: {
     daysOfWeek: number[];
     startMinute?: number;
     endMinute?: number;
     customerSegmentIds?: string[];
     channel: PricingChannel;
     allServices: boolean;
     serviceIdsAny: string[];
     serviceIdsAll: string[];
  };
  action: {
     adjustmentType: PricingRuleAdjustmentType;
     adjustmentValue: number;
     currency: string;
     maxAdjustmentAmount?: number;
  };
  effectiveFrom?: number | null;
  effectiveTo?: number | null;
  isActive: boolean;
  draft?:   | {
     state: CatalogItemDraftState;
   }
     | null;
};
```

Defined in: [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:140](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L140)

Service Pricing Rule schema.
Defines a pricing rule for service-based pricing adjustments.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L10) |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:74](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L74) |
| <a id="name"></a> `name` | `string` | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:75](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L75) |
| <a id="applylevel"></a> `applyLevel` | [`PricingRuleApplyLevel`](../../type-definitions/enumerations/PricingRuleApplyLevel.md) | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:76](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L76) |
| <a id="isstackable"></a> `isStackable` | `boolean` | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:77](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L77) |
| <a id="priority"></a> `priority` | `number` | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:78](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L78) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalPricingRuleId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:79](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L79) |
| <a id="condition"></a> `condition` | \{ `daysOfWeek`: `number`[]; `startMinute?`: `number`; `endMinute?`: `number`; `customerSegmentIds?`: `string`[]; `channel`: [`PricingChannel`](../../type-definitions/enumerations/PricingChannel.md); `allServices`: `boolean`; `serviceIdsAny`: `string`[]; `serviceIdsAll`: `string`[]; \} | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:80](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L80) |
| `condition.daysOfWeek` | `number`[] | [src/core/business-mgt/pricing-rule.shared.schema.ts:52](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/pricing-rule.shared.schema.ts#L52) |
| `condition.startMinute?` | `number` | [src/core/business-mgt/pricing-rule.shared.schema.ts:53](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/pricing-rule.shared.schema.ts#L53) |
| `condition.endMinute?` | `number` | [src/core/business-mgt/pricing-rule.shared.schema.ts:54](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/pricing-rule.shared.schema.ts#L54) |
| `condition.customerSegmentIds?` | `string`[] | [src/core/business-mgt/pricing-rule.shared.schema.ts:55](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/pricing-rule.shared.schema.ts#L55) |
| `condition.channel` | [`PricingChannel`](../../type-definitions/enumerations/PricingChannel.md) | [src/core/business-mgt/pricing-rule.shared.schema.ts:56](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/pricing-rule.shared.schema.ts#L56) |
| `condition.allServices` | `boolean` | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:37](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L37) |
| `condition.serviceIdsAny` | `string`[] | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:38](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L38) |
| `condition.serviceIdsAll` | `string`[] | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:39](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L39) |
| <a id="action"></a> `action` | \{ `adjustmentType`: [`PricingRuleAdjustmentType`](../../type-definitions/enumerations/PricingRuleAdjustmentType.md); `adjustmentValue`: `number`; `currency`: `string`; `maxAdjustmentAmount?`: `number`; \} | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:87](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L87) |
| `action.adjustmentType` | [`PricingRuleAdjustmentType`](../../type-definitions/enumerations/PricingRuleAdjustmentType.md) | [src/core/business-mgt/pricing-rule.shared.schema.ts:78](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/pricing-rule.shared.schema.ts#L78) |
| `action.adjustmentValue` | `number` | [src/core/business-mgt/pricing-rule.shared.schema.ts:79](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/pricing-rule.shared.schema.ts#L79) |
| `action.currency` | `string` | [src/core/business-mgt/pricing-rule.shared.schema.ts:80](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/pricing-rule.shared.schema.ts#L80) |
| `action.maxAdjustmentAmount?` | `number` | [src/core/business-mgt/pricing-rule.shared.schema.ts:81](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/pricing-rule.shared.schema.ts#L81) |
| <a id="effectivefrom"></a> `effectiveFrom?` | `number` \| `null` | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:88](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L88) |
| <a id="effectiveto"></a> `effectiveTo?` | `number` \| `null` | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:89](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L89) |
| <a id="isactive"></a> `isActive` | `boolean` | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:90](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L90) |
| <a id="draft"></a> `draft?` | \| \{ `state`: [`CatalogItemDraftState`](../../type-definitions/enumerations/CatalogItemDraftState.md); \} \| `null` | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:91](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L91) |
