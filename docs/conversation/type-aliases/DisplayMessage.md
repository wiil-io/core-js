[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.85**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / DisplayMessage

# ~~Type Alias: DisplayMessage~~

```ts
type DisplayMessage = {
  id: string;
  sender: "user" | "assistant";
  content: string;
  timestamp: Date;
};
```

Defined in: [src/core/conversation/conversation-config.schema.ts:93](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L93)

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/conversation/conversation-config.schema.ts:83](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L83) |
| <a id="sender"></a> `sender` | `"user"` \| `"assistant"` | [src/core/conversation/conversation-config.schema.ts:84](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L84) |
| <a id="content"></a> `content` | `string` | [src/core/conversation/conversation-config.schema.ts:88](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L88) |
| <a id="timestamp"></a> `timestamp` | `Date` | [src/core/conversation/conversation-config.schema.ts:89](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L89) |

## Deprecated

No longer supported; scheduled for removal in a future major version.
