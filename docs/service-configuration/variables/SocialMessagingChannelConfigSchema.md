[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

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

Defined in: [src/core/service-configuration/interaction-channels.schema.ts:115](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/interaction-channels.schema.ts#L115)

Zod schema for social messaging channel configuration.

## Remarks

`channelMode` values other than `messaging` are only valid for WhatsApp channels.
