[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / SocialMessagingChannelType

# Type Alias: SocialMessagingChannelType

```ts
type SocialMessagingChannelType = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  channelName?: string;
  recordingEnabled: boolean;
  isSystemChannel: boolean;
  channelIdentifier: string;
  deploymentType: SOCIAL_MESSAGING;
  configuration: {
     socialMessagingConfigurationId: string;
     channelType: SocialChannelType;
     channelMode: SocialMessagingChannelMode;
  };
};
```

Defined in: [src/core/service-configuration/interaction-channels.schema.ts:272](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/interaction-channels.schema.ts#L272)

Type definition for social messaging channel.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L10) |
| <a id="channelname"></a> `channelName?` | `string` | [src/core/service-configuration/interaction-channels.schema.ts:153](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/interaction-channels.schema.ts#L153) |
| <a id="recordingenabled"></a> `recordingEnabled` | `boolean` | [src/core/service-configuration/interaction-channels.schema.ts:154](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/interaction-channels.schema.ts#L154) |
| <a id="issystemchannel"></a> `isSystemChannel` | `boolean` | [src/core/service-configuration/interaction-channels.schema.ts:155](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/interaction-channels.schema.ts#L155) |
| <a id="channelidentifier"></a> `channelIdentifier` | `string` | [src/core/service-configuration/interaction-channels.schema.ts:230](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/interaction-channels.schema.ts#L230) |
| <a id="deploymenttype"></a> `deploymentType` | [`SOCIAL_MESSAGING`](../../type-definitions/enumerations/DeploymentType.md#social_messaging) | [src/core/service-configuration/interaction-channels.schema.ts:231](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/interaction-channels.schema.ts#L231) |
| <a id="configuration"></a> `configuration` | \{ `socialMessagingConfigurationId`: `string`; `channelType`: [`SocialChannelType`](../enumerations/SocialChannelType.md); `channelMode`: [`SocialMessagingChannelMode`](../enumerations/SocialMessagingChannelMode.md); \} | [src/core/service-configuration/interaction-channels.schema.ts:232](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/interaction-channels.schema.ts#L232) |
| `configuration.socialMessagingConfigurationId` | `string` | [src/core/service-configuration/interaction-channels.schema.ts:116](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/interaction-channels.schema.ts#L116) |
| `configuration.channelType` | [`SocialChannelType`](../enumerations/SocialChannelType.md) | [src/core/service-configuration/interaction-channels.schema.ts:117](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/interaction-channels.schema.ts#L117) |
| `configuration.channelMode` | [`SocialMessagingChannelMode`](../enumerations/SocialMessagingChannelMode.md) | [src/core/service-configuration/interaction-channels.schema.ts:118](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/interaction-channels.schema.ts#L118) |
