[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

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

Defined in: [src/core/service-configuration/interaction-channels.schema.ts:115](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/interaction-channels.schema.ts#L115)

Zod schema for social messaging channel configuration.

## Remarks

`channelMode` values other than `messaging` are only valid for WhatsApp channels.
