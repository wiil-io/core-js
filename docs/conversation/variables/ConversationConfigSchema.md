[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.87**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / ConversationConfigSchema

# ~~Variable: ConversationConfigSchema~~

```ts
const ConversationConfigSchema: ZodObject<{
  platform_user_id: ZodOptional<ZodNumber>;
  channel_identifier: ZodString;
  partner_user_id: ZodOptional<ZodString>;
}, $strip>;
```

Defined in: [src/core/conversation/conversation-config.schema.ts:273](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-config.schema.ts#L273)

OTT conversation configuration schema.
Configuration for OTT (over-the-top) chat widget connections.

## Deprecated

No longer supported; scheduled for removal in a future major version.
