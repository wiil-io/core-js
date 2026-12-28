[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [request](../README.md) / TimestampQuery

# Type Alias: TimestampQuery

```ts
type TimestampQuery = {
  fromTimestamp: number;
  toTimestamp?: number;
  timezone: string;
};
```

Defined in: [src/request/models/paginated-quest.schema.ts:22](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/request/models/paginated-quest.schema.ts#L22)

Schema for queries based on a specific timestamp.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="fromtimestamp"></a> `fromTimestamp` | `number` | [src/request/models/paginated-quest.schema.ts:17](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/request/models/paginated-quest.schema.ts#L17) |
| <a id="totimestamp"></a> `toTimestamp?` | `number` | [src/request/models/paginated-quest.schema.ts:18](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/request/models/paginated-quest.schema.ts#L18) |
| <a id="timezone"></a> `timezone` | `string` | [src/request/models/paginated-quest.schema.ts:19](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/request/models/paginated-quest.schema.ts#L19) |
