[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [request](../README.md) / AccountPaginatedTimestampQuery

# Type Alias: AccountPaginatedTimestampQuery

```ts
type AccountPaginatedTimestampQuery = {
  fromTimestamp: number;
  toTimestamp?: number;
  timezone: string;
  page: number;
  pageSize: number;
};
```

Defined in: [src/request/models/paginated-quest.schema.ts:41](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/request/models/paginated-quest.schema.ts#L41)

Schema for paginated queries based on a specific timestamp.

The organization is resolved from the API credentials, so it is not part of the query.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="fromtimestamp"></a> `fromTimestamp` | `number` | [src/request/models/paginated-quest.schema.ts:17](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/request/models/paginated-quest.schema.ts#L17) |
| <a id="totimestamp"></a> `toTimestamp?` | `number` | [src/request/models/paginated-quest.schema.ts:18](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/request/models/paginated-quest.schema.ts#L18) |
| <a id="timezone"></a> `timezone` | `string` | [src/request/models/paginated-quest.schema.ts:19](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/request/models/paginated-quest.schema.ts#L19) |
| <a id="page"></a> `page` | `number` | [src/request/models/paginated-quest.schema.ts:37](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/request/models/paginated-quest.schema.ts#L37) |
| <a id="pagesize"></a> `pageSize` | `number` | [src/request/models/paginated-quest.schema.ts:38](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/request/models/paginated-quest.schema.ts#L38) |
