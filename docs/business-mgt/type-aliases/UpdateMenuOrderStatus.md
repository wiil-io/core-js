[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateMenuOrderStatus

# Type Alias: UpdateMenuOrderStatus

```ts
type UpdateMenuOrderStatus = {
  id: string;
  status: OrderStatus;
  estimatedReadyTime?: number | null;
  actualReadyTime?: number | null;
};
```

Defined in: [src/core/business-mgt/menu-management/menu.order.schema.ts:322](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/menu.order.schema.ts#L322)

Quick status update schema for menu orders.
Streamlined update for status transitions.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/menu-management/menu.order.schema.ts:304](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/menu.order.schema.ts#L304) |
| <a id="status"></a> `status` | [`OrderStatus`](../../type-definitions/enumerations/OrderStatus.md) | [src/core/business-mgt/menu-management/menu.order.schema.ts:305](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/menu.order.schema.ts#L305) |
| <a id="estimatedreadytime"></a> `estimatedReadyTime?` | `number` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:306](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/menu.order.schema.ts#L306) |
| <a id="actualreadytime"></a> `actualReadyTime?` | `number` \| `null` | [src/core/business-mgt/menu-management/menu.order.schema.ts:307](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/menu.order.schema.ts#L307) |
