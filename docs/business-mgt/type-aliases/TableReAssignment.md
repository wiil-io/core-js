[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / TableReAssignment

# Type Alias: TableReAssignment

```ts
type TableReAssignment = {
  reservationId: string;
  toTableInstanceId: string;
  fromTableInstanceId?: string | null;
  reason?: string | null;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:121](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L121)

Schema for reassigning a table reservation to a different table instance.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="reservationid"></a> `reservationId` | `string` | [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:108](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L108) |
| <a id="totableinstanceid"></a> `toTableInstanceId` | `string` | [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:109](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L109) |
| <a id="fromtableinstanceid"></a> `fromTableInstanceId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:110](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L110) |
| <a id="reason"></a> `reason?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-table.schema.ts:111](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-table.schema.ts#L111) |
