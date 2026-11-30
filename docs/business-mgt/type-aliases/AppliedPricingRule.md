[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / AppliedPricingRule

# Type Alias: AppliedPricingRule

```ts
type AppliedPricingRule = {
  pricingRuleId?: string;
  discountRuleId?: string;
  code?: string;
  externalPricingRuleId?: string;
  name: string;
  applyLevel: PricingRuleApplyLevel;
  adjustmentType: PricingRuleAdjustmentType;
  adjustmentValue: number;
  baseAmount: number;
  adjustedAmount: number;
  deltaAmount: number;
  appliedAt?: number;
};
```

Defined in: [src/core/business-mgt/order.schema.ts:142](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/order.schema.ts#L142)

Applied pricing rule schema.
Captures a pricing rule applied to an order with calculated adjustments.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="pricingruleid"></a> `pricingRuleId?` | `string` | [src/core/business-mgt/order.schema.ts:128](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/order.schema.ts#L128) |
| <a id="discountruleid"></a> `discountRuleId?` | `string` | [src/core/business-mgt/order.schema.ts:129](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/order.schema.ts#L129) |
| <a id="code"></a> `code?` | `string` | [src/core/business-mgt/order.schema.ts:130](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/order.schema.ts#L130) |
| <a id="externalpricingruleid"></a> `externalPricingRuleId?` | `string` | [src/core/business-mgt/order.schema.ts:131](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/order.schema.ts#L131) |
| <a id="name"></a> `name` | `string` | [src/core/business-mgt/order.schema.ts:132](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/order.schema.ts#L132) |
| <a id="applylevel"></a> `applyLevel` | [`PricingRuleApplyLevel`](../../type-definitions/enumerations/PricingRuleApplyLevel.md) | [src/core/business-mgt/order.schema.ts:133](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/order.schema.ts#L133) |
| <a id="adjustmenttype"></a> `adjustmentType` | [`PricingRuleAdjustmentType`](../../type-definitions/enumerations/PricingRuleAdjustmentType.md) | [src/core/business-mgt/order.schema.ts:134](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/order.schema.ts#L134) |
| <a id="adjustmentvalue"></a> `adjustmentValue` | `number` | [src/core/business-mgt/order.schema.ts:135](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/order.schema.ts#L135) |
| <a id="baseamount"></a> `baseAmount` | `number` | [src/core/business-mgt/order.schema.ts:136](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/order.schema.ts#L136) |
| <a id="adjustedamount"></a> `adjustedAmount` | `number` | [src/core/business-mgt/order.schema.ts:137](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/order.schema.ts#L137) |
| <a id="deltaamount"></a> `deltaAmount` | `number` | [src/core/business-mgt/order.schema.ts:138](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/order.schema.ts#L138) |
| <a id="appliedat"></a> `appliedAt?` | `number` | [src/core/business-mgt/order.schema.ts:139](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/order.schema.ts#L139) |
