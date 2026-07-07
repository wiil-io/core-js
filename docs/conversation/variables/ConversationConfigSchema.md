[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.84**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / ConversationConfigSchema

# Variable: ConversationConfigSchema

```ts
const ConversationConfigSchema: ZodObject<{
  platform_user_id: ZodOptional<ZodNumber>;
  channel_identifier: ZodString;
  partner_user_id: ZodOptional<ZodString>;
}, $strip>;
```

Defined in: [src/core/conversation/conversation-config.schema.ts:374](https://github.com/wiil-io/core-js/blob/4521ad41802c814feb781bd245fa370931672e1f/src/core/conversation/conversation-config.schema.ts#L374)

OTT conversation configuration schema.
Configuration for OTT (over-the-top) chat widget connections.
