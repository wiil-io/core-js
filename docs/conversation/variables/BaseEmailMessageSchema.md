[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.86**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / BaseEmailMessageSchema

# ~~Variable: BaseEmailMessageSchema~~

```ts
const BaseEmailMessageSchema: ZodObject<{
  conversation_config_id: ZodString;
  message: ZodString;
  timestamp: ZodDefault<ZodNumber>;
  llm_conversation_id: ZodNullable<ZodOptional<ZodString>>;
  subject: ZodString;
  isEmail: ZodDefault<ZodLiteral<true>>;
}, $strip>;
```

Defined in: [src/core/conversation/conversation-message.schema.ts:86](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L86)

Base email message schema extending chat message with email-specific fields.

Extends BaseChatMessageSchema with email-specific attributes including subject line and email
identifier flag. Used as foundation for user and assistant email messages in email-based
conversation channels.

## Deprecated

No longer supported; scheduled for removal in a future major version.
