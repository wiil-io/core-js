[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RentalReservation

# Type Alias: RentalReservation

```ts
type RentalReservation = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  creationOrigin?:   | WIIL
     | EXTERNAL
     | UNKNOWN;
  paymentLinkRequested: boolean;
  locationId?: string | null;
  channelId?: string | null;
  customerId: string;
  resourceId: string;
  startAt: number;
  endAt: number;
  actualReturnAt?: number | null;
  pricingOptionId?: string | null;
  pricingSnapshot?:   | {
     kind: "hourly";
     durationMinutes: number;
     pricePerHour: number;
     quantityHours: number;
     rentalCharge: number;
   }
     | {
     kind: "fixed";
     optionId: string;
     optionName: string;
     durationMinutes: number;
     rentalCharge: number;
   }
     | null;
  status: RentalReservationStatus;
  payment: {
     rentalCharge: number;
     securityDeposit: number;
     depositStatus: DepositStatus;
  };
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
  };
  paymentStatus: PaymentStatus;
  amountPaid?: number | null;
  checklistCompletions: {
     itemId: string;
     completed: boolean;
     completedAt?: number | null;
     completedBy?: string | null;
  }[];
  waiver?:   | {
     waiverId: string;
     signedAt?: number | null;
     status: "required" | "signed" | "waived";
   }
     | null;
  idVerification?:   | {
     verificationId: string;
     provider?: string | null;
     verifiedAt?: number | null;
     status: "required" | "rejected" | "verified";
   }
     | null;
  notes?: string | null;
  externalRef?:   | {
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
     externalId: string;
     url?: string | null;
     syncedAt?: number | null;
   }
     | null;
  metadata?: Record<string, any> | null;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:337](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L337)

Rental reservation schema.
Represents a time-bounded rental booking with pricing, payment, waiver, and inspection state.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/base.schema.ts#L10) |
| <a id="creationorigin"></a> `creationOrigin?` | \| [`WIIL`](../../type-definitions/enumerations/CatalogTransactionCreationOrigin.md#wiil) \| [`EXTERNAL`](../../type-definitions/enumerations/CatalogTransactionCreationOrigin.md#external) \| [`UNKNOWN`](../../type-definitions/enumerations/CatalogTransactionCreationOrigin.md#unknown) | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:253](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L253) |
| <a id="paymentlinkrequested"></a> `paymentLinkRequested` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:254](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L254) |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:255](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L255) |
| <a id="channelid"></a> `channelId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:256](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L256) |
| <a id="customerid"></a> `customerId` | `string` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:257](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L257) |
| <a id="resourceid"></a> `resourceId` | `string` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:258](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L258) |
| <a id="startat"></a> `startAt` | `number` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:259](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L259) |
| <a id="endat"></a> `endAt` | `number` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:260](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L260) |
| <a id="actualreturnat"></a> `actualReturnAt?` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:261](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L261) |
| <a id="pricingoptionid"></a> `pricingOptionId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:262](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L262) |
| <a id="pricingsnapshot"></a> `pricingSnapshot?` | \| \{ `kind`: `"hourly"`; `durationMinutes`: `number`; `pricePerHour`: `number`; `quantityHours`: `number`; `rentalCharge`: `number`; \} \| \{ `kind`: `"fixed"`; `optionId`: `string`; `optionName`: `string`; `durationMinutes`: `number`; `rentalCharge`: `number`; \} \| `null` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:263](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L263) |
| <a id="status"></a> `status` | [`RentalReservationStatus`](../enumerations/RentalReservationStatus.md) | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:264](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L264) |
| <a id="payment"></a> `payment` | \{ `rentalCharge`: `number`; `securityDeposit`: `number`; `depositStatus`: [`DepositStatus`](../../type-definitions/enumerations/DepositStatus.md); \} | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:265](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L265) |
| `payment.rentalCharge` | `number` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:102](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L102) |
| `payment.securityDeposit` | `number` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:103](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L103) |
| `payment.depositStatus` | [`DepositStatus`](../../type-definitions/enumerations/DepositStatus.md) | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:104](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L104) |
| <a id="pricing"></a> `pricing?` | \{ `subtotalBeforeTax?`: `number`; `subtotal`: `number`; `appliedPricingRules`: \{ `pricingRuleId?`: `string`; `discountRuleId?`: `string`; `code?`: `string`; `externalPricingRuleId?`: `string`; `name`: `string`; `applyLevel`: [`PricingRuleApplyLevel`](../../type-definitions/enumerations/PricingRuleApplyLevel.md); `adjustmentType`: [`PricingRuleAdjustmentType`](../../type-definitions/enumerations/PricingRuleAdjustmentType.md); `adjustmentValue`: `number`; `baseAmount`: `number`; `adjustedAmount`: `number`; `deltaAmount`: `number`; `appliedAt?`: `number`; \}[]; `totalPricingAdjustmentAmount`: `number`; `subtotalAfterPricingRules?`: `number`; `appliedDiscounts`: \{ `discountRuleId?`: `string`; `customerGroupId?`: `string`; `externalDiscountId?`: `string`; `name`: `string`; `code?`: `string`; `scope`: [`DiscountScope`](../../type-definitions/enumerations/DiscountScope.md); `type`: [`DiscountType`](../../type-definitions/enumerations/DiscountType.md); `value`: `number`; `discountableAmount`: `number`; `discountAmount`: `number`; `lineIndex?`: `number`; `quantity?`: `number`; `productId?`: `string`; `menuItemId?`: `string`; `variantId?`: `string`; `isStacked`: `boolean`; \}[]; `totalDiscountAmount`: `number`; `subtotalAfterDiscount?`: `number`; `appliedTaxes`: \{ `taxRuleId?`: `string`; `externalTaxId?`: `string`; `productId?`: `string`; `menuItemId?`: `string`; `businessServiceId?`: `string`; `resourceId?`: `string`; `membershipPlanId?`: `string`; `variantId?`: `string`; `name`: `string`; `scope`: [`TaxScope`](../../type-definitions/enumerations/TaxScope.md); `rateType`: [`TaxRateType`](../../type-definitions/enumerations/TaxRateType.md); `rateValue`: `number`; `taxableAmount`: `number`; `taxAmount`: `number`; `isInclusive`: `boolean`; \}[]; `totalTaxAmount`: `number`; `tax`: `number`; `tip`: `number`; `shippingAmount`: `number`; `discount`: `number`; `subtotalAfterTax?`: `number`; `total`: `number`; `currency`: `string`; \} | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:266](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L266) |
| `pricing.subtotalBeforeTax?` | `number` | [src/core/business-mgt/order.schema.ts:207](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L207) |
| `pricing.subtotal` | `number` | [src/core/business-mgt/order.schema.ts:208](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L208) |
| `pricing.appliedPricingRules` | \{ `pricingRuleId?`: `string`; `discountRuleId?`: `string`; `code?`: `string`; `externalPricingRuleId?`: `string`; `name`: `string`; `applyLevel`: [`PricingRuleApplyLevel`](../../type-definitions/enumerations/PricingRuleApplyLevel.md); `adjustmentType`: [`PricingRuleAdjustmentType`](../../type-definitions/enumerations/PricingRuleAdjustmentType.md); `adjustmentValue`: `number`; `baseAmount`: `number`; `adjustedAmount`: `number`; `deltaAmount`: `number`; `appliedAt?`: `number`; \}[] | [src/core/business-mgt/order.schema.ts:209](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L209) |
| `pricing.totalPricingAdjustmentAmount` | `number` | [src/core/business-mgt/order.schema.ts:210](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L210) |
| `pricing.subtotalAfterPricingRules?` | `number` | [src/core/business-mgt/order.schema.ts:211](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L211) |
| `pricing.appliedDiscounts` | \{ `discountRuleId?`: `string`; `customerGroupId?`: `string`; `externalDiscountId?`: `string`; `name`: `string`; `code?`: `string`; `scope`: [`DiscountScope`](../../type-definitions/enumerations/DiscountScope.md); `type`: [`DiscountType`](../../type-definitions/enumerations/DiscountType.md); `value`: `number`; `discountableAmount`: `number`; `discountAmount`: `number`; `lineIndex?`: `number`; `quantity?`: `number`; `productId?`: `string`; `menuItemId?`: `string`; `variantId?`: `string`; `isStacked`: `boolean`; \}[] | [src/core/business-mgt/order.schema.ts:212](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L212) |
| `pricing.totalDiscountAmount` | `number` | [src/core/business-mgt/order.schema.ts:213](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L213) |
| `pricing.subtotalAfterDiscount?` | `number` | [src/core/business-mgt/order.schema.ts:214](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L214) |
| `pricing.appliedTaxes` | \{ `taxRuleId?`: `string`; `externalTaxId?`: `string`; `productId?`: `string`; `menuItemId?`: `string`; `businessServiceId?`: `string`; `resourceId?`: `string`; `membershipPlanId?`: `string`; `variantId?`: `string`; `name`: `string`; `scope`: [`TaxScope`](../../type-definitions/enumerations/TaxScope.md); `rateType`: [`TaxRateType`](../../type-definitions/enumerations/TaxRateType.md); `rateValue`: `number`; `taxableAmount`: `number`; `taxAmount`: `number`; `isInclusive`: `boolean`; \}[] | [src/core/business-mgt/order.schema.ts:215](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L215) |
| `pricing.totalTaxAmount` | `number` | [src/core/business-mgt/order.schema.ts:216](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L216) |
| `pricing.tax` | `number` | [src/core/business-mgt/order.schema.ts:217](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L217) |
| `pricing.tip` | `number` | [src/core/business-mgt/order.schema.ts:218](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L218) |
| `pricing.shippingAmount` | `number` | [src/core/business-mgt/order.schema.ts:219](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L219) |
| `pricing.discount` | `number` | [src/core/business-mgt/order.schema.ts:220](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L220) |
| `pricing.subtotalAfterTax?` | `number` | [src/core/business-mgt/order.schema.ts:221](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L221) |
| `pricing.total` | `number` | [src/core/business-mgt/order.schema.ts:222](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L222) |
| `pricing.currency` | `string` | [src/core/business-mgt/order.schema.ts:223](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L223) |
| <a id="paymentstatus"></a> `paymentStatus` | [`PaymentStatus`](../../type-definitions/enumerations/PaymentStatus.md) | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:267](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L267) |
| <a id="amountpaid"></a> `amountPaid?` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:268](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L268) |
| <a id="checklistcompletions"></a> `checklistCompletions` | \{ `itemId`: `string`; `completed`: `boolean`; `completedAt?`: `number` \| `null`; `completedBy?`: `string` \| `null`; \}[] | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:269](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L269) |
| <a id="waiver"></a> `waiver?` | \| \{ `waiverId`: `string`; `signedAt?`: `number` \| `null`; `status`: `"required"` \| `"signed"` \| `"waived"`; \} \| `null` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:270](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L270) |
| <a id="idverification"></a> `idVerification?` | \| \{ `verificationId`: `string`; `provider?`: `string` \| `null`; `verifiedAt?`: `number` \| `null`; `status`: `"required"` \| `"rejected"` \| `"verified"`; \} \| `null` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:271](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L271) |
| <a id="notes"></a> `notes?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:272](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L272) |
| <a id="externalref"></a> `externalRef?` | \| \{ `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); `externalId`: `string`; `url?`: `string` \| `null`; `syncedAt?`: `number` \| `null`; \} \| `null` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:273](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L273) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:274](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L274) |
