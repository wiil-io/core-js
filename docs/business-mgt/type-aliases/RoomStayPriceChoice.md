[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RoomStayPriceChoice

# Type Alias: RoomStayPriceChoice

```ts
type RoomStayPriceChoice = {
  nightlyRate?: number;
  discountRuleId?: string | null;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:158](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L158)

Room stay price choice schema.
What staff set on the price of a booked stay. Never stored: the stay is priced from it.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="nightlyrate"></a> `nightlyRate?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:43](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L43) |
| <a id="discountruleid"></a> `discountRuleId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-room.schema.ts:44](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-room.schema.ts#L44) |
