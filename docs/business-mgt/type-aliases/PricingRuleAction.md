[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / PricingRuleAction

# Type Alias: PricingRuleAction

```ts
type PricingRuleAction = {
  adjustmentType: PricingRuleAdjustmentType;
  adjustmentValue: number;
  currency: string;
  maxAdjustmentAmount?: number;
};
```

Defined in: [src/core/business-mgt/pricing-rule.shared.schema.ts:89](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/pricing-rule.shared.schema.ts#L89)

Pricing rule action schema.
Defines the price adjustment to apply when rule conditions are met.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="adjustmenttype"></a> `adjustmentType` | [`PricingRuleAdjustmentType`](../../type-definitions/enumerations/PricingRuleAdjustmentType.md) | [src/core/business-mgt/pricing-rule.shared.schema.ts:78](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/pricing-rule.shared.schema.ts#L78) |
| <a id="adjustmentvalue"></a> `adjustmentValue` | `number` | [src/core/business-mgt/pricing-rule.shared.schema.ts:79](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/pricing-rule.shared.schema.ts#L79) |
| <a id="currency"></a> `currency` | `string` | [src/core/business-mgt/pricing-rule.shared.schema.ts:80](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/pricing-rule.shared.schema.ts#L80) |
| <a id="maxadjustmentamount"></a> `maxAdjustmentAmount?` | `number` | [src/core/business-mgt/pricing-rule.shared.schema.ts:81](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/pricing-rule.shared.schema.ts#L81) |
