[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.86**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / AssistantChatMessage

# ~~Type Alias: AssistantChatMessage~~

```ts
type AssistantChatMessage = {
  conversation_config_id: string;
  message: string;
  timestamp: number;
  llm_conversation_id?: string | null;
  message_type: AGENT;
  assistant_message_id: string;
  last_user_message_id?: string;
};
```

Defined in: [src/core/conversation/conversation-message.schema.ts:208](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L208)

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="conversation_config_id"></a> `conversation_config_id` | `string` | [src/core/conversation/conversation-message.schema.ts:71](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L71) |
| <a id="message"></a> `message` | `string` | [src/core/conversation/conversation-message.schema.ts:72](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L72) |
| <a id="timestamp"></a> `timestamp` | `number` | [src/core/conversation/conversation-message.schema.ts:73](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L73) |
| <a id="llm_conversation_id"></a> `llm_conversation_id?` | `string` \| `null` | [src/core/conversation/conversation-message.schema.ts:74](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L74) |
| <a id="message_type"></a> `message_type` | [`AGENT`](../enumerations/MessageType.md#agent) | [src/core/conversation/conversation-message.schema.ts:116](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L116) |
| <a id="assistant_message_id"></a> `assistant_message_id` | `string` | [src/core/conversation/conversation-message.schema.ts:117](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L117) |
| <a id="last_user_message_id"></a> `last_user_message_id?` | `string` | [src/core/conversation/conversation-message.schema.ts:118](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L118) |

## Deprecated

No longer supported; scheduled for removal in a future major version.
