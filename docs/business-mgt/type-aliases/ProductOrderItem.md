[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ProductOrderItem

# Type Alias: ProductOrderItem

```ts
type ProductOrderItem = {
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
};
```

Defined in: [src/core/business-mgt/product-management/product-order.schema.ts:265](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-order.schema.ts#L265)

Product order item schema with IDs (for existing items).

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="productid"></a> `productId` | `string` | [src/core/business-mgt/product-management/product-order.schema.ts:44](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-order.schema.ts#L44) |
| <a id="variantid"></a> `variantId` | `string` | [src/core/business-mgt/product-management/product-order.schema.ts:45](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-order.schema.ts#L45) |
| <a id="productsetid"></a> `productSetId?` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:46](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-order.schema.ts#L46) |
| <a id="itemname"></a> `itemName` | `string` | [src/core/business-mgt/product-management/product-order.schema.ts:47](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-order.schema.ts#L47) |
| <a id="sku"></a> `sku` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:48](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-order.schema.ts#L48) |
| <a id="quantity"></a> `quantity` | `number` | [src/core/business-mgt/product-management/product-order.schema.ts:49](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-order.schema.ts#L49) |
| <a id="unitprice"></a> `unitPrice` | `number` | [src/core/business-mgt/product-management/product-order.schema.ts:50](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-order.schema.ts#L50) |
| <a id="totalprice"></a> `totalPrice` | `number` | [src/core/business-mgt/product-management/product-order.schema.ts:51](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-order.schema.ts#L51) |
| <a id="requiresamount"></a> `requiresAmount` | `boolean` | [src/core/business-mgt/product-management/product-order.schema.ts:52](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-order.schema.ts#L52) |
| <a id="priceentryid"></a> `priceEntryId` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:53](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-order.schema.ts#L53) |
| <a id="warrantyinfo"></a> `warrantyInfo` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:56](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-order.schema.ts#L56) |
| <a id="status"></a> `status` | [`OrderStatus`](../../type-definitions/enumerations/OrderStatus.md) | [src/core/business-mgt/product-management/product-order.schema.ts:58](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-order.schema.ts#L58) |
| <a id="notes"></a> `notes` | `string` \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:59](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-order.schema.ts#L59) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | [src/core/business-mgt/product-management/product-order.schema.ts:60](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-order.schema.ts#L60) |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/product-management/product-order.schema.ts:67](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-order.schema.ts#L67) |
| <a id="productorderid"></a> `productOrderId` | `string` | [src/core/business-mgt/product-management/product-order.schema.ts:68](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-order.schema.ts#L68) |
