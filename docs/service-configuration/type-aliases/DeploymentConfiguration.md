[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / DeploymentConfiguration

# Type Alias: DeploymentConfiguration

```ts
type DeploymentConfiguration = {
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
```

Defined in: [src/core/service-configuration/deployment-config.schema.ts:110](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/deployment-config.schema.ts#L110)

Type definition for Deployment Configuration.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L10) |
| <a id="projectid"></a> `projectId` | `string` | [src/core/service-configuration/deployment-config.schema.ts:88](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/deployment-config.schema.ts#L88) |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/service-configuration/deployment-config.schema.ts:89](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/deployment-config.schema.ts#L89) |
| <a id="deploymentchannelid"></a> `deploymentChannelId` | `string` | [src/core/service-configuration/deployment-config.schema.ts:90](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/deployment-config.schema.ts#L90) |
| <a id="deploymentname"></a> `deploymentName?` | `string` | [src/core/service-configuration/deployment-config.schema.ts:91](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/deployment-config.schema.ts#L91) |
| <a id="agentconfigurationid"></a> `agentConfigurationId` | `string` | [src/core/service-configuration/deployment-config.schema.ts:92](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/deployment-config.schema.ts#L92) |
| <a id="instructionconfigurationid"></a> `instructionConfigurationId` | `string` | [src/core/service-configuration/deployment-config.schema.ts:93](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/deployment-config.schema.ts#L93) |
| <a id="deploymentstatus"></a> `deploymentStatus` | [`DeploymentStatus`](../../type-definitions/enumerations/DeploymentStatus.md) | [src/core/service-configuration/deployment-config.schema.ts:94](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/deployment-config.schema.ts#L94) |
| <a id="provisioningtype"></a> `provisioningType?` | \| [`DIRECT`](../../type-definitions/enumerations/DeploymentProvisioningType.md#direct) \| [`CHAINED`](../../type-definitions/enumerations/DeploymentProvisioningType.md#chained) \| `null` | [src/core/service-configuration/deployment-config.schema.ts:95](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/deployment-config.schema.ts#L95) |
| <a id="provisioningconfigchainid"></a> `provisioningConfigChainId?` | `string` \| `null` | [src/core/service-configuration/deployment-config.schema.ts:96](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/deployment-config.schema.ts#L96) |
| <a id="isactive"></a> `isActive` | `boolean` | [src/core/service-configuration/deployment-config.schema.ts:97](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/deployment-config.schema.ts#L97) |
| <a id="widgetfaqs"></a> `widgetFaqs?` | `string`[] \| `null` | [src/core/service-configuration/deployment-config.schema.ts:98](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/deployment-config.schema.ts#L98) |
| <a id="supportdatacatalog"></a> `supportDataCatalog` | `boolean` | [src/core/service-configuration/deployment-config.schema.ts:99](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/deployment-config.schema.ts#L99) |
| <a id="issystemmanaged"></a> `isSystemManaged?` | `boolean` \| `null` | [src/core/service-configuration/deployment-config.schema.ts:100](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/deployment-config.schema.ts#L100) |
| <a id="channel"></a> `channel?` | \| \{ id: string; deploymentType: DeploymentType; recordingEnabled: boolean; isSystemChannel: boolean; channelIdentifier: string; createdAt?: number \| undefined; updatedAt?: number \| undefined; channelName?: string \| undefined; \} & (\{ ...; \} \| ... 4 more ... \| \{ ...; \}) \| `null` | [src/core/service-configuration/deployment-config.schema.ts:101](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/deployment-config.schema.ts#L101) |
| <a id="project"></a> `project?` | \| \{ `name`: `string`; `regionId?`: `string`; `description?`: `string`; `compliance?`: `string`[]; `isDefault`: `boolean`; `serviceStatus`: [`ServiceStatus`](../../type-definitions/enumerations/ServiceStatus.md); `metadata?`: `Record`\<`string`, `any`\>; `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; \} \| `null` | [src/core/service-configuration/deployment-config.schema.ts:102](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/deployment-config.schema.ts#L102) |
| <a id="agent"></a> `agent?` | \| \{ `id`: `string`; `name`: `string`; `modelId`: `string`; `textProcessingModelId?`: `string` \| `null`; `defaultFunctionState`: [`LLMType`](../../type-definitions/enumerations/LLMType.md); `createdAt?`: `number` \| `null`; `instructionConfigurationId`: `string`; \} \| `null` | [src/core/service-configuration/deployment-config.schema.ts:103](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/deployment-config.schema.ts#L103) |
| <a id="instruction"></a> `instruction?` | \| \{ `id`: `string`; `instructionName`: `string`; `role`: `string`; \} \| `null` | [src/core/service-configuration/deployment-config.schema.ts:104](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/deployment-config.schema.ts#L104) |
