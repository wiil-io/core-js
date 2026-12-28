[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ProductOrder

# Type Alias: ProductOrder

```ts
type ProductOrder = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  creationOrigin?:   | WIIL
     | EXTERNAL
     | UNKNOWN;
  paymentLinkRequested: boolean;
  locationId?: string | null;
  channelId?: string | null;
  terminalId: string | null;
  operatorId: string | null;
  orderNumber: string | null;
  status: OrderStatus;
  items: {
     productId: string;
     variantId: string;
     productSetId?: string | null;
     itemName: string;
     sku: string | null;
     quantity: number;
     unitPrice: number;
     totalPrice: number;
     requiresAmount: boolean;
     priceEntryId: string | null;
     warrantyInfo: string | null;
     status: OrderStatus;
     notes: string | null;
     metadata?: Record<string, any> | null;
     id: string;
     productOrderId: string;
  }[];
  priceListId: string | null;
  customerId: string;
  customer?:   | {
     customerId?: string;
     name: string;
     phone?: string;
     email?: string;
     address?: {
        street: string;
        street2?: string | null;
        city: string;
        state: string;
        postalCode: string;
        country: string;
        deliveryInstructions?: string;
        coordinates?:   | {
           latitude: number;
           longitude: number;
         }
           | null;
     };
   }
     | null;
  pricing: {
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
  commercialTerms?:   | {
     customerGroupId: string | null;
     paymentTerms: PaymentTerms;
     paymentDueAt: number;
     currency: string;
     creditLimit: number | null;
     shippingAmountBeforeWaiver: number;
   }
     | null;
  paymentStatus: PaymentStatus;
  paymentMethod: string | null;
  paymentReference: string | null;
  amountPaid?: number | null;
  billingAddress?:   | {
     street: string;
     street2?: string | null;
     city: string;
     state: string;
     postalCode: string;
     country: string;
     deliveryInstructions?: string;
     coordinates?:   | {
        latitude: number;
        longitude: number;
      }
        | null;
   }
     | null;
  orderDate: number;
  requestedDeliveryDate: number | null;
  shippedDate: number | null;
  shippingAddress?:   | {
     street: string;
     street2?: string | null;
     city: string;
     state: string;
     postalCode: string;
     country: string;
     deliveryInstructions?: string;
     coordinates?:   | {
        latitude: number;
        longitude: number;
      }
        | null;
   }
     | null;
  shippingAddressId?: string | null;
  deliveredDate: number | null;
  shippingMethod: string | null;
  trackingNumber: string | null;
  shippingCarrier: string | null;
  shippingQuoteId: string | null;
  externalRef?:   | {
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
     externalId: string;
     url?: string | null;
     syncedAt?: number | null;
   }
     | null;
  cancelReason: string | null;
  notes: string | null;
  serviceConversationConfigId: string | null;
  metadata?: Record<string, any> | null;
};
```

Defined in: [src/core/business-mgt/product-management/product-order.schema.ts:266](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L266)

Product order schema - for retail/product sales.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/base.schema.ts#L10) |
| <a id="creationorigin"></a> `creationOrigin?` | \| [`WIIL`](../../type-definitions/enumerations/CatalogTransactionCreationOrigin.md#wiil) \| [`EXTERNAL`](../../type-definitions/enumerations/CatalogTransactionCreationOrigin.md#external) \| [`UNKNOWN`](../../type-definitions/enumerations/CatalogTransactionCreationOrigin.md#unknown) | [src/core/business-mgt/product-management/product-order.schema.ts:150](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L150) |
| <a id="paymentlinkrequested"></a> `paymentLinkRequested` | `boolean` | [src/core/business-mgt/product-management/product-order.schema.ts:151](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L151) |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:152](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L152) |
| <a id="channelid"></a> `channelId?` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:153](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L153) |
| <a id="terminalid"></a> `terminalId` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:154](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L154) |
| <a id="operatorid"></a> `operatorId` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:155](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L155) |
| <a id="ordernumber"></a> `orderNumber` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:156](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L156) |
| <a id="status"></a> `status` | [`OrderStatus`](../../type-definitions/enumerations/OrderStatus.md) | [src/core/business-mgt/product-management/product-order.schema.ts:157](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L157) |
| <a id="items"></a> `items` | \{ `productId`: `string`; `variantId`: `string`; `productSetId?`: `string` \| `null`; `itemName`: `string`; `sku`: `string` \| `null`; `quantity`: `number`; `unitPrice`: `number`; `totalPrice`: `number`; `requiresAmount`: `boolean`; `priceEntryId`: `string` \| `null`; `warrantyInfo`: `string` \| `null`; `status`: [`OrderStatus`](../../type-definitions/enumerations/OrderStatus.md); `notes`: `string` \| `null`; `metadata?`: `Record`\<`string`, `any`\> \| `null`; `id`: `string`; `productOrderId`: `string`; \}[] | [src/core/business-mgt/product-management/product-order.schema.ts:158](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L158) |
| <a id="pricelistid"></a> `priceListId` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:161](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L161) |
| <a id="customerid"></a> `customerId` | `string` | [src/core/business-mgt/product-management/product-order.schema.ts:163](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L163) |
| <a id="customer"></a> `customer?` | \| \{ `customerId?`: `string`; `name`: `string`; `phone?`: `string`; `email?`: `string`; `address?`: \{ `street`: `string`; `street2?`: `string` \| `null`; `city`: `string`; `state`: `string`; `postalCode`: `string`; `country`: `string`; `deliveryInstructions?`: `string`; `coordinates?`: \| \{ `latitude`: `number`; `longitude`: `number`; \} \| `null`; \}; \} \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:164](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L164) |
| <a id="pricing"></a> `pricing` | \{ `subtotalBeforeTax?`: `number`; `subtotal`: `number`; `appliedPricingRules`: \{ `pricingRuleId?`: `string`; `discountRuleId?`: `string`; `code?`: `string`; `externalPricingRuleId?`: `string`; `name`: `string`; `applyLevel`: [`PricingRuleApplyLevel`](../../type-definitions/enumerations/PricingRuleApplyLevel.md); `adjustmentType`: [`PricingRuleAdjustmentType`](../../type-definitions/enumerations/PricingRuleAdjustmentType.md); `adjustmentValue`: `number`; `baseAmount`: `number`; `adjustedAmount`: `number`; `deltaAmount`: `number`; `appliedAt?`: `number`; \}[]; `totalPricingAdjustmentAmount`: `number`; `subtotalAfterPricingRules?`: `number`; `appliedDiscounts`: \{ `discountRuleId?`: `string`; `customerGroupId?`: `string`; `externalDiscountId?`: `string`; `name`: `string`; `code?`: `string`; `scope`: [`DiscountScope`](../../type-definitions/enumerations/DiscountScope.md); `type`: [`DiscountType`](../../type-definitions/enumerations/DiscountType.md); `value`: `number`; `discountableAmount`: `number`; `discountAmount`: `number`; `lineIndex?`: `number`; `quantity?`: `number`; `productId?`: `string`; `menuItemId?`: `string`; `variantId?`: `string`; `isStacked`: `boolean`; \}[]; `totalDiscountAmount`: `number`; `subtotalAfterDiscount?`: `number`; `appliedTaxes`: \{ `taxRuleId?`: `string`; `externalTaxId?`: `string`; `productId?`: `string`; `menuItemId?`: `string`; `businessServiceId?`: `string`; `resourceId?`: `string`; `membershipPlanId?`: `string`; `variantId?`: `string`; `name`: `string`; `scope`: [`TaxScope`](../../type-definitions/enumerations/TaxScope.md); `rateType`: [`TaxRateType`](../../type-definitions/enumerations/TaxRateType.md); `rateValue`: `number`; `taxableAmount`: `number`; `taxAmount`: `number`; `isInclusive`: `boolean`; \}[]; `totalTaxAmount`: `number`; `tax`: `number`; `tip`: `number`; `shippingAmount`: `number`; `discount`: `number`; `subtotalAfterTax?`: `number`; `total`: `number`; `currency`: `string`; \} | [src/core/business-mgt/product-management/product-order.schema.ts:165](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L165) |
| `pricing.subtotalBeforeTax?` | `number` | [src/core/business-mgt/order.schema.ts:207](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L207) |
| `pricing.subtotal` | `number` | [src/core/business-mgt/order.schema.ts:208](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L208) |
| `pricing.appliedPricingRules` | \{ `pricingRuleId?`: `string`; `discountRuleId?`: `string`; `code?`: `string`; `externalPricingRuleId?`: `string`; `name`: `string`; `applyLevel`: [`PricingRuleApplyLevel`](../../type-definitions/enumerations/PricingRuleApplyLevel.md); `adjustmentType`: [`PricingRuleAdjustmentType`](../../type-definitions/enumerations/PricingRuleAdjustmentType.md); `adjustmentValue`: `number`; `baseAmount`: `number`; `adjustedAmount`: `number`; `deltaAmount`: `number`; `appliedAt?`: `number`; \}[] | [src/core/business-mgt/order.schema.ts:209](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L209) |
| `pricing.totalPricingAdjustmentAmount` | `number` | [src/core/business-mgt/order.schema.ts:210](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L210) |
| `pricing.subtotalAfterPricingRules?` | `number` | [src/core/business-mgt/order.schema.ts:211](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L211) |
| `pricing.appliedDiscounts` | \{ `discountRuleId?`: `string`; `customerGroupId?`: `string`; `externalDiscountId?`: `string`; `name`: `string`; `code?`: `string`; `scope`: [`DiscountScope`](../../type-definitions/enumerations/DiscountScope.md); `type`: [`DiscountType`](../../type-definitions/enumerations/DiscountType.md); `value`: `number`; `discountableAmount`: `number`; `discountAmount`: `number`; `lineIndex?`: `number`; `quantity?`: `number`; `productId?`: `string`; `menuItemId?`: `string`; `variantId?`: `string`; `isStacked`: `boolean`; \}[] | [src/core/business-mgt/order.schema.ts:212](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L212) |
| `pricing.totalDiscountAmount` | `number` | [src/core/business-mgt/order.schema.ts:213](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L213) |
| `pricing.subtotalAfterDiscount?` | `number` | [src/core/business-mgt/order.schema.ts:214](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L214) |
| `pricing.appliedTaxes` | \{ `taxRuleId?`: `string`; `externalTaxId?`: `string`; `productId?`: `string`; `menuItemId?`: `string`; `businessServiceId?`: `string`; `resourceId?`: `string`; `membershipPlanId?`: `string`; `variantId?`: `string`; `name`: `string`; `scope`: [`TaxScope`](../../type-definitions/enumerations/TaxScope.md); `rateType`: [`TaxRateType`](../../type-definitions/enumerations/TaxRateType.md); `rateValue`: `number`; `taxableAmount`: `number`; `taxAmount`: `number`; `isInclusive`: `boolean`; \}[] | [src/core/business-mgt/order.schema.ts:215](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L215) |
| `pricing.totalTaxAmount` | `number` | [src/core/business-mgt/order.schema.ts:216](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L216) |
| `pricing.tax` | `number` | [src/core/business-mgt/order.schema.ts:217](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L217) |
| `pricing.tip` | `number` | [src/core/business-mgt/order.schema.ts:218](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L218) |
| `pricing.shippingAmount` | `number` | [src/core/business-mgt/order.schema.ts:219](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L219) |
| `pricing.discount` | `number` | [src/core/business-mgt/order.schema.ts:220](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L220) |
| `pricing.subtotalAfterTax?` | `number` | [src/core/business-mgt/order.schema.ts:221](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L221) |
| `pricing.total` | `number` | [src/core/business-mgt/order.schema.ts:222](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L222) |
| `pricing.currency` | `string` | [src/core/business-mgt/order.schema.ts:223](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/order.schema.ts#L223) |
| <a id="commercialterms"></a> `commercialTerms?` | \| \{ `customerGroupId`: `string` \| `null`; `paymentTerms`: [`PaymentTerms`](../enumerations/PaymentTerms.md); `paymentDueAt`: `number`; `currency`: `string`; `creditLimit`: `number` \| `null`; `shippingAmountBeforeWaiver`: `number`; \} \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:166](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L166) |
| <a id="paymentstatus"></a> `paymentStatus` | [`PaymentStatus`](../../type-definitions/enumerations/PaymentStatus.md) | [src/core/business-mgt/product-management/product-order.schema.ts:169](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L169) |
| <a id="paymentmethod"></a> `paymentMethod` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:170](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L170) |
| <a id="paymentreference"></a> `paymentReference` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:171](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L171) |
| <a id="amountpaid"></a> `amountPaid?` | `number` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:172](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L172) |
| <a id="billingaddress"></a> `billingAddress?` | \| \{ `street`: `string`; `street2?`: `string` \| `null`; `city`: `string`; `state`: `string`; `postalCode`: `string`; `country`: `string`; `deliveryInstructions?`: `string`; `coordinates?`: \| \{ `latitude`: `number`; `longitude`: `number`; \} \| `null`; \} \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:173](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L173) |
| <a id="orderdate"></a> `orderDate` | `number` | [src/core/business-mgt/product-management/product-order.schema.ts:176](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L176) |
| <a id="requesteddeliverydate"></a> `requestedDeliveryDate` | `number` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:177](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L177) |
| <a id="shippeddate"></a> `shippedDate` | `number` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:178](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L178) |
| <a id="shippingaddress"></a> `shippingAddress?` | \| \{ `street`: `string`; `street2?`: `string` \| `null`; `city`: `string`; `state`: `string`; `postalCode`: `string`; `country`: `string`; `deliveryInstructions?`: `string`; `coordinates?`: \| \{ `latitude`: `number`; `longitude`: `number`; \} \| `null`; \} \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:179](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L179) |
| <a id="shippingaddressid"></a> `shippingAddressId?` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:180](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L180) |
| <a id="delivereddate"></a> `deliveredDate` | `number` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:181](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L181) |
| <a id="shippingmethod"></a> `shippingMethod` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:184](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L184) |
| <a id="trackingnumber"></a> `trackingNumber` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:185](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L185) |
| <a id="shippingcarrier"></a> `shippingCarrier` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:186](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L186) |
| <a id="shippingquoteid"></a> `shippingQuoteId` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:187](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L187) |
| <a id="externalref"></a> `externalRef?` | \| \{ `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); `externalId`: `string`; `url?`: `string` \| `null`; `syncedAt?`: `number` \| `null`; \} \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:190](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L190) |
| <a id="cancelreason"></a> `cancelReason` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:191](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L191) |
| <a id="notes"></a> `notes` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:192](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L192) |
| <a id="serviceconversationconfigid"></a> `serviceConversationConfigId` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:193](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L193) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:194](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/product-management/product-order.schema.ts#L194) |
