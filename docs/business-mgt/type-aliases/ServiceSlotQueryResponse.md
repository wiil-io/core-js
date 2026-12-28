[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServiceSlotQueryResponse

# Type Alias: ServiceSlotQueryResponse

```ts
type ServiceSlotQueryResponse = {
  localDate: string;
  timezone: string;
  generatedAt: number;
  availabilityId: string;
  slots: {
     scheduleEntryId?: string | null;
     occurrenceKey?: string | null;
     capacity?: number | null;
     providerId?: string | null;
     serviceProviderId?: string | null;
     assignedUserAccountId?: string | null;
     locationId?: string | null;
     startTimeOfDay: string;
     startMinuteOfDay: number;
     endMinuteOfDay: number;
     startTimeUtcSec: number;
     endTimeUtcSec: number;
     durationMinutes: number;
     priceQuote?: number | null;
     pricing?: {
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
  }[];
};
```

Defined in: [src/core/business-mgt/service-management/service-slot-query.schema.ts:159](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/service-slot-query.schema.ts#L159)

Service slot query response schema.
Contains available slots for the requested date.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="localdate"></a> `localDate` | `string` | [src/core/business-mgt/service-management/service-slot-query.schema.ts:143](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/service-slot-query.schema.ts#L143) |
| <a id="timezone"></a> `timezone` | `string` | [src/core/business-mgt/service-management/service-slot-query.schema.ts:144](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/service-slot-query.schema.ts#L144) |
| <a id="generatedat"></a> `generatedAt` | `number` | [src/core/business-mgt/service-management/service-slot-query.schema.ts:145](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/service-slot-query.schema.ts#L145) |
| <a id="availabilityid"></a> `availabilityId` | `string` | [src/core/business-mgt/service-management/service-slot-query.schema.ts:146](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/service-slot-query.schema.ts#L146) |
| <a id="slots"></a> `slots` | \{ `scheduleEntryId?`: `string` \| `null`; `occurrenceKey?`: `string` \| `null`; `capacity?`: `number` \| `null`; `providerId?`: `string` \| `null`; `serviceProviderId?`: `string` \| `null`; `assignedUserAccountId?`: `string` \| `null`; `locationId?`: `string` \| `null`; `startTimeOfDay`: `string`; `startMinuteOfDay`: `number`; `endMinuteOfDay`: `number`; `startTimeUtcSec`: `number`; `endTimeUtcSec`: `number`; `durationMinutes`: `number`; `priceQuote?`: `number` \| `null`; `pricing?`: \{ `subtotalBeforeTax?`: `number`; `subtotal`: `number`; `appliedPricingRules`: \{ `pricingRuleId?`: `string`; `discountRuleId?`: `string`; `code?`: `string`; `externalPricingRuleId?`: `string`; `name`: `string`; `applyLevel`: [`PricingRuleApplyLevel`](../../type-definitions/enumerations/PricingRuleApplyLevel.md); `adjustmentType`: [`PricingRuleAdjustmentType`](../../type-definitions/enumerations/PricingRuleAdjustmentType.md); `adjustmentValue`: `number`; `baseAmount`: `number`; `adjustedAmount`: `number`; `deltaAmount`: `number`; `appliedAt?`: `number`; \}[]; `totalPricingAdjustmentAmount`: `number`; `subtotalAfterPricingRules?`: `number`; `appliedDiscounts`: \{ `discountRuleId?`: `string`; `customerGroupId?`: `string`; `externalDiscountId?`: `string`; `name`: `string`; `code?`: `string`; `scope`: [`DiscountScope`](../../type-definitions/enumerations/DiscountScope.md); `type`: [`DiscountType`](../../type-definitions/enumerations/DiscountType.md); `value`: `number`; `discountableAmount`: `number`; `discountAmount`: `number`; `lineIndex?`: `number`; `quantity?`: `number`; `productId?`: `string`; `menuItemId?`: `string`; `variantId?`: `string`; `isStacked`: `boolean`; \}[]; `totalDiscountAmount`: `number`; `subtotalAfterDiscount?`: `number`; `appliedTaxes`: \{ `taxRuleId?`: `string`; `externalTaxId?`: `string`; `productId?`: `string`; `menuItemId?`: `string`; `businessServiceId?`: `string`; `resourceId?`: `string`; `membershipPlanId?`: `string`; `variantId?`: `string`; `name`: `string`; `scope`: [`TaxScope`](../../type-definitions/enumerations/TaxScope.md); `rateType`: [`TaxRateType`](../../type-definitions/enumerations/TaxRateType.md); `rateValue`: `number`; `taxableAmount`: `number`; `taxAmount`: `number`; `isInclusive`: `boolean`; \}[]; `totalTaxAmount`: `number`; `tax`: `number`; `tip`: `number`; `shippingAmount`: `number`; `discount`: `number`; `subtotalAfterTax?`: `number`; `total`: `number`; `currency`: `string`; `isEstimate?`: `boolean`; \}; \}[] | [src/core/business-mgt/service-management/service-slot-query.schema.ts:147](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/service-slot-query.schema.ts#L147) |
