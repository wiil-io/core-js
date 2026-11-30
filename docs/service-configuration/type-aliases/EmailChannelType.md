[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / EmailChannelType

# Type Alias: EmailChannelType

```ts
type EmailChannelType = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  channelName?: string;
  recordingEnabled: boolean;
  isSystemChannel: boolean;
  channelIdentifier: string;
  deploymentType: EMAIL;
  configuration: {
     emailConfigurationId: string;
  };
};
```

Defined in: [src/core/service-configuration/interaction-channels.schema.ts:277](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/interaction-channels.schema.ts#L277)

Type definition for email channel.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L10) |
| <a id="channelname"></a> `channelName?` | `string` | [src/core/service-configuration/interaction-channels.schema.ts:153](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/interaction-channels.schema.ts#L153) |
| <a id="recordingenabled"></a> `recordingEnabled` | `boolean` | [src/core/service-configuration/interaction-channels.schema.ts:154](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/interaction-channels.schema.ts#L154) |
| <a id="issystemchannel"></a> `isSystemChannel` | `boolean` | [src/core/service-configuration/interaction-channels.schema.ts:155](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/interaction-channels.schema.ts#L155) |
| <a id="channelidentifier"></a> `channelIdentifier` | `string` | [src/core/service-configuration/interaction-channels.schema.ts:239](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/interaction-channels.schema.ts#L239) |
| <a id="deploymenttype"></a> `deploymentType` | [`EMAIL`](../../type-definitions/enumerations/DeploymentType.md#email) | [src/core/service-configuration/interaction-channels.schema.ts:240](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/interaction-channels.schema.ts#L240) |
| <a id="configuration"></a> `configuration` | \{ `emailConfigurationId`: `string`; \} | [src/core/service-configuration/interaction-channels.schema.ts:241](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/interaction-channels.schema.ts#L241) |
| `configuration.emailConfigurationId` | `string` | [src/core/service-configuration/interaction-channels.schema.ts:133](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/interaction-channels.schema.ts#L133) |
