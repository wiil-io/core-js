[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.86**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / ConversationStateHistory

# ~~Type Alias: ConversationStateHistory~~

```ts
type ConversationStateHistory = {
  status: ConversationStatus;
  timestamp: number;
  reason?: string | null;
  metadata?: Record<string, any> | null;
};
```

Defined in: [src/core/conversation/conversation-config.schema.ts:301](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-config.schema.ts#L301)

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="status"></a> `status` | [`ConversationStatus`](../../type-definitions/enumerations/ConversationStatus.md) | [src/core/conversation/conversation-config.schema.ts:154](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-config.schema.ts#L154) |
| <a id="timestamp"></a> `timestamp` | `number` | [src/core/conversation/conversation-config.schema.ts:155](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-config.schema.ts#L155) |
| <a id="reason"></a> `reason?` | `string` \| `null` | [src/core/conversation/conversation-config.schema.ts:156](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-config.schema.ts#L156) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | [src/core/conversation/conversation-config.schema.ts:157](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-config.schema.ts#L157) |

## Deprecated

No longer supported; scheduled for removal in a future major version.
