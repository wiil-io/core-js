[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / FloorView

# Type Alias: FloorView

```ts
type FloorView = {
  locationId: string;
  floorPlanId: string;
  tableHoldMinutes: number;
  waitlistEnabled: boolean;
  sections: {
     sectionId: string;
     name: string;
     color: string | null;
     isActive: boolean;
     tables: {
        tablePlacementId: string;
        number: string;
        sectionId: string;
        minParty: number;
        maxParty: number;
        combinableWith: string[];
        serverSectionId: string | null;
        state: FloorTableState;
        hold:   | {
           reservationId: string;
           partyName: string | null;
           partySize: number;
           at: number;
         }
           | null;
        tab:   | {
           tabId: string;
           guestCount: number | null;
           openedAt: number;
           serverId: string | null;
           reservationId: string | null;
         }
           | null;
        since: number | null;
        reason: string | null;
     }[];
  }[];
  arriving: {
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
  }[];
  waiting: {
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
  }[];
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:142](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L142)

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="locationid"></a> `locationId` | `string` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:111](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L111) |
| <a id="floorplanid"></a> `floorPlanId` | `string` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:112](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L112) |
| <a id="tableholdminutes"></a> `tableHoldMinutes` | `number` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:113](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L113) |
| <a id="waitlistenabled"></a> `waitlistEnabled` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:114](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L114) |
| <a id="sections"></a> `sections` | \{ `sectionId`: `string`; `name`: `string`; `color`: `string` \| `null`; `isActive`: `boolean`; `tables`: \{ `tablePlacementId`: `string`; `number`: `string`; `sectionId`: `string`; `minParty`: `number`; `maxParty`: `number`; `combinableWith`: `string`[]; `serverSectionId`: `string` \| `null`; `state`: [`FloorTableState`](../enumerations/FloorTableState.md); `hold`: \| \{ `reservationId`: `string`; `partyName`: `string` \| `null`; `partySize`: `number`; `at`: `number`; \} \| `null`; `tab`: \| \{ `tabId`: `string`; `guestCount`: `number` \| `null`; `openedAt`: `number`; `serverId`: `string` \| `null`; `reservationId`: `string` \| `null`; \} \| `null`; `since`: `number` \| `null`; `reason`: `string` \| `null`; \}[]; \}[] | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:115](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L115) |
| <a id="arriving"></a> `arriving` | \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `creationOrigin?`: \| [`WIIL`](../../type-definitions/enumerations/CatalogTransactionCreationOrigin.md#wiil) \| [`EXTERNAL`](../../type-definitions/enumerations/CatalogTransactionCreationOrigin.md#external) \| [`UNKNOWN`](../../type-definitions/enumerations/CatalogTransactionCreationOrigin.md#unknown); `paymentLinkRequested`: `boolean`; `locationId?`: `string` \| `null`; `channelId?`: `string` \| `null`; `resourceId`: `string`; `customerId`: `string`; `floorPlanId?`: `string` \| `null`; `floorPlanSectionId?`: `string` \| `null`; `personsNumber`: `number`; `partyName?`: `string` \| `null`; `time`: `number`; `duration`: `number`; `pricing?`: \{ `subtotalBeforeTax?`: `number`; `subtotal`: `number`; `appliedPricingRules`: \{ `pricingRuleId?`: `string`; `discountRuleId?`: `string`; `code?`: `string`; `externalPricingRuleId?`: `string`; `name`: `string`; `applyLevel`: [`PricingRuleApplyLevel`](../../type-definitions/enumerations/PricingRuleApplyLevel.md); `adjustmentType`: [`PricingRuleAdjustmentType`](../../type-definitions/enumerations/PricingRuleAdjustmentType.md); `adjustmentValue`: `number`; `baseAmount`: `number`; `adjustedAmount`: `number`; `deltaAmount`: `number`; `appliedAt?`: `number`; \}[]; `totalPricingAdjustmentAmount`: `number`; `subtotalAfterPricingRules?`: `number`; `appliedDiscounts`: \{ `discountRuleId?`: `string`; `customerGroupId?`: `string`; `externalDiscountId?`: `string`; `name`: `string`; `code?`: `string`; `scope`: [`DiscountScope`](../../type-definitions/enumerations/DiscountScope.md); `type`: [`DiscountType`](../../type-definitions/enumerations/DiscountType.md); `value`: `number`; `discountableAmount`: `number`; `discountAmount`: `number`; `lineIndex?`: `number`; `quantity?`: `number`; `productId?`: `string`; `menuItemId?`: `string`; `variantId?`: `string`; `isStacked`: `boolean`; \}[]; `totalDiscountAmount`: `number`; `subtotalAfterDiscount?`: `number`; `appliedTaxes`: \{ `taxRuleId?`: `string`; `externalTaxId?`: `string`; `productId?`: `string`; `menuItemId?`: `string`; `businessServiceId?`: `string`; `resourceId?`: `string`; `membershipPlanId?`: `string`; `variantId?`: `string`; `name`: `string`; `scope`: [`TaxScope`](../../type-definitions/enumerations/TaxScope.md); `rateType`: [`TaxRateType`](../../type-definitions/enumerations/TaxRateType.md); `rateValue`: `number`; `taxableAmount`: `number`; `taxAmount`: `number`; `isInclusive`: `boolean`; \}[]; `totalTaxAmount`: `number`; `tax`: `number`; `tip`: `number`; `shippingAmount`: `number`; `discount`: `number`; `subtotalAfterTax?`: `number`; `total`: `number`; `currency`: `string`; \}; `paymentStatus`: [`PaymentStatus`](../../type-definitions/enumerations/PaymentStatus.md); `status`: [`ReservationStatus`](../../type-definitions/enumerations/ReservationStatus.md); `source?`: `string` \| `null`; `notes?`: `string` \| `null`; `isVip`: `boolean`; `specialRequests?`: `string` \| `null`; `externalRef?`: \| \{ `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); `externalId`: `string`; `url?`: `string` \| `null`; `syncedAt?`: `number` \| `null`; \} \| `null`; `metadata?`: `Record`\<`string`, `any`\> \| `null`; `seatedTabId`: `string` \| `null`; \}[] | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:116](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L116) |
| <a id="waiting"></a> `waiting` | \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `creationOrigin?`: \| [`WIIL`](../../type-definitions/enumerations/CatalogTransactionCreationOrigin.md#wiil) \| [`EXTERNAL`](../../type-definitions/enumerations/CatalogTransactionCreationOrigin.md#external) \| [`UNKNOWN`](../../type-definitions/enumerations/CatalogTransactionCreationOrigin.md#unknown); `paymentLinkRequested`: `boolean`; `locationId?`: `string` \| `null`; `channelId?`: `string` \| `null`; `resourceId`: `string`; `customerId`: `string`; `floorPlanId?`: `string` \| `null`; `floorPlanSectionId?`: `string` \| `null`; `personsNumber`: `number`; `partyName?`: `string` \| `null`; `time`: `number`; `duration`: `number`; `pricing?`: \{ `subtotalBeforeTax?`: `number`; `subtotal`: `number`; `appliedPricingRules`: \{ `pricingRuleId?`: `string`; `discountRuleId?`: `string`; `code?`: `string`; `externalPricingRuleId?`: `string`; `name`: `string`; `applyLevel`: [`PricingRuleApplyLevel`](../../type-definitions/enumerations/PricingRuleApplyLevel.md); `adjustmentType`: [`PricingRuleAdjustmentType`](../../type-definitions/enumerations/PricingRuleAdjustmentType.md); `adjustmentValue`: `number`; `baseAmount`: `number`; `adjustedAmount`: `number`; `deltaAmount`: `number`; `appliedAt?`: `number`; \}[]; `totalPricingAdjustmentAmount`: `number`; `subtotalAfterPricingRules?`: `number`; `appliedDiscounts`: \{ `discountRuleId?`: `string`; `customerGroupId?`: `string`; `externalDiscountId?`: `string`; `name`: `string`; `code?`: `string`; `scope`: [`DiscountScope`](../../type-definitions/enumerations/DiscountScope.md); `type`: [`DiscountType`](../../type-definitions/enumerations/DiscountType.md); `value`: `number`; `discountableAmount`: `number`; `discountAmount`: `number`; `lineIndex?`: `number`; `quantity?`: `number`; `productId?`: `string`; `menuItemId?`: `string`; `variantId?`: `string`; `isStacked`: `boolean`; \}[]; `totalDiscountAmount`: `number`; `subtotalAfterDiscount?`: `number`; `appliedTaxes`: \{ `taxRuleId?`: `string`; `externalTaxId?`: `string`; `productId?`: `string`; `menuItemId?`: `string`; `businessServiceId?`: `string`; `resourceId?`: `string`; `membershipPlanId?`: `string`; `variantId?`: `string`; `name`: `string`; `scope`: [`TaxScope`](../../type-definitions/enumerations/TaxScope.md); `rateType`: [`TaxRateType`](../../type-definitions/enumerations/TaxRateType.md); `rateValue`: `number`; `taxableAmount`: `number`; `taxAmount`: `number`; `isInclusive`: `boolean`; \}[]; `totalTaxAmount`: `number`; `tax`: `number`; `tip`: `number`; `shippingAmount`: `number`; `discount`: `number`; `subtotalAfterTax?`: `number`; `total`: `number`; `currency`: `string`; \}; `paymentStatus`: [`PaymentStatus`](../../type-definitions/enumerations/PaymentStatus.md); `status`: [`ReservationStatus`](../../type-definitions/enumerations/ReservationStatus.md); `source?`: `string` \| `null`; `notes?`: `string` \| `null`; `isVip`: `boolean`; `specialRequests?`: `string` \| `null`; `externalRef?`: \| \{ `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); `externalId`: `string`; `url?`: `string` \| `null`; `syncedAt?`: `number` \| `null`; \} \| `null`; `metadata?`: `Record`\<`string`, `any`\> \| `null`; `seatedTabId`: `string` \| `null`; \}[] | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:117](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L117) |
