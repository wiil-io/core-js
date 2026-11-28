[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ProductPricingRule

# Type Alias: ProductPricingRule

```ts
type ProductPricingRule = {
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
     daysOfWeek: number[];
     startMinute?: number;
     endMinute?: number;
     customerSegmentIds?: string[];
     channel: PricingChannel;
     productSetId: string;
  };
  effectiveFrom?: number;
  effectiveTo?: number;
  isActive: boolean;
  metadata?: Record<string, any> | null;
  draft?:   | {
     state: CatalogItemDraftState;
   }
     | null;
};
```

Defined in: [src/core/business-mgt/product-management/product-pricing-rule.schema.ts:96](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-pricing-rule.schema.ts#L96)

Product pricing rule schema.
Defines promotional pricing logic applied to product orders.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/base.schema.ts#L10) |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/business-mgt/product-management/product-pricing-rule.schema.ts:46](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-pricing-rule.schema.ts#L46) |
| <a id="name"></a> `name` | `string` | [src/core/business-mgt/product-management/product-pricing-rule.schema.ts:47](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-pricing-rule.schema.ts#L47) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalPricingRuleId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | [src/core/business-mgt/product-management/product-pricing-rule.schema.ts:48](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-pricing-rule.schema.ts#L48) |
| <a id="discountid"></a> `discountId` | `string` | [src/core/business-mgt/product-management/product-pricing-rule.schema.ts:49](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-pricing-rule.schema.ts#L49) |
| <a id="condition"></a> `condition` | \{ `daysOfWeek`: `number`[]; `startMinute?`: `number`; `endMinute?`: `number`; `customerSegmentIds?`: `string`[]; `channel`: [`PricingChannel`](../../type-definitions/enumerations/PricingChannel.md); `productSetId`: `string`; \} | [src/core/business-mgt/product-management/product-pricing-rule.schema.ts:50](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-pricing-rule.schema.ts#L50) |
| `condition.daysOfWeek` | `number`[] | [src/core/business-mgt/pricing-rule.shared.schema.ts:52](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/pricing-rule.shared.schema.ts#L52) |
| `condition.startMinute?` | `number` | [src/core/business-mgt/pricing-rule.shared.schema.ts:53](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/pricing-rule.shared.schema.ts#L53) |
| `condition.endMinute?` | `number` | [src/core/business-mgt/pricing-rule.shared.schema.ts:54](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/pricing-rule.shared.schema.ts#L54) |
| `condition.customerSegmentIds?` | `string`[] | [src/core/business-mgt/pricing-rule.shared.schema.ts:55](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/pricing-rule.shared.schema.ts#L55) |
| `condition.channel` | [`PricingChannel`](../../type-definitions/enumerations/PricingChannel.md) | [src/core/business-mgt/pricing-rule.shared.schema.ts:56](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/pricing-rule.shared.schema.ts#L56) |
| `condition.productSetId` | `string` | [src/core/business-mgt/product-management/product-pricing-rule.schema.ts:22](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-pricing-rule.schema.ts#L22) |
| <a id="effectivefrom"></a> `effectiveFrom?` | `number` | [src/core/business-mgt/product-management/product-pricing-rule.schema.ts:51](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-pricing-rule.schema.ts#L51) |
| <a id="effectiveto"></a> `effectiveTo?` | `number` | [src/core/business-mgt/product-management/product-pricing-rule.schema.ts:52](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-pricing-rule.schema.ts#L52) |
| <a id="isactive"></a> `isActive` | `boolean` | [src/core/business-mgt/product-management/product-pricing-rule.schema.ts:53](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-pricing-rule.schema.ts#L53) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | [src/core/business-mgt/product-management/product-pricing-rule.schema.ts:54](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-pricing-rule.schema.ts#L54) |
| <a id="draft"></a> `draft?` | \| \{ `state`: [`CatalogItemDraftState`](../../type-definitions/enumerations/CatalogItemDraftState.md); \} \| `null` | [src/core/business-mgt/product-management/product-pricing-rule.schema.ts:55](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-pricing-rule.schema.ts#L55) |
