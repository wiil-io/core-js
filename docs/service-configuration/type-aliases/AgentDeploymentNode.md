[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / AgentDeploymentNode

# Type Alias: AgentDeploymentNode

```ts
type AgentDeploymentNode = {
  deployment: {
     id: string;
     createdAt?: number;
     updatedAt?: number;
     projectId: string;
     locationId?: string | null;
     deploymentChannelId: string;
     deploymentName?: string;
     agentConfigurationId: string;
     instructionConfigurationId: string;
     deploymentStatus: DeploymentStatus;
     provisioningType?:   | DIRECT
        | CHAINED
        | null;
     provisioningConfigChainId?: string | null;
     isActive: boolean;
     widgetFaqs?: string[] | null;
     supportDataCatalog: boolean;
     isSystemManaged?: boolean | null;
     channel?:   | { id: string; deploymentType: DeploymentType; recordingEnabled: boolean; isSystemChannel: boolean; channelIdentifier: string; createdAt?: number | undefined; updatedAt?: number | undefined; channelName?: string | undefined; } & ({ ...; } | ... 4 more ... | { ...; })
        | null;
     project?:   | {
        name: string;
        regionId?: string;
        description?: string;
        compliance?: string[];
        isDefault: boolean;
        serviceStatus: ServiceStatus;
        metadata?: Record<string, any>;
        id: string;
        createdAt?: number;
        updatedAt?: number;
      }
        | null;
     agent?:   | {
        id: string;
        name: string;
        modelId: string;
        textProcessingModelId?: string | null;
        defaultFunctionState: LLMType;
        createdAt?: number | null;
        instructionConfigurationId: string;
      }
        | null;
     instruction?:   | {
        id: string;
        instructionName: string;
        role: string;
      }
        | null;
  };
  channel?:   | { id: string; deploymentType: DeploymentType; recordingEnabled: boolean; isSystemChannel: boolean; channelIdentifier: string; createdAt?: number | undefined; updatedAt?: number | undefined; channelName?: string | undefined; } & ({ ...; } | ... 4 more ... | { ...; })
     | null;
};
```

Defined in: [src/core/service-configuration/agent-graph.schema.ts:53](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/agent-graph.schema.ts#L53)

A single deployment node within the agent graph, pairing a deployment
configuration with its resolved channel.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="deployment"></a> `deployment` | \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `projectId`: `string`; `locationId?`: `string` \| `null`; `deploymentChannelId`: `string`; `deploymentName?`: `string`; `agentConfigurationId`: `string`; `instructionConfigurationId`: `string`; `deploymentStatus`: [`DeploymentStatus`](../../type-definitions/enumerations/DeploymentStatus.md); `provisioningType?`: \| [`DIRECT`](../../type-definitions/enumerations/DeploymentProvisioningType.md#direct) \| [`CHAINED`](../../type-definitions/enumerations/DeploymentProvisioningType.md#chained) \| `null`; `provisioningConfigChainId?`: `string` \| `null`; `isActive`: `boolean`; `widgetFaqs?`: `string`[] \| `null`; `supportDataCatalog`: `boolean`; `isSystemManaged?`: `boolean` \| `null`; `channel?`: \| \{ id: string; deploymentType: DeploymentType; recordingEnabled: boolean; isSystemChannel: boolean; channelIdentifier: string; createdAt?: number \| undefined; updatedAt?: number \| undefined; channelName?: string \| undefined; \} & (\{ ...; \} \| ... 4 more ... \| \{ ...; \}) \| `null`; `project?`: \| \{ `name`: `string`; `regionId?`: `string`; `description?`: `string`; `compliance?`: `string`[]; `isDefault`: `boolean`; `serviceStatus`: [`ServiceStatus`](../../type-definitions/enumerations/ServiceStatus.md); `metadata?`: `Record`\<`string`, `any`\>; `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; \} \| `null`; `agent?`: \| \{ `id`: `string`; `name`: `string`; `modelId`: `string`; `textProcessingModelId?`: `string` \| `null`; `defaultFunctionState`: [`LLMType`](../../type-definitions/enumerations/LLMType.md); `createdAt?`: `number` \| `null`; `instructionConfigurationId`: `string`; \} \| `null`; `instruction?`: \| \{ `id`: `string`; `instructionName`: `string`; `role`: `string`; \} \| `null`; \} | [src/core/service-configuration/agent-graph.schema.ts:29](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/agent-graph.schema.ts#L29) |
| `deployment.id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/base.schema.ts#L8) |
| `deployment.createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/base.schema.ts#L9) |
| `deployment.updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/base.schema.ts#L10) |
| `deployment.projectId` | `string` | [src/core/service-configuration/deployment-config.schema.ts:88](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/deployment-config.schema.ts#L88) |
| `deployment.locationId?` | `string` \| `null` | [src/core/service-configuration/deployment-config.schema.ts:89](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/deployment-config.schema.ts#L89) |
| `deployment.deploymentChannelId` | `string` | [src/core/service-configuration/deployment-config.schema.ts:90](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/deployment-config.schema.ts#L90) |
| `deployment.deploymentName?` | `string` | [src/core/service-configuration/deployment-config.schema.ts:91](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/deployment-config.schema.ts#L91) |
| `deployment.agentConfigurationId` | `string` | [src/core/service-configuration/deployment-config.schema.ts:92](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/deployment-config.schema.ts#L92) |
| `deployment.instructionConfigurationId` | `string` | [src/core/service-configuration/deployment-config.schema.ts:93](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/deployment-config.schema.ts#L93) |
| `deployment.deploymentStatus` | [`DeploymentStatus`](../../type-definitions/enumerations/DeploymentStatus.md) | [src/core/service-configuration/deployment-config.schema.ts:94](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/deployment-config.schema.ts#L94) |
| `deployment.provisioningType?` | \| [`DIRECT`](../../type-definitions/enumerations/DeploymentProvisioningType.md#direct) \| [`CHAINED`](../../type-definitions/enumerations/DeploymentProvisioningType.md#chained) \| `null` | [src/core/service-configuration/deployment-config.schema.ts:95](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/deployment-config.schema.ts#L95) |
| `deployment.provisioningConfigChainId?` | `string` \| `null` | [src/core/service-configuration/deployment-config.schema.ts:96](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/deployment-config.schema.ts#L96) |
| `deployment.isActive` | `boolean` | [src/core/service-configuration/deployment-config.schema.ts:97](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/deployment-config.schema.ts#L97) |
| `deployment.widgetFaqs?` | `string`[] \| `null` | [src/core/service-configuration/deployment-config.schema.ts:98](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/deployment-config.schema.ts#L98) |
| `deployment.supportDataCatalog` | `boolean` | [src/core/service-configuration/deployment-config.schema.ts:99](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/deployment-config.schema.ts#L99) |
| `deployment.isSystemManaged?` | `boolean` \| `null` | [src/core/service-configuration/deployment-config.schema.ts:100](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/deployment-config.schema.ts#L100) |
| `deployment.channel?` | \| \{ id: string; deploymentType: DeploymentType; recordingEnabled: boolean; isSystemChannel: boolean; channelIdentifier: string; createdAt?: number \| undefined; updatedAt?: number \| undefined; channelName?: string \| undefined; \} & (\{ ...; \} \| ... 4 more ... \| \{ ...; \}) \| `null` | [src/core/service-configuration/deployment-config.schema.ts:101](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/deployment-config.schema.ts#L101) |
| `deployment.project?` | \| \{ `name`: `string`; `regionId?`: `string`; `description?`: `string`; `compliance?`: `string`[]; `isDefault`: `boolean`; `serviceStatus`: [`ServiceStatus`](../../type-definitions/enumerations/ServiceStatus.md); `metadata?`: `Record`\<`string`, `any`\>; `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; \} \| `null` | [src/core/service-configuration/deployment-config.schema.ts:102](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/deployment-config.schema.ts#L102) |
| `deployment.agent?` | \| \{ `id`: `string`; `name`: `string`; `modelId`: `string`; `textProcessingModelId?`: `string` \| `null`; `defaultFunctionState`: [`LLMType`](../../type-definitions/enumerations/LLMType.md); `createdAt?`: `number` \| `null`; `instructionConfigurationId`: `string`; \} \| `null` | [src/core/service-configuration/deployment-config.schema.ts:103](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/deployment-config.schema.ts#L103) |
| `deployment.instruction?` | \| \{ `id`: `string`; `instructionName`: `string`; `role`: `string`; \} \| `null` | [src/core/service-configuration/deployment-config.schema.ts:104](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/deployment-config.schema.ts#L104) |
| <a id="channel"></a> `channel?` | \| \{ id: string; deploymentType: DeploymentType; recordingEnabled: boolean; isSystemChannel: boolean; channelIdentifier: string; createdAt?: number \| undefined; updatedAt?: number \| undefined; channelName?: string \| undefined; \} & (\{ ...; \} \| ... 4 more ... \| \{ ...; \}) \| `null` | [src/core/service-configuration/agent-graph.schema.ts:30](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/agent-graph.schema.ts#L30) |
