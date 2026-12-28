[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / SeatPartyResult

# Type Alias: SeatPartyResult

```ts
type SeatPartyResult = {
  reservation: {
     id: string;
     createdAt?: number;
     updatedAt?: number;
     creationOrigin?:   | WIIL
        | EXTERNAL
        | UNKNOWN;
     paymentLinkRequested: boolean;
     locationId?: string | null;
     channelId?: string | null;
     resourceId: string;
     customerId: string;
     floorPlanId?: string | null;
     floorPlanSectionId?: string | null;
     personsNumber: number;
     partyName?: string | null;
     time: number;
     duration: number;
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
     status: ReservationStatus;
     source?: string | null;
     notes?: string | null;
     isVip: boolean;
     specialRequests?: string | null;
     externalRef?:   | {
        businessIntegrationConfigurationId: string;
        businessIntegrationProvider: BusinessIntegrationProvider;
        externalId: string;
        url?: string | null;
        syncedAt?: number | null;
      }
        | null;
     metadata?: Record<string, any> | null;
     seatedTabId: string | null;
  };
  tab: {
     id: string;
     createdAt?: number;
     updatedAt?: number;
     tableId: string | null;
     tableNumber: string | null;
     status: "open";
     serviceMode: "dine_in";
     guestCount: number | null;
     serverId: string | null;
     reservationId: string | null;
     openedAt: number;
  };
  tablePlacementIds: string[];
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:136](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L136)

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="reservation"></a> `reservation` | \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `creationOrigin?`: \| [`WIIL`](../../type-definitions/enumerations/CatalogTransactionCreationOrigin.md#wiil) \| [`EXTERNAL`](../../type-definitions/enumerations/CatalogTransactionCreationOrigin.md#external) \| [`UNKNOWN`](../../type-definitions/enumerations/CatalogTransactionCreationOrigin.md#unknown); `paymentLinkRequested`: `boolean`; `locationId?`: `string` \| `null`; `channelId?`: `string` \| `null`; `resourceId`: `string`; `customerId`: `string`; `floorPlanId?`: `string` \| `null`; `floorPlanSectionId?`: `string` \| `null`; `personsNumber`: `number`; `partyName?`: `string` \| `null`; `time`: `number`; `duration`: `number`; `pricing?`: \{ `subtotalBeforeTax?`: `number`; `subtotal`: `number`; `appliedPricingRules`: \{ `pricingRuleId?`: `string`; `discountRuleId?`: `string`; `code?`: `string`; `externalPricingRuleId?`: `string`; `name`: `string`; `applyLevel`: [`PricingRuleApplyLevel`](../../type-definitions/enumerations/PricingRuleApplyLevel.md); `adjustmentType`: [`PricingRuleAdjustmentType`](../../type-definitions/enumerations/PricingRuleAdjustmentType.md); `adjustmentValue`: `number`; `baseAmount`: `number`; `adjustedAmount`: `number`; `deltaAmount`: `number`; `appliedAt?`: `number`; \}[]; `totalPricingAdjustmentAmount`: `number`; `subtotalAfterPricingRules?`: `number`; `appliedDiscounts`: \{ `discountRuleId?`: `string`; `customerGroupId?`: `string`; `externalDiscountId?`: `string`; `name`: `string`; `code?`: `string`; `scope`: [`DiscountScope`](../../type-definitions/enumerations/DiscountScope.md); `type`: [`DiscountType`](../../type-definitions/enumerations/DiscountType.md); `value`: `number`; `discountableAmount`: `number`; `discountAmount`: `number`; `lineIndex?`: `number`; `quantity?`: `number`; `productId?`: `string`; `menuItemId?`: `string`; `variantId?`: `string`; `isStacked`: `boolean`; \}[]; `totalDiscountAmount`: `number`; `subtotalAfterDiscount?`: `number`; `appliedTaxes`: \{ `taxRuleId?`: `string`; `externalTaxId?`: `string`; `productId?`: `string`; `menuItemId?`: `string`; `businessServiceId?`: `string`; `resourceId?`: `string`; `membershipPlanId?`: `string`; `variantId?`: `string`; `name`: `string`; `scope`: [`TaxScope`](../../type-definitions/enumerations/TaxScope.md); `rateType`: [`TaxRateType`](../../type-definitions/enumerations/TaxRateType.md); `rateValue`: `number`; `taxableAmount`: `number`; `taxAmount`: `number`; `isInclusive`: `boolean`; \}[]; `totalTaxAmount`: `number`; `tax`: `number`; `tip`: `number`; `shippingAmount`: `number`; `discount`: `number`; `subtotalAfterTax?`: `number`; `total`: `number`; `currency`: `string`; \}; `paymentStatus`: [`PaymentStatus`](../../type-definitions/enumerations/PaymentStatus.md); `status`: [`ReservationStatus`](../../type-definitions/enumerations/ReservationStatus.md); `source?`: `string` \| `null`; `notes?`: `string` \| `null`; `isVip`: `boolean`; `specialRequests?`: `string` \| `null`; `externalRef?`: \| \{ `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); `externalId`: `string`; `url?`: `string` \| `null`; `syncedAt?`: `number` \| `null`; \} \| `null`; `metadata?`: `Record`\<`string`, `any`\> \| `null`; `seatedTabId`: `string` \| `null`; \} | `TableReservationSchema` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:47](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L47) |
| `reservation.id` | `string` | - | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/base.schema.ts#L8) |
| `reservation.createdAt?` | `number` | - | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/base.schema.ts#L9) |
| `reservation.updatedAt?` | `number` | - | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/base.schema.ts#L10) |
| `reservation.creationOrigin?` | \| [`WIIL`](../../type-definitions/enumerations/CatalogTransactionCreationOrigin.md#wiil) \| [`EXTERNAL`](../../type-definitions/enumerations/CatalogTransactionCreationOrigin.md#external) \| [`UNKNOWN`](../../type-definitions/enumerations/CatalogTransactionCreationOrigin.md#unknown) | - | [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:50](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L50) |
| `reservation.paymentLinkRequested` | `boolean` | - | [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:51](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L51) |
| `reservation.locationId?` | `string` \| `null` | - | [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:52](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L52) |
| `reservation.channelId?` | `string` \| `null` | - | [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:53](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L53) |
| `reservation.resourceId` | `string` | - | [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:54](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L54) |
| `reservation.customerId` | `string` | - | [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:55](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L55) |
| `reservation.floorPlanId?` | `string` \| `null` | - | [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:56](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L56) |
| `reservation.floorPlanSectionId?` | `string` \| `null` | - | [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:57](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L57) |
| `reservation.personsNumber` | `number` | - | [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:58](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L58) |
| `reservation.partyName?` | `string` \| `null` | - | [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:59](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L59) |
| `reservation.time` | `number` | - | [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:60](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L60) |
| `reservation.duration` | `number` | - | [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:61](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L61) |
| `reservation.pricing?` | \{ `subtotalBeforeTax?`: `number`; `subtotal`: `number`; `appliedPricingRules`: \{ `pricingRuleId?`: `string`; `discountRuleId?`: `string`; `code?`: `string`; `externalPricingRuleId?`: `string`; `name`: `string`; `applyLevel`: [`PricingRuleApplyLevel`](../../type-definitions/enumerations/PricingRuleApplyLevel.md); `adjustmentType`: [`PricingRuleAdjustmentType`](../../type-definitions/enumerations/PricingRuleAdjustmentType.md); `adjustmentValue`: `number`; `baseAmount`: `number`; `adjustedAmount`: `number`; `deltaAmount`: `number`; `appliedAt?`: `number`; \}[]; `totalPricingAdjustmentAmount`: `number`; `subtotalAfterPricingRules?`: `number`; `appliedDiscounts`: \{ `discountRuleId?`: `string`; `customerGroupId?`: `string`; `externalDiscountId?`: `string`; `name`: `string`; `code?`: `string`; `scope`: [`DiscountScope`](../../type-definitions/enumerations/DiscountScope.md); `type`: [`DiscountType`](../../type-definitions/enumerations/DiscountType.md); `value`: `number`; `discountableAmount`: `number`; `discountAmount`: `number`; `lineIndex?`: `number`; `quantity?`: `number`; `productId?`: `string`; `menuItemId?`: `string`; `variantId?`: `string`; `isStacked`: `boolean`; \}[]; `totalDiscountAmount`: `number`; `subtotalAfterDiscount?`: `number`; `appliedTaxes`: \{ `taxRuleId?`: `string`; `externalTaxId?`: `string`; `productId?`: `string`; `menuItemId?`: `string`; `businessServiceId?`: `string`; `resourceId?`: `string`; `membershipPlanId?`: `string`; `variantId?`: `string`; `name`: `string`; `scope`: [`TaxScope`](../../type-definitions/enumerations/TaxScope.md); `rateType`: [`TaxRateType`](../../type-definitions/enumerations/TaxRateType.md); `rateValue`: `number`; `taxableAmount`: `number`; `taxAmount`: `number`; `isInclusive`: `boolean`; \}[]; `totalTaxAmount`: `number`; `tax`: `number`; `tip`: `number`; `shippingAmount`: `number`; `discount`: `number`; `subtotalAfterTax?`: `number`; `total`: `number`; `currency`: `string`; \} | - | [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:62](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L62) |
| `reservation.pricing.subtotalBeforeTax?` | `number` | - | [src/core/business-mgt/order.schema.ts:207](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L207) |
| `reservation.pricing.subtotal` | `number` | - | [src/core/business-mgt/order.schema.ts:208](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L208) |
| `reservation.pricing.appliedPricingRules` | \{ `pricingRuleId?`: `string`; `discountRuleId?`: `string`; `code?`: `string`; `externalPricingRuleId?`: `string`; `name`: `string`; `applyLevel`: [`PricingRuleApplyLevel`](../../type-definitions/enumerations/PricingRuleApplyLevel.md); `adjustmentType`: [`PricingRuleAdjustmentType`](../../type-definitions/enumerations/PricingRuleAdjustmentType.md); `adjustmentValue`: `number`; `baseAmount`: `number`; `adjustedAmount`: `number`; `deltaAmount`: `number`; `appliedAt?`: `number`; \}[] | - | [src/core/business-mgt/order.schema.ts:209](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L209) |
| `reservation.pricing.totalPricingAdjustmentAmount` | `number` | - | [src/core/business-mgt/order.schema.ts:210](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L210) |
| `reservation.pricing.subtotalAfterPricingRules?` | `number` | - | [src/core/business-mgt/order.schema.ts:211](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L211) |
| `reservation.pricing.appliedDiscounts` | \{ `discountRuleId?`: `string`; `customerGroupId?`: `string`; `externalDiscountId?`: `string`; `name`: `string`; `code?`: `string`; `scope`: [`DiscountScope`](../../type-definitions/enumerations/DiscountScope.md); `type`: [`DiscountType`](../../type-definitions/enumerations/DiscountType.md); `value`: `number`; `discountableAmount`: `number`; `discountAmount`: `number`; `lineIndex?`: `number`; `quantity?`: `number`; `productId?`: `string`; `menuItemId?`: `string`; `variantId?`: `string`; `isStacked`: `boolean`; \}[] | - | [src/core/business-mgt/order.schema.ts:212](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L212) |
| `reservation.pricing.totalDiscountAmount` | `number` | - | [src/core/business-mgt/order.schema.ts:213](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L213) |
| `reservation.pricing.subtotalAfterDiscount?` | `number` | - | [src/core/business-mgt/order.schema.ts:214](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L214) |
| `reservation.pricing.appliedTaxes` | \{ `taxRuleId?`: `string`; `externalTaxId?`: `string`; `productId?`: `string`; `menuItemId?`: `string`; `businessServiceId?`: `string`; `resourceId?`: `string`; `membershipPlanId?`: `string`; `variantId?`: `string`; `name`: `string`; `scope`: [`TaxScope`](../../type-definitions/enumerations/TaxScope.md); `rateType`: [`TaxRateType`](../../type-definitions/enumerations/TaxRateType.md); `rateValue`: `number`; `taxableAmount`: `number`; `taxAmount`: `number`; `isInclusive`: `boolean`; \}[] | - | [src/core/business-mgt/order.schema.ts:215](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L215) |
| `reservation.pricing.totalTaxAmount` | `number` | - | [src/core/business-mgt/order.schema.ts:216](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L216) |
| `reservation.pricing.tax` | `number` | - | [src/core/business-mgt/order.schema.ts:217](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L217) |
| `reservation.pricing.tip` | `number` | - | [src/core/business-mgt/order.schema.ts:218](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L218) |
| `reservation.pricing.shippingAmount` | `number` | - | [src/core/business-mgt/order.schema.ts:219](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L219) |
| `reservation.pricing.discount` | `number` | - | [src/core/business-mgt/order.schema.ts:220](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L220) |
| `reservation.pricing.subtotalAfterTax?` | `number` | - | [src/core/business-mgt/order.schema.ts:221](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L221) |
| `reservation.pricing.total` | `number` | - | [src/core/business-mgt/order.schema.ts:222](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L222) |
| `reservation.pricing.currency` | `string` | - | [src/core/business-mgt/order.schema.ts:223](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L223) |
| `reservation.paymentStatus` | [`PaymentStatus`](../../type-definitions/enumerations/PaymentStatus.md) | - | [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:63](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L63) |
| `reservation.status` | [`ReservationStatus`](../../type-definitions/enumerations/ReservationStatus.md) | - | [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:64](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L64) |
| `reservation.source?` | `string` \| `null` | - | [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:65](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L65) |
| `reservation.notes?` | `string` \| `null` | - | [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:66](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L66) |
| `reservation.isVip` | `boolean` | - | [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:67](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L67) |
| `reservation.specialRequests?` | `string` \| `null` | - | [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:68](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L68) |
| `reservation.externalRef?` | \| \{ `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); `externalId`: `string`; `url?`: `string` \| `null`; `syncedAt?`: `number` \| `null`; \} \| `null` | - | [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:69](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L69) |
| `reservation.metadata?` | `Record`\<`string`, `any`\> \| `null` | - | [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:70](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L70) |
| `reservation.seatedTabId` | `string` \| `null` | - | [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:71](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L71) |
| <a id="tab"></a> `tab` | \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `tableId`: `string` \| `null`; `tableNumber`: `string` \| `null`; `status`: `"open"`; `serviceMode`: `"dine_in"`; `guestCount`: `number` \| `null`; `serverId`: `string` \| `null`; `reservationId`: `string` \| `null`; `openedAt`: `number`; \} | `SeatedTabSchema` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:48](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L48) |
| `tab.id` | `string` | - | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/base.schema.ts#L8) |
| `tab.createdAt?` | `number` | - | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/base.schema.ts#L9) |
| `tab.updatedAt?` | `number` | - | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/base.schema.ts#L10) |
| `tab.tableId` | `string` \| `null` | - | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:36](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L36) |
| `tab.tableNumber` | `string` \| `null` | - | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:37](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L37) |
| `tab.status` | `"open"` | - | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:38](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L38) |
| `tab.serviceMode` | `"dine_in"` | - | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:39](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L39) |
| `tab.guestCount` | `number` \| `null` | - | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:40](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L40) |
| `tab.serverId` | `string` \| `null` | - | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:41](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L41) |
| `tab.reservationId` | `string` \| `null` | - | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:42](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L42) |
| `tab.openedAt` | `number` | - | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:43](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L43) |
| <a id="tableplacementids"></a> `tablePlacementIds` | `string`[] | - | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:49](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L49) |
