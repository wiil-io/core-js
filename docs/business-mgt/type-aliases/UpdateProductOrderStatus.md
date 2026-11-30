[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateProductOrderStatus

# Type Alias: UpdateProductOrderStatus

```ts
type UpdateProductOrderStatus = {
  id: string;
  status: OrderStatus;
  shippedDate?: number | null;
  deliveredDate?: number | null;
  trackingNumber?: string | null;
};
```

Defined in: [src/core/business-mgt/product-management/product-order.schema.ts:269](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/product-management/product-order.schema.ts#L269)

Quick status update schema for product orders.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/product-management/product-order.schema.ts:253](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/product-management/product-order.schema.ts#L253) |
| <a id="status"></a> `status` | [`OrderStatus`](../../type-definitions/enumerations/OrderStatus.md) | [src/core/business-mgt/product-management/product-order.schema.ts:254](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/product-management/product-order.schema.ts#L254) |
| <a id="shippeddate"></a> `shippedDate?` | `number` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:255](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/product-management/product-order.schema.ts#L255) |
| <a id="delivereddate"></a> `deliveredDate?` | `number` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:256](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/product-management/product-order.schema.ts#L256) |
| <a id="trackingnumber"></a> `trackingNumber?` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:257](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/product-management/product-order.schema.ts#L257) |
