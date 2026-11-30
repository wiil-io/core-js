[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / DeploymentChannelInfo

# Type Alias: DeploymentChannelInfo

```ts
type DeploymentChannelInfo = {
  id: string;
  deploymentType: DeploymentType;
  channelName?: string;
  recordingEnabled: boolean;
  channelIdentifier: string;
  deployment:   | {
     id: string;
     projectId: string;
     deploymentChannelId: string;
     deploymentName?: string;
     agentConfigurationId: string;
     instructionConfigurationId: string;
     provisioningConfigChainId?: string | null;
     provisioningType?:   | DIRECT
        | CHAINED
        | null;
     deploymentStatus: DeploymentStatus;
     isActive: boolean;
     project?: any;
     agent?: any;
     instruction?: any;
     createdAt: number;
   }
     | null;
} & 
  | {
  deploymentType: CALLS;
  configuration: {
     phoneConfigurationId: string;
     hasForwardingEnabled: boolean;
     forwardingPhoneNumber?: string | null;
  };
}
  | {
  deploymentType: SMS;
  configuration: {
     phoneConfigurationId: string;
     hasForwardingEnabled: boolean;
     forwardingPhoneNumber?: string | null;
  };
}
  | {
  deploymentType: WEB;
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
  configuration: {
     packageName: string;
     platform: MobilePlatform;
  };
}
  | {
  deploymentType: SOCIAL_MESSAGING;
  configuration: {
     socialMessagingConfigurationId: string;
     channelType: SocialChannelType;
     channelMode: SocialMessagingChannelMode;
  };
}
  | {
  deploymentType: EMAIL;
  configuration: {
     emailConfigurationId: string;
  };
};
```

Defined in: [src/core/service-configuration/interaction-channels.schema.ts:485](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/interaction-channels.schema.ts#L485)

Type definition for deployment channel with deployment information.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| `id` | `string` | [src/core/service-configuration/interaction-channels.schema.ts:459](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/interaction-channels.schema.ts#L459) |
| `deploymentType` | [`DeploymentType`](../../type-definitions/enumerations/DeploymentType.md) | [src/core/service-configuration/interaction-channels.schema.ts:460](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/interaction-channels.schema.ts#L460) |
| `channelName?` | `string` | [src/core/service-configuration/interaction-channels.schema.ts:461](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/interaction-channels.schema.ts#L461) |
| `recordingEnabled` | `boolean` | [src/core/service-configuration/interaction-channels.schema.ts:462](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/interaction-channels.schema.ts#L462) |
| `channelIdentifier` | `string` | [src/core/service-configuration/interaction-channels.schema.ts:463](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/interaction-channels.schema.ts#L463) |
| `deployment` | \| \{ `id`: `string`; `projectId`: `string`; `deploymentChannelId`: `string`; `deploymentName?`: `string`; `agentConfigurationId`: `string`; `instructionConfigurationId`: `string`; `provisioningConfigChainId?`: `string` \| `null`; `provisioningType?`: \| [`DIRECT`](../../type-definitions/enumerations/DeploymentProvisioningType.md#direct) \| [`CHAINED`](../../type-definitions/enumerations/DeploymentProvisioningType.md#chained) \| `null`; `deploymentStatus`: [`DeploymentStatus`](../../type-definitions/enumerations/DeploymentStatus.md); `isActive`: `boolean`; `project?`: `any`; `agent?`: `any`; `instruction?`: `any`; `createdAt`: `number`; \} \| `null` | [src/core/service-configuration/interaction-channels.schema.ts:464](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/interaction-channels.schema.ts#L464) |
