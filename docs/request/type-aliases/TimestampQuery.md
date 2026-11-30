[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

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

Defined in: [src/request/models/paginated-quest.schema.ts:22](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/request/models/paginated-quest.schema.ts#L22)

Schema for queries based on a specific timestamp.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="fromtimestamp"></a> `fromTimestamp` | `number` | [src/request/models/paginated-quest.schema.ts:17](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/request/models/paginated-quest.schema.ts#L17) |
| <a id="totimestamp"></a> `toTimestamp?` | `number` | [src/request/models/paginated-quest.schema.ts:18](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/request/models/paginated-quest.schema.ts#L18) |
| <a id="timezone"></a> `timezone` | `string` | [src/request/models/paginated-quest.schema.ts:19](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/request/models/paginated-quest.schema.ts#L19) |
