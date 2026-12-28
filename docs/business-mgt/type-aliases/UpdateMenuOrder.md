[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateMenuOrder

# Type Alias: UpdateMenuOrder

```ts
type UpdateMenuOrder = {
  locationId?: string | null;
  channelId?: string | null;
  terminalId?: string | null;
  operatorId?: string | null;
  type?:   | DINE_IN
     | TAKEOUT
     | DELIVERY
     | ROOM_SERVICE;
  status?:   | PENDING
     | CONFIRMED
     | PREPARING
     | READY
     | SHIPPED
     | OUT_FOR_DELIVERY
     | COMPLETED
     | CANCELLED
     | RETURNED;
  customerId?: string;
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
  orderDate?: number;
  requestedTime?: number | null;
  estimatedReadyTime?: number | null;
  specialInstructions?: string | null;
  allergies?: string[] | null;
  tableNumber?: string | null;
  externalRef?:   | {
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
     externalId: string;
     url?: string | null;
     syncedAt?: number | null;
   }
     | null;
  notes?: string | null;
  deliveryAddress?:   | {
     street: string;
     street2?: string | null;
     city?: string | null;
     state?: string | null;
     postalCode?: string | null;
     country?: string | null;
     deliveryInstructions?: string | null;
     coordinates?:   | {
        latitude: number;
        longitude: number;
      }
        | null;
   }
     | null;
  shippingAddressId?: string | null;
  tip?: number | null;
  metadata?: Record<string, any> | null;
  cancelReason?: string | null;
  id: string;
  items?: {
     menuItemId: string;
     variantId: string;
     menuSetId?: string | null;
     itemName: string;
     quantity: number;
     unitPrice: number;
     totalPrice: number;
     specialInstructions?: string | null;
     customizations?:   | {
        name: string;
        value: string;
        additionalCost?: number;
      }[]
        | null;
     modifiers?:   | {
        modifierGroupId?: string;
        modifierOptionId?: string;
        externalModifierGroupId?: string;
        externalModifierOptionId?: string;
        groupName: string;
        optionName: string;
        quantity?: number;
        priceDelta?: number;
      }[]
        | null;
     status?:   | PENDING
        | CONFIRMED
        | PREPARING
        | READY
        | SHIPPED
        | OUT_FOR_DELIVERY
        | COMPLETED
        | CANCELLED
        | RETURNED;
     preparationTime?: number | null;
     notes?: string | null;
     id?: string;
  }[];
};
```

Defined in: [src/core/business-mgt/menu-management/menu.order.schema.ts:321](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L321)

Schema for updating an existing menu order.
All fields are optional except id; omitted fields are left unchanged.
`paymentLinkRequested` applies only when an order is created and is not accepted here.
When `items` is given it is the order's full line list: a line with an `id` changes that line,
a line without one is added, and lines not listed are removed.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:190](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L190) |
| <a id="channelid"></a> `channelId?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:191](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L191) |
| <a id="terminalid"></a> `terminalId?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:192](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L192) |
| <a id="operatorid"></a> `operatorId?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:193](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L193) |
| <a id="type"></a> `type?` | \| [`DINE_IN`](../../type-definitions/enumerations/MenuOrderType.md#dine_in) \| [`TAKEOUT`](../../type-definitions/enumerations/MenuOrderType.md#takeout) \| [`DELIVERY`](../../type-definitions/enumerations/MenuOrderType.md#delivery) \| [`ROOM_SERVICE`](../../type-definitions/enumerations/MenuOrderType.md#room_service) | [src/core/business-mgt/menu-management/menu.order.schema.ts:196](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L196) |
| <a id="status"></a> `status?` | \| [`PENDING`](../../type-definitions/enumerations/OrderStatus.md#pending) \| [`CONFIRMED`](../../type-definitions/enumerations/OrderStatus.md#confirmed) \| [`PREPARING`](../../type-definitions/enumerations/OrderStatus.md#preparing) \| [`READY`](../../type-definitions/enumerations/OrderStatus.md#ready) \| [`SHIPPED`](../../type-definitions/enumerations/OrderStatus.md#shipped) \| [`OUT_FOR_DELIVERY`](../../type-definitions/enumerations/OrderStatus.md#out_for_delivery) \| [`COMPLETED`](../../type-definitions/enumerations/OrderStatus.md#completed) \| [`CANCELLED`](../../type-definitions/enumerations/OrderStatus.md#cancelled) \| [`RETURNED`](../../type-definitions/enumerations/OrderStatus.md#returned) | [src/core/business-mgt/menu-management/menu.order.schema.ts:197](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L197) |
| <a id="customerid"></a> `customerId?` | `string` | [src/core/business-mgt/menu-management/menu.order.schema.ts:199](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L199) |
| <a id="customer"></a> `customer?` | \| \{ `customerId?`: `string`; `name`: `string`; `phone?`: `string`; `email?`: `string`; `address?`: \{ `street`: `string`; `street2?`: `string` \| `null`; `city`: `string`; `state`: `string`; `postalCode`: `string`; `country`: `string`; `deliveryInstructions?`: `string`; `coordinates?`: \| \{ `latitude`: `number`; `longitude`: `number`; \} \| `null`; \}; \} \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:200](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L200) |
| <a id="pricing"></a> `pricing?` | \{ `subtotalBeforeTax?`: `number`; `subtotal`: `number`; `appliedPricingRules?`: \{ `pricingRuleId?`: `string`; `discountRuleId?`: `string`; `code?`: `string`; `externalPricingRuleId?`: `string`; `name`: `string`; `applyLevel?`: \| [`ITEM`](../../type-definitions/enumerations/PricingRuleApplyLevel.md#item) \| [`ORDER`](../../type-definitions/enumerations/PricingRuleApplyLevel.md#order); `adjustmentType`: [`PricingRuleAdjustmentType`](../../type-definitions/enumerations/PricingRuleAdjustmentType.md); `adjustmentValue`: `number`; `baseAmount`: `number`; `adjustedAmount`: `number`; `deltaAmount`: `number`; `appliedAt?`: `number`; \}[]; `totalPricingAdjustmentAmount?`: `number`; `subtotalAfterPricingRules?`: `number`; `appliedDiscounts?`: \{ `discountRuleId?`: `string`; `customerGroupId?`: `string`; `externalDiscountId?`: `string`; `name`: `string`; `code?`: `string`; `scope?`: \| [`ORDER`](../../type-definitions/enumerations/DiscountScope.md#order) \| [`ITEM`](../../type-definitions/enumerations/DiscountScope.md#item) \| [`SHIPPING`](../../type-definitions/enumerations/DiscountScope.md#shipping) \| [`SET`](../../type-definitions/enumerations/DiscountScope.md#set); `type`: [`DiscountType`](../../type-definitions/enumerations/DiscountType.md); `value`: `number`; `discountableAmount`: `number`; `discountAmount`: `number`; `lineIndex?`: `number`; `quantity?`: `number`; `productId?`: `string`; `menuItemId?`: `string`; `variantId?`: `string`; `isStacked?`: `boolean`; \}[]; `totalDiscountAmount?`: `number`; `subtotalAfterDiscount?`: `number`; `appliedTaxes?`: \{ `taxRuleId?`: `string`; `externalTaxId?`: `string`; `productId?`: `string`; `menuItemId?`: `string`; `businessServiceId?`: `string`; `resourceId?`: `string`; `membershipPlanId?`: `string`; `variantId?`: `string`; `name`: `string`; `scope?`: \| [`ORDER`](../../type-definitions/enumerations/TaxScope.md#order) \| [`ITEM`](../../type-definitions/enumerations/TaxScope.md#item) \| [`SERVICE`](../../type-definitions/enumerations/TaxScope.md#service) \| [`DELIVERY`](../../type-definitions/enumerations/TaxScope.md#delivery); `rateType`: [`TaxRateType`](../../type-definitions/enumerations/TaxRateType.md); `rateValue`: `number`; `taxableAmount`: `number`; `taxAmount`: `number`; `isInclusive?`: `boolean`; \}[]; `totalTaxAmount?`: `number`; `tax?`: `number`; `tip?`: `number`; `shippingAmount?`: `number`; `discount?`: `number`; `subtotalAfterTax?`: `number`; `total`: `number`; `currency?`: `string`; \} | [src/core/business-mgt/menu-management/menu.order.schema.ts:201](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L201) |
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
| <a id="paymentstatus"></a> `paymentStatus?` | \| [`NOT_REQUIRED`](../../type-definitions/enumerations/PaymentStatus.md#not_required) \| [`PENDING`](../../type-definitions/enumerations/PaymentStatus.md#pending) \| [`PAID`](../../type-definitions/enumerations/PaymentStatus.md#paid) \| [`PARTIAL`](../../type-definitions/enumerations/PaymentStatus.md#partial) \| [`FAILED`](../../type-definitions/enumerations/PaymentStatus.md#failed) \| [`REFUNDED`](../../type-definitions/enumerations/PaymentStatus.md#refunded) | [src/core/business-mgt/menu-management/menu.order.schema.ts:204](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L204) |
| <a id="paymentmethod"></a> `paymentMethod?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:205](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L205) |
| <a id="paymentreference"></a> `paymentReference?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:206](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L206) |
| <a id="orderdate"></a> `orderDate?` | `number` | [src/core/business-mgt/menu-management/menu.order.schema.ts:210](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L210) |
| <a id="requestedtime"></a> `requestedTime?` | `number` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:211](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L211) |
| <a id="estimatedreadytime"></a> `estimatedReadyTime?` | `number` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:212](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L212) |
| <a id="specialinstructions"></a> `specialInstructions?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:217](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L217) |
| <a id="allergies"></a> `allergies?` | `string`[] \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:218](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L218) |
| <a id="tablenumber"></a> `tableNumber?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:219](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L219) |
| <a id="externalref"></a> `externalRef?` | \| \{ `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); `externalId`: `string`; `url?`: `string` \| `null`; `syncedAt?`: `number` \| `null`; \} \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:222](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L222) |
| <a id="notes"></a> `notes?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:224](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L224) |
| <a id="deliveryaddress"></a> `deliveryAddress?` | \| \{ `street`: `string`; `street2?`: `string` \| `null`; `city?`: `string` \| `null`; `state?`: `string` \| `null`; `postalCode?`: `string` \| `null`; `country?`: `string` \| `null`; `deliveryInstructions?`: `string` \| `null`; `coordinates?`: \| \{ `latitude`: `number`; `longitude`: `number`; \} \| `null`; \} \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:226](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L226) |
| <a id="shippingaddressid"></a> `shippingAddressId?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:227](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L227) |
| <a id="tip"></a> `tip?` | `number` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:230](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L230) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:231](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L231) |
| <a id="cancelreason"></a> `cancelReason?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:262](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L262) |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/menu-management/menu.order.schema.ts:276](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L276) |
| <a id="items"></a> `items?` | \{ `menuItemId`: `string`; `variantId`: `string`; `menuSetId?`: `string` \| `null`; `itemName`: `string`; `quantity`: `number`; `unitPrice`: `number`; `totalPrice`: `number`; `specialInstructions?`: `string` \| `null`; `customizations?`: \| \{ `name`: `string`; `value`: `string`; `additionalCost?`: `number`; \}[] \| `null`; `modifiers?`: \| \{ `modifierGroupId?`: `string`; `modifierOptionId?`: `string`; `externalModifierGroupId?`: `string`; `externalModifierOptionId?`: `string`; `groupName`: `string`; `optionName`: `string`; `quantity?`: `number`; `priceDelta?`: `number`; \}[] \| `null`; `status?`: \| [`PENDING`](../../type-definitions/enumerations/OrderStatus.md#pending) \| [`CONFIRMED`](../../type-definitions/enumerations/OrderStatus.md#confirmed) \| [`PREPARING`](../../type-definitions/enumerations/OrderStatus.md#preparing) \| [`READY`](../../type-definitions/enumerations/OrderStatus.md#ready) \| [`SHIPPED`](../../type-definitions/enumerations/OrderStatus.md#shipped) \| [`OUT_FOR_DELIVERY`](../../type-definitions/enumerations/OrderStatus.md#out_for_delivery) \| [`COMPLETED`](../../type-definitions/enumerations/OrderStatus.md#completed) \| [`CANCELLED`](../../type-definitions/enumerations/OrderStatus.md#cancelled) \| [`RETURNED`](../../type-definitions/enumerations/OrderStatus.md#returned); `preparationTime?`: `number` \| `null`; `notes?`: `string` \| `null`; `id?`: `string`; \}[] | [src/core/business-mgt/menu-management/menu.order.schema.ts:277](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L277) |
