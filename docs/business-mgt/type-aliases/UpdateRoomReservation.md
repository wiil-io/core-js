[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateRoomReservation

# Type Alias: UpdateRoomReservation

```ts
type UpdateRoomReservation = {
  nightlyRate?: number;
  discountRuleId?: string | null;
  locationId?: string | null;
  channelId?: string | null;
  resourceId?: string;
  primaryGuestId?: string;
  personsNumber?: number;
  checkIn?: number;
  checkOut?: number;
  nights?: number;
  status?:   | PENDING
     | CONFIRMED
     | ARRIVED
     | SEATED
     | FINISHING
     | COMPLETED
     | NO_SHOW
     | CANCELLED
     | WAITLISTED;
  source?: string | null;
  ratePerNight?: {
     date: string;
     amount: number;
  }[];
  totalWithTax?: number;
  deposit?: number;
  pricing?: {
     subtotalBeforeTax?: number;
     subtotal: number;
     appliedPricingRules?: {
        pricingRuleId?: string;
        discountRuleId?: string;
        code?: string;
        externalPricingRuleId?: string;
        name: string;
        applyLevel?:   | ITEM
           | ORDER;
        adjustmentType: PricingRuleAdjustmentType;
        adjustmentValue: number;
        baseAmount: number;
        adjustedAmount: number;
        deltaAmount: number;
        appliedAt?: number;
     }[];
     totalPricingAdjustmentAmount?: number;
     subtotalAfterPricingRules?: number;
     appliedDiscounts?: {
        discountRuleId?: string;
        customerGroupId?: string;
        externalDiscountId?: string;
        name: string;
        code?: string;
        scope?:   | ORDER
           | ITEM
           | SHIPPING
           | SET;
        type: DiscountType;
        value: number;
        discountableAmount: number;
        discountAmount: number;
        lineIndex?: number;
        quantity?: number;
        productId?: string;
        menuItemId?: string;
        variantId?: string;
        isStacked?: boolean;
     }[];
     totalDiscountAmount?: number;
     subtotalAfterDiscount?: number;
     appliedTaxes?: {
        taxRuleId?: string;
        externalTaxId?: string;
        productId?: string;
        menuItemId?: string;
        businessServiceId?: string;
        resourceId?: string;
        membershipPlanId?: string;
        variantId?: string;
        name: string;
        scope?:   | ORDER
           | ITEM
           | SERVICE
           | DELIVERY;
        rateType: TaxRateType;
        rateValue: number;
        taxableAmount: number;
        taxAmount: number;
        isInclusive?: boolean;
     }[];
     totalTaxAmount?: number;
     tax?: number;
     tip?: number;
     shippingAmount?: number;
     discount?: number;
     subtotalAfterTax?: number;
     total: number;
     currency?: string;
  };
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
  id: string;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:161](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L161)

Schema for updating an existing room reservation.
All fields optional except id; omitted fields are left unchanged.
A payment link is requested only when the reservation is created, so paymentLinkRequested is not accepted.
nightlyRate and discountRuleId set the price of the booked stay and are not returned as fields; the
reservation's ratePerNight and pricing carry the result. The API refuses them once the stay has a payment,
where an external system manages room prices, and for a discount the stay does not qualify for.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="nightlyrate"></a> `nightlyRate?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:43](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L43) |
| <a id="discountruleid"></a> `discountRuleId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:44](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L44) |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:88](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L88) |
| <a id="channelid"></a> `channelId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:89](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L89) |
| <a id="resourceid"></a> `resourceId?` | `string` | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:90](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L90) |
| <a id="primaryguestid"></a> `primaryGuestId?` | `string` | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:91](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L91) |
| <a id="personsnumber"></a> `personsNumber?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:92](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L92) |
| <a id="checkin"></a> `checkIn?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:93](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L93) |
| <a id="checkout"></a> `checkOut?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:94](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L94) |
| <a id="nights"></a> `nights?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:95](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L95) |
| <a id="status"></a> `status?` | \| [`PENDING`](../../type-definitions/enumerations/ReservationStatus.md#pending) \| [`CONFIRMED`](../../type-definitions/enumerations/ReservationStatus.md#confirmed) \| [`ARRIVED`](../../type-definitions/enumerations/ReservationStatus.md#arrived) \| [`SEATED`](../../type-definitions/enumerations/ReservationStatus.md#seated) \| [`FINISHING`](../../type-definitions/enumerations/ReservationStatus.md#finishing) \| [`COMPLETED`](../../type-definitions/enumerations/ReservationStatus.md#completed) \| [`NO_SHOW`](../../type-definitions/enumerations/ReservationStatus.md#no_show) \| [`CANCELLED`](../../type-definitions/enumerations/ReservationStatus.md#cancelled) \| [`WAITLISTED`](../../type-definitions/enumerations/ReservationStatus.md#waitlisted) | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:96](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L96) |
| <a id="source"></a> `source?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:97](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L97) |
| <a id="ratepernight"></a> `ratePerNight?` | \{ `date`: `string`; `amount`: `number`; \}[] | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:98](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L98) |
| <a id="totalwithtax"></a> `totalWithTax?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:99](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L99) |
| <a id="deposit"></a> `deposit?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:100](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L100) |
| <a id="pricing"></a> `pricing?` | \{ `subtotalBeforeTax?`: `number`; `subtotal`: `number`; `appliedPricingRules?`: \{ `pricingRuleId?`: `string`; `discountRuleId?`: `string`; `code?`: `string`; `externalPricingRuleId?`: `string`; `name`: `string`; `applyLevel?`: \| [`ITEM`](../../type-definitions/enumerations/PricingRuleApplyLevel.md#item) \| [`ORDER`](../../type-definitions/enumerations/PricingRuleApplyLevel.md#order); `adjustmentType`: [`PricingRuleAdjustmentType`](../../type-definitions/enumerations/PricingRuleAdjustmentType.md); `adjustmentValue`: `number`; `baseAmount`: `number`; `adjustedAmount`: `number`; `deltaAmount`: `number`; `appliedAt?`: `number`; \}[]; `totalPricingAdjustmentAmount?`: `number`; `subtotalAfterPricingRules?`: `number`; `appliedDiscounts?`: \{ `discountRuleId?`: `string`; `customerGroupId?`: `string`; `externalDiscountId?`: `string`; `name`: `string`; `code?`: `string`; `scope?`: \| [`ORDER`](../../type-definitions/enumerations/DiscountScope.md#order) \| [`ITEM`](../../type-definitions/enumerations/DiscountScope.md#item) \| [`SHIPPING`](../../type-definitions/enumerations/DiscountScope.md#shipping) \| [`SET`](../../type-definitions/enumerations/DiscountScope.md#set); `type`: [`DiscountType`](../../type-definitions/enumerations/DiscountType.md); `value`: `number`; `discountableAmount`: `number`; `discountAmount`: `number`; `lineIndex?`: `number`; `quantity?`: `number`; `productId?`: `string`; `menuItemId?`: `string`; `variantId?`: `string`; `isStacked?`: `boolean`; \}[]; `totalDiscountAmount?`: `number`; `subtotalAfterDiscount?`: `number`; `appliedTaxes?`: \{ `taxRuleId?`: `string`; `externalTaxId?`: `string`; `productId?`: `string`; `menuItemId?`: `string`; `businessServiceId?`: `string`; `resourceId?`: `string`; `membershipPlanId?`: `string`; `variantId?`: `string`; `name`: `string`; `scope?`: \| [`ORDER`](../../type-definitions/enumerations/TaxScope.md#order) \| [`ITEM`](../../type-definitions/enumerations/TaxScope.md#item) \| [`SERVICE`](../../type-definitions/enumerations/TaxScope.md#service) \| [`DELIVERY`](../../type-definitions/enumerations/TaxScope.md#delivery); `rateType`: [`TaxRateType`](../../type-definitions/enumerations/TaxRateType.md); `rateValue`: `number`; `taxableAmount`: `number`; `taxAmount`: `number`; `isInclusive?`: `boolean`; \}[]; `totalTaxAmount?`: `number`; `tax?`: `number`; `tip?`: `number`; `shippingAmount?`: `number`; `discount?`: `number`; `subtotalAfterTax?`: `number`; `total`: `number`; `currency?`: `string`; \} | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:101](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L101) |
| `pricing.subtotalBeforeTax?` | `number` | [src/core/business-mgt/order.schema.ts:207](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L207) |
| `pricing.subtotal` | `number` | [src/core/business-mgt/order.schema.ts:208](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L208) |
| `pricing.appliedPricingRules?` | \{ `pricingRuleId?`: `string`; `discountRuleId?`: `string`; `code?`: `string`; `externalPricingRuleId?`: `string`; `name`: `string`; `applyLevel?`: \| [`ITEM`](../../type-definitions/enumerations/PricingRuleApplyLevel.md#item) \| [`ORDER`](../../type-definitions/enumerations/PricingRuleApplyLevel.md#order); `adjustmentType`: [`PricingRuleAdjustmentType`](../../type-definitions/enumerations/PricingRuleAdjustmentType.md); `adjustmentValue`: `number`; `baseAmount`: `number`; `adjustedAmount`: `number`; `deltaAmount`: `number`; `appliedAt?`: `number`; \}[] | [src/core/business-mgt/order.schema.ts:209](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L209) |
| `pricing.totalPricingAdjustmentAmount?` | `number` | [src/core/business-mgt/order.schema.ts:210](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L210) |
| `pricing.subtotalAfterPricingRules?` | `number` | [src/core/business-mgt/order.schema.ts:211](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L211) |
| `pricing.appliedDiscounts?` | \{ `discountRuleId?`: `string`; `customerGroupId?`: `string`; `externalDiscountId?`: `string`; `name`: `string`; `code?`: `string`; `scope?`: \| [`ORDER`](../../type-definitions/enumerations/DiscountScope.md#order) \| [`ITEM`](../../type-definitions/enumerations/DiscountScope.md#item) \| [`SHIPPING`](../../type-definitions/enumerations/DiscountScope.md#shipping) \| [`SET`](../../type-definitions/enumerations/DiscountScope.md#set); `type`: [`DiscountType`](../../type-definitions/enumerations/DiscountType.md); `value`: `number`; `discountableAmount`: `number`; `discountAmount`: `number`; `lineIndex?`: `number`; `quantity?`: `number`; `productId?`: `string`; `menuItemId?`: `string`; `variantId?`: `string`; `isStacked?`: `boolean`; \}[] | [src/core/business-mgt/order.schema.ts:212](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L212) |
| `pricing.totalDiscountAmount?` | `number` | [src/core/business-mgt/order.schema.ts:213](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L213) |
| `pricing.subtotalAfterDiscount?` | `number` | [src/core/business-mgt/order.schema.ts:214](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L214) |
| `pricing.appliedTaxes?` | \{ `taxRuleId?`: `string`; `externalTaxId?`: `string`; `productId?`: `string`; `menuItemId?`: `string`; `businessServiceId?`: `string`; `resourceId?`: `string`; `membershipPlanId?`: `string`; `variantId?`: `string`; `name`: `string`; `scope?`: \| [`ORDER`](../../type-definitions/enumerations/TaxScope.md#order) \| [`ITEM`](../../type-definitions/enumerations/TaxScope.md#item) \| [`SERVICE`](../../type-definitions/enumerations/TaxScope.md#service) \| [`DELIVERY`](../../type-definitions/enumerations/TaxScope.md#delivery); `rateType`: [`TaxRateType`](../../type-definitions/enumerations/TaxRateType.md); `rateValue`: `number`; `taxableAmount`: `number`; `taxAmount`: `number`; `isInclusive?`: `boolean`; \}[] | [src/core/business-mgt/order.schema.ts:215](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L215) |
| `pricing.totalTaxAmount?` | `number` | [src/core/business-mgt/order.schema.ts:216](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L216) |
| `pricing.tax?` | `number` | [src/core/business-mgt/order.schema.ts:217](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L217) |
| `pricing.tip?` | `number` | [src/core/business-mgt/order.schema.ts:218](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L218) |
| `pricing.shippingAmount?` | `number` | [src/core/business-mgt/order.schema.ts:219](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L219) |
| `pricing.discount?` | `number` | [src/core/business-mgt/order.schema.ts:220](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L220) |
| `pricing.subtotalAfterTax?` | `number` | [src/core/business-mgt/order.schema.ts:221](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L221) |
| `pricing.total` | `number` | [src/core/business-mgt/order.schema.ts:222](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L222) |
| `pricing.currency?` | `string` | [src/core/business-mgt/order.schema.ts:223](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/order.schema.ts#L223) |
| <a id="notes"></a> `notes?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:104](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L104) |
| <a id="externalref"></a> `externalRef?` | \| \{ `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); `externalId`: `string`; `url?`: `string` \| `null`; `syncedAt?`: `number` \| `null`; \} \| `null` | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:105](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L105) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:106](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L106) |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:135](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L135) |
