[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / DeploymentChannelType

# Type Alias: DeploymentChannelType

```ts
type DeploymentChannelType = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  deploymentType: DeploymentType;
  channelName?: string;
  recordingEnabled: boolean;
  isSystemChannel: boolean;
  channelIdentifier: string;
} & 
  | {
  deploymentType: CALLS;
  channelIdentifier: string;
  configuration: {
     phoneConfigurationId: string;
     hasForwardingEnabled: boolean;
     forwardingPhoneNumber?: string | null;
  };
}
  | {
  deploymentType: SMS;
  channelIdentifier: string;
  configuration: {
     phoneConfigurationId: string;
     hasForwardingEnabled: boolean;
     forwardingPhoneNumber?: string | null;
  };
}
  | {
  deploymentType: WEB;
  channelIdentifier: string;
  allowedOrigins?: string[];
  configuration: {
     communicationType: OttCommunicationType;
     customCssUrl: string | null;
     widgetConfiguration?: {
        position: "left" | "right";
        theme?: "custom" | "light" | "dark" | null;
        customTheme: Record<string, string>;
     };
  };
}
  | {
  deploymentType: MOBILE;
  channelIdentifier: string;
  configuration: {
     packageName: string;
     platform: MobilePlatform;
  };
}
  | {
  deploymentType: SOCIAL_MESSAGING;
  channelIdentifier: string;
  configuration: {
     socialMessagingConfigurationId: string;
     channelType: SocialChannelType;
     channelMode: SocialMessagingChannelMode;
  };
}
  | {
  deploymentType: EMAIL;
  channelIdentifier: string;
  configuration: {
     emailConfigurationId: string;
  };
};
```

Defined in: [src/core/service-configuration/interaction-channels.schema.ts:433](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/interaction-channels.schema.ts#L433)

Type definition for deployment channel (alias).

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/base.schema.ts#L8) |
| `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/base.schema.ts#L9) |
| `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/base.schema.ts#L10) |
| `deploymentType` | [`DeploymentType`](../../type-definitions/enumerations/DeploymentType.md) | [src/core/service-configuration/interaction-channels.schema.ts:152](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/interaction-channels.schema.ts#L152) |
| `channelName?` | `string` | [src/core/service-configuration/interaction-channels.schema.ts:153](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/interaction-channels.schema.ts#L153) |
| `recordingEnabled` | `boolean` | [src/core/service-configuration/interaction-channels.schema.ts:154](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/interaction-channels.schema.ts#L154) |
| `isSystemChannel` | `boolean` | [src/core/service-configuration/interaction-channels.schema.ts:155](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/interaction-channels.schema.ts#L155) |
| `channelIdentifier` | `string` | [src/core/service-configuration/interaction-channels.schema.ts:388](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/interaction-channels.schema.ts#L388) |
