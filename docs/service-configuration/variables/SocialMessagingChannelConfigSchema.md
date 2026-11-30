[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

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

Defined in: [src/core/service-configuration/interaction-channels.schema.ts:115](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/interaction-channels.schema.ts#L115)

Zod schema for social messaging channel configuration.

## Remarks

`channelMode` values other than `messaging` are only valid for WhatsApp channels.
