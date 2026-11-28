[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / CreateProductOrderItem

# Type Alias: CreateProductOrderItem

```ts
type CreateProductOrderItem = {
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
};
```

Defined in: [src/core/business-mgt/product-management/product-order.schema.ts:270](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-order.schema.ts#L270)

Product order item schema as a client supplies it on create.
Omits the server-owned `requiresAmount` snapshot.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="productid"></a> `productId` | `string` | [src/core/business-mgt/product-management/product-order.schema.ts:44](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-order.schema.ts#L44) |
| <a id="variantid"></a> `variantId` | `string` | [src/core/business-mgt/product-management/product-order.schema.ts:45](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-order.schema.ts#L45) |
| <a id="productsetid"></a> `productSetId?` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:46](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-order.schema.ts#L46) |
| <a id="itemname"></a> `itemName` | `string` | [src/core/business-mgt/product-management/product-order.schema.ts:47](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-order.schema.ts#L47) |
| <a id="sku"></a> `sku?` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:48](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-order.schema.ts#L48) |
| <a id="quantity"></a> `quantity` | `number` | [src/core/business-mgt/product-management/product-order.schema.ts:49](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-order.schema.ts#L49) |
| <a id="unitprice"></a> `unitPrice` | `number` | [src/core/business-mgt/product-management/product-order.schema.ts:50](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-order.schema.ts#L50) |
| <a id="totalprice"></a> `totalPrice` | `number` | [src/core/business-mgt/product-management/product-order.schema.ts:51](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-order.schema.ts#L51) |
| <a id="priceentryid"></a> `priceEntryId?` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:53](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-order.schema.ts#L53) |
| <a id="warrantyinfo"></a> `warrantyInfo?` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:56](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-order.schema.ts#L56) |
| <a id="status"></a> `status?` | \| [`PENDING`](../../type-definitions/enumerations/OrderStatus.md#pending) \| [`CONFIRMED`](../../type-definitions/enumerations/OrderStatus.md#confirmed) \| [`PREPARING`](../../type-definitions/enumerations/OrderStatus.md#preparing) \| [`READY`](../../type-definitions/enumerations/OrderStatus.md#ready) \| [`SHIPPED`](../../type-definitions/enumerations/OrderStatus.md#shipped) \| [`OUT_FOR_DELIVERY`](../../type-definitions/enumerations/OrderStatus.md#out_for_delivery) \| [`COMPLETED`](../../type-definitions/enumerations/OrderStatus.md#completed) \| [`CANCELLED`](../../type-definitions/enumerations/OrderStatus.md#cancelled) \| [`RETURNED`](../../type-definitions/enumerations/OrderStatus.md#returned) | [src/core/business-mgt/product-management/product-order.schema.ts:58](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-order.schema.ts#L58) |
| <a id="notes"></a> `notes?` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:59](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-order.schema.ts#L59) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:60](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/product-management/product-order.schema.ts#L60) |
