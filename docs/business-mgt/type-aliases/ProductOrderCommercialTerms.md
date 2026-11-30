[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ProductOrderCommercialTerms

# Type Alias: ProductOrderCommercialTerms

```ts
type ProductOrderCommercialTerms = {
  customerGroupId: string | null;
  paymentTerms: PaymentTerms;
  paymentDueAt: number;
  currency: string;
  creditLimit: number | null;
  shippingAmountBeforeWaiver: number;
};
```

Defined in: [src/core/business-mgt/product-management/product-order.schema.ts:271](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-order.schema.ts#L271)

Commercial terms resolved by the server when the order is placed; never supplied by clients.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="customergroupid"></a> `customerGroupId` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:98](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-order.schema.ts#L98) |
| <a id="paymentterms"></a> `paymentTerms` | [`PaymentTerms`](../enumerations/PaymentTerms.md) | [src/core/business-mgt/product-management/product-order.schema.ts:99](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-order.schema.ts#L99) |
| <a id="paymentdueat"></a> `paymentDueAt` | `number` | [src/core/business-mgt/product-management/product-order.schema.ts:100](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-order.schema.ts#L100) |
| <a id="currency"></a> `currency` | `string` | [src/core/business-mgt/product-management/product-order.schema.ts:101](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-order.schema.ts#L101) |
| <a id="creditlimit"></a> `creditLimit` | `number` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:102](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-order.schema.ts#L102) |
| <a id="shippingamountbeforewaiver"></a> `shippingAmountBeforeWaiver` | `number` | [src/core/business-mgt/product-management/product-order.schema.ts:103](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-order.schema.ts#L103) |
