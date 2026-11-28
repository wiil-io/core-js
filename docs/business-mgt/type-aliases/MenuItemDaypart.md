[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / MenuItemDaypart

# Type Alias: MenuItemDaypart

```ts
type MenuItemDaypart = {
  name: string;
  startTime: string;
  endTime: string;
  daysOfWeek?: string[];
};
```

Defined in: [src/core/business-mgt/order.schema.ts:253](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/order.schema.ts#L253)

Menu item daypart schema.
Defines time-based availability windows for menu items.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="name"></a> `name` | `string` | [src/core/business-mgt/order.schema.ts:247](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/order.schema.ts#L247) |
| <a id="starttime"></a> `startTime` | `string` | [src/core/business-mgt/order.schema.ts:248](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/order.schema.ts#L248) |
| <a id="endtime"></a> `endTime` | `string` | [src/core/business-mgt/order.schema.ts:249](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/order.schema.ts#L249) |
| <a id="daysofweek"></a> `daysOfWeek?` | `string`[] | [src/core/business-mgt/order.schema.ts:250](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/order.schema.ts#L250) |
