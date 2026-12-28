[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RoomStayDiscountOption

# Type Alias: RoomStayDiscountOption

```ts
type RoomStayDiscountOption = {
  id: string;
  name: string;
  type: DiscountType;
  value: number;
  currency: string;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts:374](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-slot-query.schema.ts#L374)

Room stay discount option schema.
A discount rule a booked stay qualifies for.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/base.schema.ts#L8) |
| <a id="name"></a> `name` | `string` | [src/core/business-mgt/discount-rule.schema.ts:66](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/discount-rule.schema.ts#L66) |
| <a id="type"></a> `type` | [`DiscountType`](../../type-definitions/enumerations/DiscountType.md) | [src/core/business-mgt/discount-rule.schema.ts:69](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/discount-rule.schema.ts#L69) |
| <a id="value"></a> `value` | `number` | [src/core/business-mgt/discount-rule.schema.ts:70](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/discount-rule.schema.ts#L70) |
| <a id="currency"></a> `currency` | `string` | [src/core/business-mgt/discount-rule.schema.ts:71](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/discount-rule.schema.ts#L71) |
