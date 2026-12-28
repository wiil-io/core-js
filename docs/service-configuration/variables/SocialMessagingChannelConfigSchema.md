[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / SocialMessagingChannelConfigSchema

# Variable: SocialMessagingChannelConfigSchema

```ts
const SocialMessagingChannelConfigSchema: ZodObject<{
  socialMessagingConfigurationId: ZodString;
  channelType: ZodEnum<typeof SocialChannelType>;
  channelMode: ZodDefault<ZodEnum<typeof SocialMessagingChannelMode>>;
}, $strip>;
```

Defined in: [src/core/service-configuration/interaction-channels.schema.ts:115](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/service-configuration/interaction-channels.schema.ts#L115)

Zod schema for social messaging channel configuration.

## Remarks

`channelMode` values other than `messaging` are only valid for WhatsApp channels.
