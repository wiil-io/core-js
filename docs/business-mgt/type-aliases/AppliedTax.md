[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / AppliedTax

# Type Alias: AppliedTax

```ts
type AppliedTax = {
  taxRuleId?: string;
  externalTaxId?: string;
  productId?: string;
  menuItemId?: string;
  businessServiceId?: string;
  resourceId?: string;
  variantId?: string;
  name: string;
  scope: TaxScope;
  rateType: TaxRateType;
  rateValue: number;
  taxableAmount: number;
  taxAmount: number;
  isInclusive: boolean;
};
```

Defined in: [src/core/business-mgt/order.schema.ts:185](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/order.schema.ts#L185)

Applied tax schema.
Captures a tax applied to an order with calculated amounts.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="taxruleid"></a> `taxRuleId?` | `string` | [src/core/business-mgt/order.schema.ts:169](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/order.schema.ts#L169) |
| <a id="externaltaxid"></a> `externalTaxId?` | `string` | [src/core/business-mgt/order.schema.ts:170](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/order.schema.ts#L170) |
| <a id="productid"></a> `productId?` | `string` | [src/core/business-mgt/order.schema.ts:171](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/order.schema.ts#L171) |
| <a id="menuitemid"></a> `menuItemId?` | `string` | [src/core/business-mgt/order.schema.ts:172](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/order.schema.ts#L172) |
| <a id="businessserviceid"></a> `businessServiceId?` | `string` | [src/core/business-mgt/order.schema.ts:173](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/order.schema.ts#L173) |
| <a id="resourceid"></a> `resourceId?` | `string` | [src/core/business-mgt/order.schema.ts:174](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/order.schema.ts#L174) |
| <a id="variantid"></a> `variantId?` | `string` | [src/core/business-mgt/order.schema.ts:175](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/order.schema.ts#L175) |
| <a id="name"></a> `name` | `string` | [src/core/business-mgt/order.schema.ts:176](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/order.schema.ts#L176) |
| <a id="scope"></a> `scope` | [`TaxScope`](../../type-definitions/enumerations/TaxScope.md) | [src/core/business-mgt/order.schema.ts:177](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/order.schema.ts#L177) |
| <a id="ratetype"></a> `rateType` | [`TaxRateType`](../../type-definitions/enumerations/TaxRateType.md) | [src/core/business-mgt/order.schema.ts:178](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/order.schema.ts#L178) |
| <a id="ratevalue"></a> `rateValue` | `number` | [src/core/business-mgt/order.schema.ts:179](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/order.schema.ts#L179) |
| <a id="taxableamount"></a> `taxableAmount` | `number` | [src/core/business-mgt/order.schema.ts:180](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/order.schema.ts#L180) |
| <a id="taxamount"></a> `taxAmount` | `number` | [src/core/business-mgt/order.schema.ts:181](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/order.schema.ts#L181) |
| <a id="isinclusive"></a> `isInclusive` | `boolean` | [src/core/business-mgt/order.schema.ts:182](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/order.schema.ts#L182) |
