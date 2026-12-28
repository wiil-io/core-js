[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServiceAppointment

# Type Alias: ServiceAppointment

```ts
type ServiceAppointment = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  creationOrigin?:   | WIIL
     | EXTERNAL
     | UNKNOWN;
  paymentLinkRequested: boolean;
  businessServiceId: string;
  locationId?: string | null;
  eventVenue?: {
     name: string;
     address: {
        street: string;
        street2?: string | null;
        city: string;
        state: string;
        country: string;
        postalCode?: string | null;
     };
  };
  channelId?: string | null;
  customerId: string;
  customerMembershipId?: string | null;
  customerName?: string;
  customerEmail?: string;
  startTime: number;
  endTime?: number;
  duration?: number;
  totalPrice?: number;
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
  depositPaid: number;
  paymentStatus: PaymentStatus;
  status: AppointmentStatus;
  providerId?: string | null;
  serviceProviderId?: string | null;
  slotIndex?: number | null;
  scheduleEntryId?: string | null;
  occurrenceKey?: string | null;
  assignedUserAccountId?: string | null;
  calendarId?: string | null;
  calendarEventId?: string | null;
  calendarProvider?:   | GOOGLE
     | OUTLOOK
     | CALENDLY
     | YANDEX
     | CUSTOM
     | null;
  cancelReason?: string | null;
  serviceConversationConfigId?: string | null;
  externalRef?:   | {
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
     externalId: string;
     url?: string | null;
     syncedAt?: number | null;
   }
     | null;
  metadata?: Record<string, any> | null;
  checkIn?:   | {
     checkedInAt: number;
     checkedInBy: string;
     method: ServiceAppointmentCheckInMethod;
     accessEventId: string | null;
   }
     | null;
};
```

Defined in: [src/core/business-mgt/service-management/service-appointment.schema.ts:148](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L148)

Service Appointment schema.
Represents a scheduled appointment for a service.

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | - | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | - | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | - | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/base.schema.ts#L10) |
| <a id="creationorigin"></a> `creationOrigin?` | \| [`WIIL`](../../type-definitions/enumerations/CatalogTransactionCreationOrigin.md#wiil) \| [`EXTERNAL`](../../type-definitions/enumerations/CatalogTransactionCreationOrigin.md#external) \| [`UNKNOWN`](../../type-definitions/enumerations/CatalogTransactionCreationOrigin.md#unknown) | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:77](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L77) |
| <a id="paymentlinkrequested"></a> `paymentLinkRequested` | `boolean` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:78](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L78) |
| <a id="businessserviceid"></a> `businessServiceId` | `string` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:79](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L79) |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:80](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L80) |
| <a id="eventvenue"></a> `eventVenue?` | \{ `name`: `string`; `address`: \{ `street`: `string`; `street2?`: `string` \| `null`; `city`: `string`; `state`: `string`; `country`: `string`; `postalCode?`: `string` \| `null`; \}; \} | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:81](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L81) |
| `eventVenue.name` | `string` | - | [src/core/business-mgt/service-management/service-event-venue.schema.ts:23](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-event-venue.schema.ts#L23) |
| `eventVenue.address` | \{ `street`: `string`; `street2?`: `string` \| `null`; `city`: `string`; `state`: `string`; `country`: `string`; `postalCode?`: `string` \| `null`; \} | - | [src/core/business-mgt/service-management/service-event-venue.schema.ts:24](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-event-venue.schema.ts#L24) |
| `eventVenue.address.street` | `string` | - | [src/core/base.schema.ts:26](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/base.schema.ts#L26) |
| `eventVenue.address.street2?` | `string` \| `null` | - | [src/core/base.schema.ts:27](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/base.schema.ts#L27) |
| `eventVenue.address.city` | `string` | - | [src/core/base.schema.ts:28](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/base.schema.ts#L28) |
| `eventVenue.address.state` | `string` | - | [src/core/base.schema.ts:29](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/base.schema.ts#L29) |
| `eventVenue.address.country` | `string` | `IsoCountryCodeSchema` | [src/core/base.schema.ts:31](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/base.schema.ts#L31) |
| `eventVenue.address.postalCode?` | `string` \| `null` | `BusinessPostalCodeSchema` | [src/core/business-address.schema.ts:82](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-address.schema.ts#L82) |
| <a id="channelid"></a> `channelId?` | `string` \| `null` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:82](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L82) |
| <a id="customerid"></a> `customerId` | `string` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:83](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L83) |
| <a id="customermembershipid"></a> `customerMembershipId?` | `string` \| `null` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:84](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L84) |
| <a id="customername"></a> `customerName?` | `string` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:85](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L85) |
| <a id="customeremail"></a> `customerEmail?` | `string` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:86](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L86) |
| <a id="starttime"></a> `startTime` | `number` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:87](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L87) |
| <a id="endtime"></a> `endTime?` | `number` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:88](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L88) |
| <a id="duration"></a> `duration?` | `number` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:89](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L89) |
| <a id="totalprice"></a> `totalPrice?` | `number` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:90](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L90) |
| <a id="pricing"></a> `pricing?` | \{ `subtotalBeforeTax?`: `number`; `subtotal`: `number`; `appliedPricingRules`: \{ `pricingRuleId?`: `string`; `discountRuleId?`: `string`; `code?`: `string`; `externalPricingRuleId?`: `string`; `name`: `string`; `applyLevel`: [`PricingRuleApplyLevel`](../../type-definitions/enumerations/PricingRuleApplyLevel.md); `adjustmentType`: [`PricingRuleAdjustmentType`](../../type-definitions/enumerations/PricingRuleAdjustmentType.md); `adjustmentValue`: `number`; `baseAmount`: `number`; `adjustedAmount`: `number`; `deltaAmount`: `number`; `appliedAt?`: `number`; \}[]; `totalPricingAdjustmentAmount`: `number`; `subtotalAfterPricingRules?`: `number`; `appliedDiscounts`: \{ `discountRuleId?`: `string`; `customerGroupId?`: `string`; `externalDiscountId?`: `string`; `name`: `string`; `code?`: `string`; `scope`: [`DiscountScope`](../../type-definitions/enumerations/DiscountScope.md); `type`: [`DiscountType`](../../type-definitions/enumerations/DiscountType.md); `value`: `number`; `discountableAmount`: `number`; `discountAmount`: `number`; `lineIndex?`: `number`; `quantity?`: `number`; `productId?`: `string`; `menuItemId?`: `string`; `variantId?`: `string`; `isStacked`: `boolean`; \}[]; `totalDiscountAmount`: `number`; `subtotalAfterDiscount?`: `number`; `appliedTaxes`: \{ `taxRuleId?`: `string`; `externalTaxId?`: `string`; `productId?`: `string`; `menuItemId?`: `string`; `businessServiceId?`: `string`; `resourceId?`: `string`; `membershipPlanId?`: `string`; `variantId?`: `string`; `name`: `string`; `scope`: [`TaxScope`](../../type-definitions/enumerations/TaxScope.md); `rateType`: [`TaxRateType`](../../type-definitions/enumerations/TaxRateType.md); `rateValue`: `number`; `taxableAmount`: `number`; `taxAmount`: `number`; `isInclusive`: `boolean`; \}[]; `totalTaxAmount`: `number`; `tax`: `number`; `tip`: `number`; `shippingAmount`: `number`; `discount`: `number`; `subtotalAfterTax?`: `number`; `total`: `number`; `currency`: `string`; `isEstimate?`: `boolean`; \} | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:91](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L91) |
| `pricing.subtotalBeforeTax?` | `number` | - | [src/core/business-mgt/order.schema.ts:207](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L207) |
| `pricing.subtotal` | `number` | - | [src/core/business-mgt/order.schema.ts:208](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L208) |
| `pricing.appliedPricingRules` | \{ `pricingRuleId?`: `string`; `discountRuleId?`: `string`; `code?`: `string`; `externalPricingRuleId?`: `string`; `name`: `string`; `applyLevel`: [`PricingRuleApplyLevel`](../../type-definitions/enumerations/PricingRuleApplyLevel.md); `adjustmentType`: [`PricingRuleAdjustmentType`](../../type-definitions/enumerations/PricingRuleAdjustmentType.md); `adjustmentValue`: `number`; `baseAmount`: `number`; `adjustedAmount`: `number`; `deltaAmount`: `number`; `appliedAt?`: `number`; \}[] | - | [src/core/business-mgt/order.schema.ts:209](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L209) |
| `pricing.totalPricingAdjustmentAmount` | `number` | - | [src/core/business-mgt/order.schema.ts:210](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L210) |
| `pricing.subtotalAfterPricingRules?` | `number` | - | [src/core/business-mgt/order.schema.ts:211](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L211) |
| `pricing.appliedDiscounts` | \{ `discountRuleId?`: `string`; `customerGroupId?`: `string`; `externalDiscountId?`: `string`; `name`: `string`; `code?`: `string`; `scope`: [`DiscountScope`](../../type-definitions/enumerations/DiscountScope.md); `type`: [`DiscountType`](../../type-definitions/enumerations/DiscountType.md); `value`: `number`; `discountableAmount`: `number`; `discountAmount`: `number`; `lineIndex?`: `number`; `quantity?`: `number`; `productId?`: `string`; `menuItemId?`: `string`; `variantId?`: `string`; `isStacked`: `boolean`; \}[] | - | [src/core/business-mgt/order.schema.ts:212](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L212) |
| `pricing.totalDiscountAmount` | `number` | - | [src/core/business-mgt/order.schema.ts:213](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L213) |
| `pricing.subtotalAfterDiscount?` | `number` | - | [src/core/business-mgt/order.schema.ts:214](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L214) |
| `pricing.appliedTaxes` | \{ `taxRuleId?`: `string`; `externalTaxId?`: `string`; `productId?`: `string`; `menuItemId?`: `string`; `businessServiceId?`: `string`; `resourceId?`: `string`; `membershipPlanId?`: `string`; `variantId?`: `string`; `name`: `string`; `scope`: [`TaxScope`](../../type-definitions/enumerations/TaxScope.md); `rateType`: [`TaxRateType`](../../type-definitions/enumerations/TaxRateType.md); `rateValue`: `number`; `taxableAmount`: `number`; `taxAmount`: `number`; `isInclusive`: `boolean`; \}[] | - | [src/core/business-mgt/order.schema.ts:215](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L215) |
| `pricing.totalTaxAmount` | `number` | - | [src/core/business-mgt/order.schema.ts:216](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L216) |
| `pricing.tax` | `number` | - | [src/core/business-mgt/order.schema.ts:217](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L217) |
| `pricing.tip` | `number` | - | [src/core/business-mgt/order.schema.ts:218](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L218) |
| `pricing.shippingAmount` | `number` | - | [src/core/business-mgt/order.schema.ts:219](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L219) |
| `pricing.discount` | `number` | - | [src/core/business-mgt/order.schema.ts:220](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L220) |
| `pricing.subtotalAfterTax?` | `number` | - | [src/core/business-mgt/order.schema.ts:221](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L221) |
| `pricing.total` | `number` | - | [src/core/business-mgt/order.schema.ts:222](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L222) |
| `pricing.currency` | `string` | - | [src/core/business-mgt/order.schema.ts:223](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L223) |
| `pricing.isEstimate?` | `boolean` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:31](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L31) |
| <a id="depositpaid"></a> `depositPaid` | `number` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:92](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L92) |
| <a id="paymentstatus"></a> `paymentStatus` | [`PaymentStatus`](../../type-definitions/enumerations/PaymentStatus.md) | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:93](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L93) |
| <a id="status"></a> `status` | [`AppointmentStatus`](../../type-definitions/enumerations/AppointmentStatus.md) | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:94](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L94) |
| <a id="providerid"></a> `providerId?` | `string` \| `null` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:95](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L95) |
| <a id="serviceproviderid"></a> `serviceProviderId?` | `string` \| `null` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:96](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L96) |
| <a id="slotindex"></a> `slotIndex?` | `number` \| `null` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:97](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L97) |
| <a id="scheduleentryid"></a> `scheduleEntryId?` | `string` \| `null` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:98](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L98) |
| <a id="occurrencekey"></a> `occurrenceKey?` | `string` \| `null` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:99](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L99) |
| <a id="assigneduseraccountid"></a> `assignedUserAccountId?` | `string` \| `null` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:102](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L102) |
| <a id="calendarid"></a> `calendarId?` | `string` \| `null` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:103](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L103) |
| <a id="calendareventid"></a> `calendarEventId?` | `string` \| `null` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:104](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L104) |
| <a id="calendarprovider"></a> `calendarProvider?` | \| [`GOOGLE`](../../type-definitions/enumerations/CalendarProvider.md#google) \| [`OUTLOOK`](../../type-definitions/enumerations/CalendarProvider.md#outlook) \| [`CALENDLY`](../../type-definitions/enumerations/CalendarProvider.md#calendly) \| [`YANDEX`](../../type-definitions/enumerations/CalendarProvider.md#yandex) \| [`CUSTOM`](../../type-definitions/enumerations/CalendarProvider.md#custom) \| `null` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:105](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L105) |
| <a id="cancelreason"></a> `cancelReason?` | `string` \| `null` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:106](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L106) |
| <a id="serviceconversationconfigid"></a> `serviceConversationConfigId?` | `string` \| `null` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:107](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L107) |
| <a id="externalref"></a> `externalRef?` | \| \{ `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); `externalId`: `string`; `url?`: `string` \| `null`; `syncedAt?`: `number` \| `null`; \} \| `null` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:108](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L108) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:109](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L109) |
| <a id="checkin"></a> `checkIn?` | \| \{ `checkedInAt`: `number`; `checkedInBy`: `string`; `method`: [`ServiceAppointmentCheckInMethod`](../enumerations/ServiceAppointmentCheckInMethod.md); `accessEventId`: `string` \| `null`; \} \| `null` | - | [src/core/business-mgt/service-management/service-appointment.schema.ts:110](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/service-management/service-appointment.schema.ts#L110) |
