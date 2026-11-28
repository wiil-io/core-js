[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / AppliedDiscount

# Type Alias: AppliedDiscount

```ts
type AppliedDiscount = {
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
};
```

Defined in: [src/core/business-mgt/order.schema.ts:103](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/order.schema.ts#L103)

Applied discount schema.
Captures a discount applied to an order with calculated amounts.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="discountruleid"></a> `discountRuleId?` | `string` | [src/core/business-mgt/order.schema.ts:85](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/order.schema.ts#L85) |
| <a id="customergroupid"></a> `customerGroupId?` | `string` | [src/core/business-mgt/order.schema.ts:86](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/order.schema.ts#L86) |
| <a id="externaldiscountid"></a> `externalDiscountId?` | `string` | [src/core/business-mgt/order.schema.ts:87](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/order.schema.ts#L87) |
| <a id="name"></a> `name` | `string` | [src/core/business-mgt/order.schema.ts:88](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/order.schema.ts#L88) |
| <a id="code"></a> `code?` | `string` | [src/core/business-mgt/order.schema.ts:89](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/order.schema.ts#L89) |
| <a id="scope"></a> `scope` | [`DiscountScope`](../../type-definitions/enumerations/DiscountScope.md) | [src/core/business-mgt/order.schema.ts:90](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/order.schema.ts#L90) |
| <a id="type"></a> `type` | [`DiscountType`](../../type-definitions/enumerations/DiscountType.md) | [src/core/business-mgt/order.schema.ts:91](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/order.schema.ts#L91) |
| <a id="value"></a> `value` | `number` | [src/core/business-mgt/order.schema.ts:92](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/order.schema.ts#L92) |
| <a id="discountableamount"></a> `discountableAmount` | `number` | [src/core/business-mgt/order.schema.ts:93](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/order.schema.ts#L93) |
| <a id="discountamount"></a> `discountAmount` | `number` | [src/core/business-mgt/order.schema.ts:94](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/order.schema.ts#L94) |
| <a id="lineindex"></a> `lineIndex?` | `number` | [src/core/business-mgt/order.schema.ts:95](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/order.schema.ts#L95) |
| <a id="quantity"></a> `quantity?` | `number` | [src/core/business-mgt/order.schema.ts:96](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/order.schema.ts#L96) |
| <a id="productid"></a> `productId?` | `string` | [src/core/business-mgt/order.schema.ts:97](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/order.schema.ts#L97) |
| <a id="menuitemid"></a> `menuItemId?` | `string` | [src/core/business-mgt/order.schema.ts:98](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/order.schema.ts#L98) |
| <a id="variantid"></a> `variantId?` | `string` | [src/core/business-mgt/order.schema.ts:99](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/order.schema.ts#L99) |
| <a id="isstacked"></a> `isStacked` | `boolean` | [src/core/business-mgt/order.schema.ts:100](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/order.schema.ts#L100) |
