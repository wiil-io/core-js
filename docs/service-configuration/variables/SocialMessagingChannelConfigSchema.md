[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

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

Defined in: [src/core/service-configuration/interaction-channels.schema.ts:115](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/interaction-channels.schema.ts#L115)

Zod schema for social messaging channel configuration.

## Remarks

`channelMode` values other than `messaging` are only valid for WhatsApp channels.
