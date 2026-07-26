[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.86**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / Message

# ~~Type Alias: Message~~

```ts
type Message = {
  id?: string;
  messageId: string;
  content: string;
  message_type: MessageType;
  timestamp: Date;
  metadata: Record<string, any>;
  created_at?: number;
};
```

Defined in: [src/core/conversation/conversation-config.schema.ts:68](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-config.schema.ts#L68)

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id?` | `string` | [src/core/conversation/conversation-config.schema.ts:58](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-config.schema.ts#L58) |
| <a id="messageid"></a> `messageId` | `string` | [src/core/conversation/conversation-config.schema.ts:59](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-config.schema.ts#L59) |
| <a id="content"></a> `content` | `string` | [src/core/conversation/conversation-config.schema.ts:60](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-config.schema.ts#L60) |
| <a id="message_type"></a> `message_type` | [`MessageType`](../enumerations/MessageType.md) | [src/core/conversation/conversation-config.schema.ts:61](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-config.schema.ts#L61) |
| <a id="timestamp"></a> `timestamp` | `Date` | [src/core/conversation/conversation-config.schema.ts:62](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-config.schema.ts#L62) |
| <a id="metadata"></a> `metadata` | `Record`\<`string`, `any`\> | [src/core/conversation/conversation-config.schema.ts:63](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-config.schema.ts#L63) |
| <a id="created_at"></a> `created_at?` | `number` | [src/core/conversation/conversation-config.schema.ts:64](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-config.schema.ts#L64) |

## Deprecated

No longer supported; scheduled for removal in a future major version.
