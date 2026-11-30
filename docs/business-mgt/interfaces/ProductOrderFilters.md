[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ProductOrderFilters

# Interface: ProductOrderFilters

Defined in: [src/core/business-mgt/product-management/product-order.schema.ts:281](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-order.schema.ts#L281)

Product order filter options.
 ProductOrderFilters

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="search"></a> `search?` | `string` | Text search across order fields | [src/core/business-mgt/product-management/product-order.schema.ts:283](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-order.schema.ts#L283) |
| <a id="locationid"></a> `locationId?` | `string` | Filter by location ID | [src/core/business-mgt/product-management/product-order.schema.ts:285](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-order.schema.ts#L285) |
| <a id="channelid"></a> `channelId?` | `string` | Filter by channel ID | [src/core/business-mgt/product-management/product-order.schema.ts:287](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-order.schema.ts#L287) |
| <a id="terminalid"></a> `terminalId?` | `string` | Filter by terminal ID | [src/core/business-mgt/product-management/product-order.schema.ts:289](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-order.schema.ts#L289) |
| <a id="operatorid"></a> `operatorId?` | `string` | Filter by operator ID | [src/core/business-mgt/product-management/product-order.schema.ts:291](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-order.schema.ts#L291) |
| <a id="status"></a> `status?` | [`OrderStatus`](../../type-definitions/enumerations/OrderStatus.md)[] | Filter by order statuses | [src/core/business-mgt/product-management/product-order.schema.ts:293](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-order.schema.ts#L293) |
| <a id="paymentstatus"></a> `paymentStatus?` | [`PaymentStatus`](../../type-definitions/enumerations/PaymentStatus.md)[] | Filter by payment statuses | [src/core/business-mgt/product-management/product-order.schema.ts:295](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-order.schema.ts#L295) |
| <a id="customerid"></a> `customerId?` | `string` | Filter by customer ID | [src/core/business-mgt/product-management/product-order.schema.ts:297](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-order.schema.ts#L297) |
| <a id="shippingmethod"></a> `shippingMethod?` | `string` | Filter by shipping method | [src/core/business-mgt/product-management/product-order.schema.ts:299](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-order.schema.ts#L299) |
| <a id="externalsource"></a> `externalSource?` | `string` | Filter by external source platform | [src/core/business-mgt/product-management/product-order.schema.ts:301](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-order.schema.ts#L301) |
| <a id="daterange"></a> `dateRange?` | \{ `start?`: `number`; `end?`: `number`; \} | Filter by date range | [src/core/business-mgt/product-management/product-order.schema.ts:303](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-order.schema.ts#L303) |
| `dateRange.start?` | `number` | - | [src/core/business-mgt/product-management/product-order.schema.ts:303](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-order.schema.ts#L303) |
| `dateRange.end?` | `number` | - | [src/core/business-mgt/product-management/product-order.schema.ts:303](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/product-management/product-order.schema.ts#L303) |
