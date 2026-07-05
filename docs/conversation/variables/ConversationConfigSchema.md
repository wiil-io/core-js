[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.83**](../../README.md)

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

Defined in: [src/core/conversation/conversation-config.schema.ts:374](https://github.com/wiil-io/core-js/blob/9cd20593c9e37632807d8935ee30c4415fcd5c78/src/core/conversation/conversation-config.schema.ts#L374)

OTT conversation configuration schema.
Configuration for OTT (over-the-top) chat widget connections.
