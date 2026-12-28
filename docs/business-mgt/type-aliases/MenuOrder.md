[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / MenuOrder

# Type Alias: MenuOrder

```ts
type MenuOrder = {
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
  type: MenuOrderType;
  status: OrderStatus;
  items: {
     menuItemId: string;
     variantId: string;
     menuSetId?: string | null;
     itemName: string;
     quantity: number;
     unitPrice: number;
     totalPrice: number;
     specialInstructions: string | null;
     customizations:   | {
        name: string;
        value: string;
        additionalCost: number;
      }[]
        | null;
     modifiers?:   | {
        modifierGroupId?: string;
        modifierOptionId?: string;
        externalModifierGroupId?: string;
        externalModifierOptionId?: string;
        groupName: string;
        optionName: string;
        quantity: number;
        priceDelta: number;
      }[]
        | null;
     status: OrderStatus;
     preparationTime: number | null;
     notes: string | null;
     id: string;
     menuOrderId: string;
     requiresAmount: boolean;
     roundNumber?: number | null;
  }[];
  customerId: string;
  customer:   | {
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
  paymentStatus: PaymentStatus;
  paymentMethod: string | null;
  paymentReference: string | null;
  amountPaid?: number | null;
  orderDate: number;
  requestedTime: number | null;
  estimatedReadyTime: number | null;
  actualReadyTime: number | null;
  kitchenTiming?: {
     dueAt: number | null;
     isLate: boolean;
  };
  specialInstructions: string | null;
  allergies: string[] | null;
  tableNumber: string | null;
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
  deliveryAddress:   | {
     street: string;
     street2: string | null;
     city: string | null;
     state: string | null;
     postalCode: string | null;
     country: string | null;
     deliveryInstructions: string | null;
     coordinates:   | {
        latitude: number;
        longitude: number;
      }
        | null;
   }
     | null;
  shippingAddressId?: string | null;
  shippingQuoteId: string | null;
  deliveryTrackingUrl: string | null;
  tip: number | null;
  metadata?: Record<string, any> | null;
  completedAt?: number | null;
  inDiningOrderId?: string | null;
};
```

Defined in: [src/core/business-mgt/menu-management/menu.order.schema.ts:319](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L319)

Menu order schema.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/base.schema.ts#L10) |
| <a id="creationorigin"></a> `creationOrigin?` | \| [`WIIL`](../../type-definitions/enumerations/CatalogTransactionCreationOrigin.md#wiil) \| [`EXTERNAL`](../../type-definitions/enumerations/CatalogTransactionCreationOrigin.md#external) \| [`UNKNOWN`](../../type-definitions/enumerations/CatalogTransactionCreationOrigin.md#unknown) | [src/core/business-mgt/menu-management/menu.order.schema.ts:188](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L188) |
| <a id="paymentlinkrequested"></a> `paymentLinkRequested` | `boolean` | [src/core/business-mgt/menu-management/menu.order.schema.ts:189](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L189) |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:190](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L190) |
| <a id="channelid"></a> `channelId?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:191](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L191) |
| <a id="terminalid"></a> `terminalId` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:192](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L192) |
| <a id="operatorid"></a> `operatorId` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:193](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L193) |
| <a id="ordernumber"></a> `orderNumber` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:194](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L194) |
| <a id="type"></a> `type` | [`MenuOrderType`](../../type-definitions/enumerations/MenuOrderType.md) | [src/core/business-mgt/menu-management/menu.order.schema.ts:196](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L196) |
| <a id="status"></a> `status` | [`OrderStatus`](../../type-definitions/enumerations/OrderStatus.md) | [src/core/business-mgt/menu-management/menu.order.schema.ts:197](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L197) |
| <a id="items"></a> `items` | \{ `menuItemId`: `string`; `variantId`: `string`; `menuSetId?`: `string` \| `null`; `itemName`: `string`; `quantity`: `number`; `unitPrice`: `number`; `totalPrice`: `number`; `specialInstructions`: `string` \| `null`; `customizations`: \| \{ `name`: `string`; `value`: `string`; `additionalCost`: `number`; \}[] \| `null`; `modifiers?`: \| \{ `modifierGroupId?`: `string`; `modifierOptionId?`: `string`; `externalModifierGroupId?`: `string`; `externalModifierOptionId?`: `string`; `groupName`: `string`; `optionName`: `string`; `quantity`: `number`; `priceDelta`: `number`; \}[] \| `null`; `status`: [`OrderStatus`](../../type-definitions/enumerations/OrderStatus.md); `preparationTime`: `number` \| `null`; `notes`: `string` \| `null`; `id`: `string`; `menuOrderId`: `string`; `requiresAmount`: `boolean`; `roundNumber?`: `number` \| `null`; \}[] | [src/core/business-mgt/menu-management/menu.order.schema.ts:198](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L198) |
| <a id="customerid"></a> `customerId` | `string` | [src/core/business-mgt/menu-management/menu.order.schema.ts:199](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L199) |
| <a id="customer"></a> `customer` | \| \{ `customerId?`: `string`; `name`: `string`; `phone?`: `string`; `email?`: `string`; `address?`: \{ `street`: `string`; `street2?`: `string` \| `null`; `city`: `string`; `state`: `string`; `postalCode`: `string`; `country`: `string`; `deliveryInstructions?`: `string`; `coordinates?`: \| \{ `latitude`: `number`; `longitude`: `number`; \} \| `null`; \}; \} \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:200](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L200) |
| <a id="pricing"></a> `pricing` | \{ `subtotalBeforeTax?`: `number`; `subtotal`: `number`; `appliedPricingRules`: \{ `pricingRuleId?`: `string`; `discountRuleId?`: `string`; `code?`: `string`; `externalPricingRuleId?`: `string`; `name`: `string`; `applyLevel`: [`PricingRuleApplyLevel`](../../type-definitions/enumerations/PricingRuleApplyLevel.md); `adjustmentType`: [`PricingRuleAdjustmentType`](../../type-definitions/enumerations/PricingRuleAdjustmentType.md); `adjustmentValue`: `number`; `baseAmount`: `number`; `adjustedAmount`: `number`; `deltaAmount`: `number`; `appliedAt?`: `number`; \}[]; `totalPricingAdjustmentAmount`: `number`; `subtotalAfterPricingRules?`: `number`; `appliedDiscounts`: \{ `discountRuleId?`: `string`; `customerGroupId?`: `string`; `externalDiscountId?`: `string`; `name`: `string`; `code?`: `string`; `scope`: [`DiscountScope`](../../type-definitions/enumerations/DiscountScope.md); `type`: [`DiscountType`](../../type-definitions/enumerations/DiscountType.md); `value`: `number`; `discountableAmount`: `number`; `discountAmount`: `number`; `lineIndex?`: `number`; `quantity?`: `number`; `productId?`: `string`; `menuItemId?`: `string`; `variantId?`: `string`; `isStacked`: `boolean`; \}[]; `totalDiscountAmount`: `number`; `subtotalAfterDiscount?`: `number`; `appliedTaxes`: \{ `taxRuleId?`: `string`; `externalTaxId?`: `string`; `productId?`: `string`; `menuItemId?`: `string`; `businessServiceId?`: `string`; `resourceId?`: `string`; `membershipPlanId?`: `string`; `variantId?`: `string`; `name`: `string`; `scope`: [`TaxScope`](../../type-definitions/enumerations/TaxScope.md); `rateType`: [`TaxRateType`](../../type-definitions/enumerations/TaxRateType.md); `rateValue`: `number`; `taxableAmount`: `number`; `taxAmount`: `number`; `isInclusive`: `boolean`; \}[]; `totalTaxAmount`: `number`; `tax`: `number`; `tip`: `number`; `shippingAmount`: `number`; `discount`: `number`; `subtotalAfterTax?`: `number`; `total`: `number`; `currency`: `string`; \} | [src/core/business-mgt/menu-management/menu.order.schema.ts:201](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L201) |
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
| <a id="paymentstatus"></a> `paymentStatus` | [`PaymentStatus`](../../type-definitions/enumerations/PaymentStatus.md) | [src/core/business-mgt/menu-management/menu.order.schema.ts:204](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L204) |
| <a id="paymentmethod"></a> `paymentMethod` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:205](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L205) |
| <a id="paymentreference"></a> `paymentReference` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:206](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L206) |
| <a id="amountpaid"></a> `amountPaid?` | `number` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:207](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L207) |
| <a id="orderdate"></a> `orderDate` | `number` | [src/core/business-mgt/menu-management/menu.order.schema.ts:210](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L210) |
| <a id="requestedtime"></a> `requestedTime` | `number` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:211](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L211) |
| <a id="estimatedreadytime"></a> `estimatedReadyTime` | `number` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:212](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L212) |
| <a id="actualreadytime"></a> `actualReadyTime` | `number` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:213](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L213) |
| <a id="kitchentiming"></a> `kitchenTiming?` | \{ `dueAt`: `number` \| `null`; `isLate`: `boolean`; \} | [src/core/business-mgt/menu-management/menu.order.schema.ts:214](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L214) |
| `kitchenTiming.dueAt` | `number` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:62](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L62) |
| `kitchenTiming.isLate` | `boolean` | [src/core/business-mgt/menu-management/menu.order.schema.ts:63](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L63) |
| <a id="specialinstructions"></a> `specialInstructions` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:217](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L217) |
| <a id="allergies"></a> `allergies` | `string`[] \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:218](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L218) |
| <a id="tablenumber"></a> `tableNumber` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:219](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L219) |
| <a id="externalref"></a> `externalRef?` | \| \{ `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); `externalId`: `string`; `url?`: `string` \| `null`; `syncedAt?`: `number` \| `null`; \} \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:222](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L222) |
| <a id="cancelreason"></a> `cancelReason` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:223](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L223) |
| <a id="notes"></a> `notes` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:224](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L224) |
| <a id="serviceconversationconfigid"></a> `serviceConversationConfigId` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:225](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L225) |
| <a id="deliveryaddress"></a> `deliveryAddress` | \| \{ `street`: `string`; `street2`: `string` \| `null`; `city`: `string` \| `null`; `state`: `string` \| `null`; `postalCode`: `string` \| `null`; `country`: `string` \| `null`; `deliveryInstructions`: `string` \| `null`; `coordinates`: \| \{ `latitude`: `number`; `longitude`: `number`; \} \| `null`; \} \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:226](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L226) |
| <a id="shippingaddressid"></a> `shippingAddressId?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:227](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L227) |
| <a id="shippingquoteid"></a> `shippingQuoteId` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:228](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L228) |
| <a id="deliverytrackingurl"></a> `deliveryTrackingUrl` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:229](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L229) |
| <a id="tip"></a> `tip` | `number` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:230](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L230) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:231](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L231) |
| <a id="completedat"></a> `completedAt?` | `number` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:232](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L232) |
| <a id="indiningorderid"></a> `inDiningOrderId?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:233](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/menu-management/menu.order.schema.ts#L233) |
