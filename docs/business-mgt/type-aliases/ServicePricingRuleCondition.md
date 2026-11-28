[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServicePricingRuleCondition

# Type Alias: ServicePricingRuleCondition

```ts
type ServicePricingRuleCondition = {
  daysOfWeek: number[];
  startMinute?: number;
  endMinute?: number;
  customerSegmentIds?: string[];
  channel: PricingChannel;
  allServices: boolean;
  serviceIdsAny: string[];
  serviceIdsAll: string[];
};
```

Defined in: [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:139](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L139)

Service pricing rule condition schema.
Extends common pricing conditions with service-specific targeting.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="daysofweek"></a> `daysOfWeek` | `number`[] | [src/core/business-mgt/pricing-rule.shared.schema.ts:52](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/pricing-rule.shared.schema.ts#L52) |
| <a id="startminute"></a> `startMinute?` | `number` | [src/core/business-mgt/pricing-rule.shared.schema.ts:53](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/pricing-rule.shared.schema.ts#L53) |
| <a id="endminute"></a> `endMinute?` | `number` | [src/core/business-mgt/pricing-rule.shared.schema.ts:54](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/pricing-rule.shared.schema.ts#L54) |
| <a id="customersegmentids"></a> `customerSegmentIds?` | `string`[] | [src/core/business-mgt/pricing-rule.shared.schema.ts:55](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/pricing-rule.shared.schema.ts#L55) |
| <a id="channel"></a> `channel` | [`PricingChannel`](../../type-definitions/enumerations/PricingChannel.md) | [src/core/business-mgt/pricing-rule.shared.schema.ts:56](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/pricing-rule.shared.schema.ts#L56) |
| <a id="allservices"></a> `allServices` | `boolean` | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:37](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L37) |
| <a id="serviceidsany"></a> `serviceIdsAny` | `string`[] | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:38](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L38) |
| <a id="serviceidsall"></a> `serviceIdsAll` | `string`[] | [src/core/business-mgt/service-management/service-pricing-rule.schema.ts:39](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/service-management/service-pricing-rule.schema.ts#L39) |
