[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [request](../README.md) / PaginatedAccountRequest

# Type Alias: PaginatedAccountRequest

```ts
type PaginatedAccountRequest = {
  page: number;
  pageSize: number;
};
```

Defined in: [src/request/models/paginated-result.schema.ts:104](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/request/models/paginated-result.schema.ts#L104)

Schema for paginated account requests.

The organization is resolved from the API credentials, so it is not part of the request.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="page"></a> `page` | `number` | [src/request/models/paginated-result.schema.ts:65](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/request/models/paginated-result.schema.ts#L65) |
| <a id="pagesize"></a> `pageSize` | `number` | [src/request/models/paginated-result.schema.ts:66](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/request/models/paginated-result.schema.ts#L66) |
