[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.86**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / UserEmailMessage

# ~~Type Alias: UserEmailMessage~~

```ts
type UserEmailMessage = {
  conversation_config_id: string;
  message: string;
  timestamp: number;
  llm_conversation_id?: string | null;
  subject: string;
  isEmail: true;
  message_type: USER;
  provider_message_id?: string | null;
};
```

Defined in: [src/core/conversation/conversation-message.schema.ts:210](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L210)

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="conversation_config_id"></a> `conversation_config_id` | `string` | [src/core/conversation/conversation-message.schema.ts:71](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L71) |
| <a id="message"></a> `message` | `string` | [src/core/conversation/conversation-message.schema.ts:72](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L72) |
| <a id="timestamp"></a> `timestamp` | `number` | [src/core/conversation/conversation-message.schema.ts:73](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L73) |
| <a id="llm_conversation_id"></a> `llm_conversation_id?` | `string` \| `null` | [src/core/conversation/conversation-message.schema.ts:74](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L74) |
| <a id="subject"></a> `subject` | `string` | [src/core/conversation/conversation-message.schema.ts:87](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L87) |
| <a id="isemail"></a> `isEmail` | `true` | [src/core/conversation/conversation-message.schema.ts:88](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L88) |
| <a id="message_type"></a> `message_type` | [`USER`](../enumerations/MessageType.md#user) | [src/core/conversation/conversation-message.schema.ts:130](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L130) |
| <a id="provider_message_id"></a> `provider_message_id?` | `string` \| `null` | [src/core/conversation/conversation-message.schema.ts:131](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L131) |

## Deprecated

No longer supported; scheduled for removal in a future major version.
