[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / SeatedTab

# Type Alias: SeatedTab

```ts
type SeatedTab = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  tableId: string | null;
  tableNumber: string | null;
  status: "open";
  serviceMode: "dine_in";
  guestCount: number | null;
  serverId: string | null;
  reservationId: string | null;
  openedAt: number;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:135](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L135)

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L10) |
| <a id="tableid"></a> `tableId` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:36](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L36) |
| <a id="tablenumber"></a> `tableNumber` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:37](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L37) |
| <a id="status"></a> `status` | `"open"` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:38](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L38) |
| <a id="servicemode"></a> `serviceMode` | `"dine_in"` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:39](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L39) |
| <a id="guestcount"></a> `guestCount` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:40](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L40) |
| <a id="serverid"></a> `serverId` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:41](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L41) |
| <a id="reservationid"></a> `reservationId` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:42](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L42) |
| <a id="openedat"></a> `openedAt` | `number` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:43](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L43) |
