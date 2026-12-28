[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / AppointmentPricing

# Type Alias: AppointmentPricing

```ts
type AppointmentPricing = {
  subtotalBeforeTax?: number;
  subtotal: number;
  appliedPricingRules: {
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
  }[];
  totalPricingAdjustmentAmount: number;
  subtotalAfterPricingRules?: number;
  appliedDiscounts: {
     discountRuleId?: string;
     customerGroupId?: string;
     externalDiscountId?: string;
     name: string;
     code?: string;
     scope: DiscountScope;
     type: DiscountType;
     value: number;
     discountableAmount: number;
     discountAmount: number;
     lineIndex?: number;
     quantity?: number;
     productId?: string;
     menuItemId?: string;
     variantId?: string;
     isStacked: boolean;
  }[];
  totalDiscountAmount: number;
  subtotalAfterDiscount?: number;
  appliedTaxes: {
     taxRuleId?: string;
     externalTaxId?: string;
     productId?: string;
     menuItemId?: string;
     businessServiceId?: string;
     resourceId?: string;
     membershipPlanId?: string;
     variantId?: string;
     name: string;
     scope: TaxScope;
     rateType: TaxRateType;
     rateValue: number;
     taxableAmount: number;
     taxAmount: number;
     isInclusive: boolean;
  }[];
  totalTaxAmount: number;
  tax: number;
  tip: number;
  shippingAmount: number;
  discount: number;
  subtotalAfterTax?: number;
  total: number;
  currency: string;
  isEstimate?: boolean;
};
```

Defined in: [src/core/business-mgt/service-management/service-appointment.schema.ts:147](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/service-appointment.schema.ts#L147)

Appointment pricing schema.
The order pricing breakdown plus whether the amount is still an estimate.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="subtotalbeforetax"></a> `subtotalBeforeTax?` | `number` | [src/core/business-mgt/order.schema.ts:207](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L207) |
| <a id="subtotal"></a> `subtotal` | `number` | [src/core/business-mgt/order.schema.ts:208](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L208) |
| <a id="appliedpricingrules"></a> `appliedPricingRules` | \{ `pricingRuleId?`: `string`; `discountRuleId?`: `string`; `code?`: `string`; `externalPricingRuleId?`: `string`; `name`: `string`; `applyLevel`: [`PricingRuleApplyLevel`](../../type-definitions/enumerations/PricingRuleApplyLevel.md); `adjustmentType`: [`PricingRuleAdjustmentType`](../../type-definitions/enumerations/PricingRuleAdjustmentType.md); `adjustmentValue`: `number`; `baseAmount`: `number`; `adjustedAmount`: `number`; `deltaAmount`: `number`; `appliedAt?`: `number`; \}[] | [src/core/business-mgt/order.schema.ts:209](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L209) |
| <a id="totalpricingadjustmentamount"></a> `totalPricingAdjustmentAmount` | `number` | [src/core/business-mgt/order.schema.ts:210](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L210) |
| <a id="subtotalafterpricingrules"></a> `subtotalAfterPricingRules?` | `number` | [src/core/business-mgt/order.schema.ts:211](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L211) |
| <a id="applieddiscounts"></a> `appliedDiscounts` | \{ `discountRuleId?`: `string`; `customerGroupId?`: `string`; `externalDiscountId?`: `string`; `name`: `string`; `code?`: `string`; `scope`: [`DiscountScope`](../../type-definitions/enumerations/DiscountScope.md); `type`: [`DiscountType`](../../type-definitions/enumerations/DiscountType.md); `value`: `number`; `discountableAmount`: `number`; `discountAmount`: `number`; `lineIndex?`: `number`; `quantity?`: `number`; `productId?`: `string`; `menuItemId?`: `string`; `variantId?`: `string`; `isStacked`: `boolean`; \}[] | [src/core/business-mgt/order.schema.ts:212](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L212) |
| <a id="totaldiscountamount"></a> `totalDiscountAmount` | `number` | [src/core/business-mgt/order.schema.ts:213](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L213) |
| <a id="subtotalafterdiscount"></a> `subtotalAfterDiscount?` | `number` | [src/core/business-mgt/order.schema.ts:214](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L214) |
| <a id="appliedtaxes"></a> `appliedTaxes` | \{ `taxRuleId?`: `string`; `externalTaxId?`: `string`; `productId?`: `string`; `menuItemId?`: `string`; `businessServiceId?`: `string`; `resourceId?`: `string`; `membershipPlanId?`: `string`; `variantId?`: `string`; `name`: `string`; `scope`: [`TaxScope`](../../type-definitions/enumerations/TaxScope.md); `rateType`: [`TaxRateType`](../../type-definitions/enumerations/TaxRateType.md); `rateValue`: `number`; `taxableAmount`: `number`; `taxAmount`: `number`; `isInclusive`: `boolean`; \}[] | [src/core/business-mgt/order.schema.ts:215](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L215) |
| <a id="totaltaxamount"></a> `totalTaxAmount` | `number` | [src/core/business-mgt/order.schema.ts:216](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L216) |
| <a id="tax"></a> `tax` | `number` | [src/core/business-mgt/order.schema.ts:217](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L217) |
| <a id="tip"></a> `tip` | `number` | [src/core/business-mgt/order.schema.ts:218](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L218) |
| <a id="shippingamount"></a> `shippingAmount` | `number` | [src/core/business-mgt/order.schema.ts:219](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L219) |
| <a id="discount"></a> `discount` | `number` | [src/core/business-mgt/order.schema.ts:220](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L220) |
| <a id="subtotalaftertax"></a> `subtotalAfterTax?` | `number` | [src/core/business-mgt/order.schema.ts:221](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L221) |
| <a id="total"></a> `total` | `number` | [src/core/business-mgt/order.schema.ts:222](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L222) |
| <a id="currency"></a> `currency` | `string` | [src/core/business-mgt/order.schema.ts:223](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L223) |
| <a id="isestimate"></a> `isEstimate?` | `boolean` | [src/core/business-mgt/service-management/service-appointment.schema.ts:31](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/service-appointment.schema.ts#L31) |

## See

OrderPricing for the remaining breakdown fields
