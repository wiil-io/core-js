[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.85**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / BaseChatMessageSchema

# ~~Variable: BaseChatMessageSchema~~

```ts
const BaseChatMessageSchema: ZodObject<{
  conversation_config_id: ZodString;
  message: ZodString;
  timestamp: ZodDefault<ZodNumber>;
  llm_conversation_id: ZodNullable<ZodOptional<ZodString>>;
}, $strip>;
```

Defined in: [src/core/conversation/conversation-message.schema.ts:70](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-message.schema.ts#L70)

Base chat message schema.

Foundation schema for all chat-based messages containing core fields shared by both user and
assistant messages. Extended by UserChatMessageSchema and AssistantChatMessageSchema with
role-specific identifiers for message threading and conversation flow tracking.

## Deprecated

No longer supported; scheduled for removal in a future major version.
