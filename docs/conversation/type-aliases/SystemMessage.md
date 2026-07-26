[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.86**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / SystemMessage

# ~~Type Alias: SystemMessage~~

```ts
type SystemMessage = {
  conversation_config_id: string;
  message: string;
  timestamp: number;
  llm_conversation_id?: string | null;
  message_type: SYSTEM;
  system_message_id: string;
  event_type: SystemMessageEventType;
  metadata?: Record<string, unknown>;
};
```

Defined in: [src/core/conversation/conversation-message.schema.ts:218](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L218)

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="conversation_config_id"></a> `conversation_config_id` | `string` | [src/core/conversation/conversation-message.schema.ts:71](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L71) |
| <a id="message"></a> `message` | `string` | [src/core/conversation/conversation-message.schema.ts:72](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L72) |
| <a id="timestamp"></a> `timestamp` | `number` | [src/core/conversation/conversation-message.schema.ts:73](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L73) |
| <a id="llm_conversation_id"></a> `llm_conversation_id?` | `string` \| `null` | [src/core/conversation/conversation-message.schema.ts:74](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L74) |
| <a id="message_type"></a> `message_type` | [`SYSTEM`](../enumerations/MessageType.md#system) | [src/core/conversation/conversation-message.schema.ts:195](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L195) |
| <a id="system_message_id"></a> `system_message_id` | `string` | [src/core/conversation/conversation-message.schema.ts:196](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L196) |
| <a id="event_type"></a> `event_type` | [`SystemMessageEventType`](../enumerations/SystemMessageEventType.md) | [src/core/conversation/conversation-message.schema.ts:197](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L197) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `unknown`\> | [src/core/conversation/conversation-message.schema.ts:198](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L198) |

## Deprecated

No longer supported; scheduled for removal in a future major version.
