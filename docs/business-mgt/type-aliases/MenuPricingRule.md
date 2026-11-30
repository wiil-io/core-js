[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / MenuPricingRule

# Type Alias: MenuPricingRule

```ts
type MenuPricingRule = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  locationId?: string | null;
  name: string;
  channelMappings?:   | {
     externalPricingRuleId: string;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
   }[]
     | null;
  discountId: string;
  condition: {
     menuSetId: string;
     daysOfWeek: number[];
     startMinute?: number;
     endMinute?: number;
     customerSegmentIds?: string[];
     channel: PricingChannel;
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

Defined in: [src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts:106](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts#L106)

Menu pricing rule schema.
Applies a discount rule to a menu set's members when its conditions match.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L10) |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts:55](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts#L55) |
| <a id="name"></a> `name` | `string` | [src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts:56](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts#L56) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalPricingRuleId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | [src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts:57](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts#L57) |
| <a id="discountid"></a> `discountId` | `string` | [src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts:58](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts#L58) |
| <a id="condition"></a> `condition` | \{ `menuSetId`: `string`; `daysOfWeek`: `number`[]; `startMinute?`: `number`; `endMinute?`: `number`; `customerSegmentIds?`: `string`[]; `channel`: [`PricingChannel`](../../type-definitions/enumerations/PricingChannel.md); \} | [src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts:59](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts#L59) |
| `condition.menuSetId` | `string` | [src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts:32](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts#L32) |
| `condition.daysOfWeek` | `number`[] | [src/core/business-mgt/pricing-rule.shared.schema.ts:52](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/pricing-rule.shared.schema.ts#L52) |
| `condition.startMinute?` | `number` | [src/core/business-mgt/pricing-rule.shared.schema.ts:53](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/pricing-rule.shared.schema.ts#L53) |
| `condition.endMinute?` | `number` | [src/core/business-mgt/pricing-rule.shared.schema.ts:54](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/pricing-rule.shared.schema.ts#L54) |
| `condition.customerSegmentIds?` | `string`[] | [src/core/business-mgt/pricing-rule.shared.schema.ts:55](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/pricing-rule.shared.schema.ts#L55) |
| `condition.channel` | [`PricingChannel`](../../type-definitions/enumerations/PricingChannel.md) | [src/core/business-mgt/pricing-rule.shared.schema.ts:56](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/pricing-rule.shared.schema.ts#L56) |
| <a id="effectivefrom"></a> `effectiveFrom?` | `number` \| `null` | [src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts:60](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts#L60) |
| <a id="effectiveto"></a> `effectiveTo?` | `number` \| `null` | [src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts:61](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts#L61) |
| <a id="isactive"></a> `isActive` | `boolean` | [src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts:62](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts#L62) |
| <a id="draft"></a> `draft?` | \| \{ `state`: [`CatalogItemDraftState`](../../type-definitions/enumerations/CatalogItemDraftState.md); \} \| `null` | [src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts:63](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts#L63) |
