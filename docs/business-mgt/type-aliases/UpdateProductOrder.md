[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateProductOrder

# Type Alias: UpdateProductOrder

```ts
type UpdateProductOrder = {
  locationId?: string | null;
  channelId?: string | null;
  terminalId?: string | null;
  operatorId?: string | null;
  status?:   | PENDING
     | CONFIRMED
     | PREPARING
     | READY
     | SHIPPED
     | OUT_FOR_DELIVERY
     | COMPLETED
     | CANCELLED
     | RETURNED;
  priceListId?: string | null;
  customerId?: string;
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
  paymentStatus?:   | NOT_REQUIRED
     | PENDING
     | PAID
     | PARTIAL
     | FAILED
     | REFUNDED;
  paymentMethod?: string | null;
  paymentReference?: string | null;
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
  orderDate?: number;
  requestedDeliveryDate?: number | null;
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
  shippingMethod?: string | null;
  trackingNumber?: string | null;
  shippingCarrier?: string | null;
  externalRef?:   | {
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
     externalId: string;
     url?: string | null;
     syncedAt?: number | null;
   }
     | null;
  notes?: string | null;
  metadata?: Record<string, any> | null;
  id: string;
  items?: (
     | {
     productId: string;
     variantId: string;
     productSetId?: string | null;
     itemName: string;
     sku?: string | null;
     quantity: number;
     unitPrice: number;
     totalPrice: number;
     priceEntryId?: string | null;
     warrantyInfo?: string | null;
     status?:   | PENDING
        | CONFIRMED
        | PREPARING
        | READY
        | SHIPPED
        | OUT_FOR_DELIVERY
        | COMPLETED
        | CANCELLED
        | RETURNED;
     notes?: string | null;
     metadata?: Record<string, any> | null;
   }
     | {
     productId: string;
     variantId: string;
     productSetId?: string | null;
     itemName: string;
     sku?: string | null;
     quantity: number;
     unitPrice: number;
     totalPrice: number;
     priceEntryId?: string | null;
     warrantyInfo?: string | null;
     status?:   | PENDING
        | CONFIRMED
        | PREPARING
        | READY
        | SHIPPED
        | OUT_FOR_DELIVERY
        | COMPLETED
        | CANCELLED
        | RETURNED;
     notes?: string | null;
     metadata?: Record<string, any> | null;
     id: string;
     productOrderId: string;
  })[];
  cancelReason?: string | null;
};
```

Defined in: [src/core/business-mgt/product-management/product-order.schema.ts:268](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/product-management/product-order.schema.ts#L268)

Schema for updating an existing product order.
All fields are optional except id. `paymentLinkRequested` is not accepted.
`items`, when sent, replaces the order's items: each entry is either an
existing item (with `id` and `productOrderId`) or a new item; server-owned
item fields are not accepted.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:152](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/product-management/product-order.schema.ts#L152) |
| <a id="channelid"></a> `channelId?` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:153](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/product-management/product-order.schema.ts#L153) |
| <a id="terminalid"></a> `terminalId?` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:154](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/product-management/product-order.schema.ts#L154) |
| <a id="operatorid"></a> `operatorId?` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:155](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/product-management/product-order.schema.ts#L155) |
| <a id="status"></a> `status?` | \| [`PENDING`](../../type-definitions/enumerations/OrderStatus.md#pending) \| [`CONFIRMED`](../../type-definitions/enumerations/OrderStatus.md#confirmed) \| [`PREPARING`](../../type-definitions/enumerations/OrderStatus.md#preparing) \| [`READY`](../../type-definitions/enumerations/OrderStatus.md#ready) \| [`SHIPPED`](../../type-definitions/enumerations/OrderStatus.md#shipped) \| [`OUT_FOR_DELIVERY`](../../type-definitions/enumerations/OrderStatus.md#out_for_delivery) \| [`COMPLETED`](../../type-definitions/enumerations/OrderStatus.md#completed) \| [`CANCELLED`](../../type-definitions/enumerations/OrderStatus.md#cancelled) \| [`RETURNED`](../../type-definitions/enumerations/OrderStatus.md#returned) | [src/core/business-mgt/product-management/product-order.schema.ts:157](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/product-management/product-order.schema.ts#L157) |
| <a id="pricelistid"></a> `priceListId?` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:161](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/product-management/product-order.schema.ts#L161) |
| <a id="customerid"></a> `customerId?` | `string` | [src/core/business-mgt/product-management/product-order.schema.ts:163](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/product-management/product-order.schema.ts#L163) |
| <a id="pricing"></a> `pricing?` | \{ `subtotalBeforeTax?`: `number`; `subtotal`: `number`; `appliedPricingRules?`: \{ `pricingRuleId?`: `string`; `discountRuleId?`: `string`; `code?`: `string`; `externalPricingRuleId?`: `string`; `name`: `string`; `applyLevel?`: \| [`ITEM`](../../type-definitions/enumerations/PricingRuleApplyLevel.md#item) \| [`ORDER`](../../type-definitions/enumerations/PricingRuleApplyLevel.md#order); `adjustmentType`: [`PricingRuleAdjustmentType`](../../type-definitions/enumerations/PricingRuleAdjustmentType.md); `adjustmentValue`: `number`; `baseAmount`: `number`; `adjustedAmount`: `number`; `deltaAmount`: `number`; `appliedAt?`: `number`; \}[]; `totalPricingAdjustmentAmount?`: `number`; `subtotalAfterPricingRules?`: `number`; `appliedDiscounts?`: \{ `discountRuleId?`: `string`; `customerGroupId?`: `string`; `externalDiscountId?`: `string`; `name`: `string`; `code?`: `string`; `scope?`: \| [`ORDER`](../../type-definitions/enumerations/DiscountScope.md#order) \| [`ITEM`](../../type-definitions/enumerations/DiscountScope.md#item) \| [`SHIPPING`](../../type-definitions/enumerations/DiscountScope.md#shipping) \| [`SET`](../../type-definitions/enumerations/DiscountScope.md#set); `type`: [`DiscountType`](../../type-definitions/enumerations/DiscountType.md); `value`: `number`; `discountableAmount`: `number`; `discountAmount`: `number`; `lineIndex?`: `number`; `quantity?`: `number`; `productId?`: `string`; `menuItemId?`: `string`; `variantId?`: `string`; `isStacked?`: `boolean`; \}[]; `totalDiscountAmount?`: `number`; `subtotalAfterDiscount?`: `number`; `appliedTaxes?`: \{ `taxRuleId?`: `string`; `externalTaxId?`: `string`; `productId?`: `string`; `menuItemId?`: `string`; `businessServiceId?`: `string`; `resourceId?`: `string`; `membershipPlanId?`: `string`; `variantId?`: `string`; `name`: `string`; `scope?`: \| [`ORDER`](../../type-definitions/enumerations/TaxScope.md#order) \| [`ITEM`](../../type-definitions/enumerations/TaxScope.md#item) \| [`SERVICE`](../../type-definitions/enumerations/TaxScope.md#service) \| [`DELIVERY`](../../type-definitions/enumerations/TaxScope.md#delivery); `rateType`: [`TaxRateType`](../../type-definitions/enumerations/TaxRateType.md); `rateValue`: `number`; `taxableAmount`: `number`; `taxAmount`: `number`; `isInclusive?`: `boolean`; \}[]; `totalTaxAmount?`: `number`; `tax?`: `number`; `tip?`: `number`; `shippingAmount?`: `number`; `discount?`: `number`; `subtotalAfterTax?`: `number`; `total`: `number`; `currency?`: `string`; \} | [src/core/business-mgt/product-management/product-order.schema.ts:165](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/product-management/product-order.schema.ts#L165) |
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
| <a id="paymentstatus"></a> `paymentStatus?` | \| [`NOT_REQUIRED`](../../type-definitions/enumerations/PaymentStatus.md#not_required) \| [`PENDING`](../../type-definitions/enumerations/PaymentStatus.md#pending) \| [`PAID`](../../type-definitions/enumerations/PaymentStatus.md#paid) \| [`PARTIAL`](../../type-definitions/enumerations/PaymentStatus.md#partial) \| [`FAILED`](../../type-definitions/enumerations/PaymentStatus.md#failed) \| [`REFUNDED`](../../type-definitions/enumerations/PaymentStatus.md#refunded) | [src/core/business-mgt/product-management/product-order.schema.ts:169](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/product-management/product-order.schema.ts#L169) |
| <a id="paymentmethod"></a> `paymentMethod?` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:170](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/product-management/product-order.schema.ts#L170) |
| <a id="paymentreference"></a> `paymentReference?` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:171](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/product-management/product-order.schema.ts#L171) |
| <a id="billingaddress"></a> `billingAddress?` | \| \{ `street`: `string`; `street2?`: `string` \| `null`; `city`: `string`; `state`: `string`; `postalCode`: `string`; `country`: `string`; `deliveryInstructions?`: `string`; `coordinates?`: \| \{ `latitude`: `number`; `longitude`: `number`; \} \| `null`; \} \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:173](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/product-management/product-order.schema.ts#L173) |
| <a id="orderdate"></a> `orderDate?` | `number` | [src/core/business-mgt/product-management/product-order.schema.ts:176](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/product-management/product-order.schema.ts#L176) |
| <a id="requesteddeliverydate"></a> `requestedDeliveryDate?` | `number` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:177](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/product-management/product-order.schema.ts#L177) |
| <a id="shippingaddress"></a> `shippingAddress?` | \| \{ `street`: `string`; `street2?`: `string` \| `null`; `city`: `string`; `state`: `string`; `postalCode`: `string`; `country`: `string`; `deliveryInstructions?`: `string`; `coordinates?`: \| \{ `latitude`: `number`; `longitude`: `number`; \} \| `null`; \} \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:179](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/product-management/product-order.schema.ts#L179) |
| <a id="shippingaddressid"></a> `shippingAddressId?` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:180](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/product-management/product-order.schema.ts#L180) |
| <a id="shippingmethod"></a> `shippingMethod?` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:184](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/product-management/product-order.schema.ts#L184) |
| <a id="trackingnumber"></a> `trackingNumber?` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:185](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/product-management/product-order.schema.ts#L185) |
| <a id="shippingcarrier"></a> `shippingCarrier?` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:186](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/product-management/product-order.schema.ts#L186) |
| <a id="externalref"></a> `externalRef?` | \| \{ `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); `externalId`: `string`; `url?`: `string` \| `null`; `syncedAt?`: `number` \| `null`; \} \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:190](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/product-management/product-order.schema.ts#L190) |
| <a id="notes"></a> `notes?` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:192](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/product-management/product-order.schema.ts#L192) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:194](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/product-management/product-order.schema.ts#L194) |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/product-management/product-order.schema.ts:237](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/product-management/product-order.schema.ts#L237) |
| <a id="items"></a> `items?` | ( \| \{ `productId`: `string`; `variantId`: `string`; `productSetId?`: `string` \| `null`; `itemName`: `string`; `sku?`: `string` \| `null`; `quantity`: `number`; `unitPrice`: `number`; `totalPrice`: `number`; `priceEntryId?`: `string` \| `null`; `warrantyInfo?`: `string` \| `null`; `status?`: \| [`PENDING`](../../type-definitions/enumerations/OrderStatus.md#pending) \| [`CONFIRMED`](../../type-definitions/enumerations/OrderStatus.md#confirmed) \| [`PREPARING`](../../type-definitions/enumerations/OrderStatus.md#preparing) \| [`READY`](../../type-definitions/enumerations/OrderStatus.md#ready) \| [`SHIPPED`](../../type-definitions/enumerations/OrderStatus.md#shipped) \| [`OUT_FOR_DELIVERY`](../../type-definitions/enumerations/OrderStatus.md#out_for_delivery) \| [`COMPLETED`](../../type-definitions/enumerations/OrderStatus.md#completed) \| [`CANCELLED`](../../type-definitions/enumerations/OrderStatus.md#cancelled) \| [`RETURNED`](../../type-definitions/enumerations/OrderStatus.md#returned); `notes?`: `string` \| `null`; `metadata?`: `Record`\<`string`, `any`\> \| `null`; \} \| \{ `productId`: `string`; `variantId`: `string`; `productSetId?`: `string` \| `null`; `itemName`: `string`; `sku?`: `string` \| `null`; `quantity`: `number`; `unitPrice`: `number`; `totalPrice`: `number`; `priceEntryId?`: `string` \| `null`; `warrantyInfo?`: `string` \| `null`; `status?`: \| [`PENDING`](../../type-definitions/enumerations/OrderStatus.md#pending) \| [`CONFIRMED`](../../type-definitions/enumerations/OrderStatus.md#confirmed) \| [`PREPARING`](../../type-definitions/enumerations/OrderStatus.md#preparing) \| [`READY`](../../type-definitions/enumerations/OrderStatus.md#ready) \| [`SHIPPED`](../../type-definitions/enumerations/OrderStatus.md#shipped) \| [`OUT_FOR_DELIVERY`](../../type-definitions/enumerations/OrderStatus.md#out_for_delivery) \| [`COMPLETED`](../../type-definitions/enumerations/OrderStatus.md#completed) \| [`CANCELLED`](../../type-definitions/enumerations/OrderStatus.md#cancelled) \| [`RETURNED`](../../type-definitions/enumerations/OrderStatus.md#returned); `notes?`: `string` \| `null`; `metadata?`: `Record`\<`string`, `any`\> \| `null`; `id`: `string`; `productOrderId`: `string`; \})[] | [src/core/business-mgt/product-management/product-order.schema.ts:238](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/product-management/product-order.schema.ts#L238) |
| <a id="cancelreason"></a> `cancelReason?` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:242](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/product-management/product-order.schema.ts#L242) |
