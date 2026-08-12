[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.87**](../../README.md)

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

Defined in: [src/core/conversation/conversation-message.schema.ts:70](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-message.schema.ts#L70)

Base chat message schema.

Foundation schema for all chat-based messages containing core fields shared by both user and
assistant messages. Extended by UserChatMessageSchema and AssistantChatMessageSchema with
role-specific identifiers for message threading and conversation flow tracking.

## Deprecated

No longer supported; scheduled for removal in a future major version.
