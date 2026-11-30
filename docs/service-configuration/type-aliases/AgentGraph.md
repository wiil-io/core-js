[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / AgentGraph

# Type Alias: AgentGraph

```ts
type AgentGraph = {
  agent: {
     id: string;
     createdAt?: number;
     updatedAt?: number;
     modelId: string;
     name: string;
     defaultFunctionState: LLMType;
     usesWiilSupportModel: boolean;
     requiredModelConfig?: Record<string, any>;
     isDefault: boolean;
     useCustomModel: boolean;
     textProcessingModelId?: string | null;
     instructionConfigurationId: string;
     assistantType: AssistantType;
     disableMultiMode?: boolean | null;
     enableAutomaticLanguageSwitch?: boolean | null;
     supportLanguages?: string[] | null;
     call_transfer_config?:   | {
        bridgeId: string;
        destinationType: HandoverDestinationType;
      }[]
        | null;
     metadata?: Record<string, any>;
     model?: {
        modelId: string;
        proprietor: SupportedProprietor;
        name: string;
        provider_model_id: string;
        description: string;
        type: LLMType;
        discontinued: boolean;
        supportedVoices?:   | {
           voiceId: string;
           name: string;
           description: string;
           gender: "female" | "male" | "neutral";
           language?: string | null;
           isDefault: boolean;
         }[]
           | null;
        supportLanguages?:   | {
           languageId: string;
           name: string;
           code: string;
           isDefault: boolean;
           isExperimental: boolean;
         }[]
           | null;
     };
  };
  instruction?:   | {
     id: string;
     createdAt?: number;
     updatedAt?: number;
     instructionName: string;
     role: string;
     introductionMessage?: string;
     instructions: string;
     guardrails: string;
     requiredSkills?: string[];
     validationRules?: Record<string, any>;
     serviceId?: string;
     supportedServices: BusinessSupportServices[];
     tools?: string[];
     isTemplate: boolean;
     isPrimary: boolean;
     metadata?: Record<string, any>;
     knowledgeSourceIds: string[];
     knowledgeSources: {
        id: string;
        updatedAt?: number;
        name: string;
        sourceType: KnowledgeTypes;
        request_success: boolean;
        processingStatus: KnowledgeBaseProcessingStatus;
        content?: string | null;
        prepped_content?: string | null;
        content_path?: string | null;
        prepped_content_path?: string | null;
        original_content_url?: string | null;
        stored_content_url?: string | null;
        prepped_content_url?: string | null;
        content_size?: number;
        prepped_content_size?: number;
        storage_tier: StorageTier;
        createdAt: number | null;
        last_accessed?: number;
        access_count: number;
        is_compressed: boolean;
        compression_ratio?: number;
        metadata: Record<string, any>;
        original_content_type?: string | null;
        content_hash?: string | null;
     }[];
     activeDeployments: number;
     isSystemManaged?: boolean | null;
   }
     | null;
  knowledgeSources: {
     id: string;
     updatedAt?: number;
     name: string;
     sourceType: KnowledgeTypes;
     request_success: boolean;
     processingStatus: KnowledgeBaseProcessingStatus;
     content?: string | null;
     prepped_content?: string | null;
     content_path?: string | null;
     prepped_content_path?: string | null;
     original_content_url?: string | null;
     stored_content_url?: string | null;
     prepped_content_url?: string | null;
     content_size?: number;
     prepped_content_size?: number;
     storage_tier: StorageTier;
     createdAt: number | null;
     last_accessed?: number;
     access_count: number;
     is_compressed: boolean;
     compression_ratio?: number;
     metadata: Record<string, any>;
     original_content_type?: string | null;
     content_hash?: string | null;
  }[];
  deployments: {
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
  }[];
};
```

Defined in: [src/core/service-configuration/agent-graph.schema.ts:54](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/agent-graph.schema.ts#L54)

Full read-only agent graph.

Root: AgentConfiguration
  ├── instruction: InstructionConfiguration
  │     └── knowledgeSources: KnowledgeSource[]
  └── deployments: AgentDeploymentNode[]
        └── channel: DeploymentChannel

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="agent"></a> `agent` | \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `modelId`: `string`; `name`: `string`; `defaultFunctionState`: [`LLMType`](../../type-definitions/enumerations/LLMType.md); `usesWiilSupportModel`: `boolean`; `requiredModelConfig?`: `Record`\<`string`, `any`\>; `isDefault`: `boolean`; `useCustomModel`: `boolean`; `textProcessingModelId?`: `string` \| `null`; `instructionConfigurationId`: `string`; `assistantType`: [`AssistantType`](../../type-definitions/enumerations/AssistantType.md); `disableMultiMode?`: `boolean` \| `null`; `enableAutomaticLanguageSwitch?`: `boolean` \| `null`; `supportLanguages?`: `string`[] \| `null`; `call_transfer_config?`: \| \{ `bridgeId`: `string`; `destinationType`: [`HandoverDestinationType`](../enumerations/HandoverDestinationType.md); \}[] \| `null`; `metadata?`: `Record`\<`string`, `any`\>; `model?`: \{ `modelId`: `string`; `proprietor`: [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md); `name`: `string`; `provider_model_id`: `string`; `description`: `string`; `type`: [`LLMType`](../../type-definitions/enumerations/LLMType.md); `discontinued`: `boolean`; `supportedVoices?`: \| \{ `voiceId`: `string`; `name`: `string`; `description`: `string`; `gender`: `"female"` \| `"male"` \| `"neutral"`; `language?`: `string` \| `null`; `isDefault`: `boolean`; \}[] \| `null`; `supportLanguages?`: \| \{ `languageId`: `string`; `name`: `string`; `code`: `string`; `isDefault`: `boolean`; `isExperimental`: `boolean`; \}[] \| `null`; \}; \} | [src/core/service-configuration/agent-graph.schema.ts:43](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/agent-graph.schema.ts#L43) |
| `agent.id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L8) |
| `agent.createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L9) |
| `agent.updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L10) |
| `agent.modelId` | `string` | [src/core/service-configuration/agent-config.schema.ts:83](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/agent-config.schema.ts#L83) |
| `agent.name` | `string` | [src/core/service-configuration/agent-config.schema.ts:84](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/agent-config.schema.ts#L84) |
| `agent.defaultFunctionState` | [`LLMType`](../../type-definitions/enumerations/LLMType.md) | [src/core/service-configuration/agent-config.schema.ts:85](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/agent-config.schema.ts#L85) |
| `agent.usesWiilSupportModel` | `boolean` | [src/core/service-configuration/agent-config.schema.ts:86](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/agent-config.schema.ts#L86) |
| `agent.requiredModelConfig?` | `Record`\<`string`, `any`\> | [src/core/service-configuration/agent-config.schema.ts:87](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/agent-config.schema.ts#L87) |
| `agent.isDefault` | `boolean` | [src/core/service-configuration/agent-config.schema.ts:88](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/agent-config.schema.ts#L88) |
| `agent.useCustomModel` | `boolean` | [src/core/service-configuration/agent-config.schema.ts:89](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/agent-config.schema.ts#L89) |
| `agent.textProcessingModelId?` | `string` \| `null` | [src/core/service-configuration/agent-config.schema.ts:90](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/agent-config.schema.ts#L90) |
| `agent.instructionConfigurationId` | `string` | [src/core/service-configuration/agent-config.schema.ts:91](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/agent-config.schema.ts#L91) |
| `agent.assistantType` | [`AssistantType`](../../type-definitions/enumerations/AssistantType.md) | [src/core/service-configuration/agent-config.schema.ts:92](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/agent-config.schema.ts#L92) |
| `agent.disableMultiMode?` | `boolean` \| `null` | [src/core/service-configuration/agent-config.schema.ts:93](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/agent-config.schema.ts#L93) |
| `agent.enableAutomaticLanguageSwitch?` | `boolean` \| `null` | [src/core/service-configuration/agent-config.schema.ts:94](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/agent-config.schema.ts#L94) |
| `agent.supportLanguages?` | `string`[] \| `null` | [src/core/service-configuration/agent-config.schema.ts:95](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/agent-config.schema.ts#L95) |
| `agent.call_transfer_config?` | \| \{ `bridgeId`: `string`; `destinationType`: [`HandoverDestinationType`](../enumerations/HandoverDestinationType.md); \}[] \| `null` | [src/core/service-configuration/agent-config.schema.ts:96](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/agent-config.schema.ts#L96) |
| `agent.metadata?` | `Record`\<`string`, `any`\> | [src/core/service-configuration/agent-config.schema.ts:97](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/agent-config.schema.ts#L97) |
| `agent.model?` | \{ `modelId`: `string`; `proprietor`: [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md); `name`: `string`; `provider_model_id`: `string`; `description`: `string`; `type`: [`LLMType`](../../type-definitions/enumerations/LLMType.md); `discontinued`: `boolean`; `supportedVoices?`: \| \{ `voiceId`: `string`; `name`: `string`; `description`: `string`; `gender`: `"female"` \| `"male"` \| `"neutral"`; `language?`: `string` \| `null`; `isDefault`: `boolean`; \}[] \| `null`; `supportLanguages?`: \| \{ `languageId`: `string`; `name`: `string`; `code`: `string`; `isDefault`: `boolean`; `isExperimental`: `boolean`; \}[] \| `null`; \} | [src/core/service-configuration/agent-config.schema.ts:98](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/agent-config.schema.ts#L98) |
| `agent.model.modelId` | `string` | [src/core/service-configuration/support-llm.ts:66](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/support-llm.ts#L66) |
| `agent.model.proprietor` | [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md) | [src/core/service-configuration/support-llm.ts:67](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/support-llm.ts#L67) |
| `agent.model.name` | `string` | [src/core/service-configuration/support-llm.ts:68](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/support-llm.ts#L68) |
| `agent.model.provider_model_id` | `string` | [src/core/service-configuration/support-llm.ts:69](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/support-llm.ts#L69) |
| `agent.model.description` | `string` | [src/core/service-configuration/support-llm.ts:70](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/support-llm.ts#L70) |
| `agent.model.type` | [`LLMType`](../../type-definitions/enumerations/LLMType.md) | [src/core/service-configuration/support-llm.ts:71](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/support-llm.ts#L71) |
| `agent.model.discontinued` | `boolean` | [src/core/service-configuration/support-llm.ts:72](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/support-llm.ts#L72) |
| `agent.model.supportedVoices?` | \| \{ `voiceId`: `string`; `name`: `string`; `description`: `string`; `gender`: `"female"` \| `"male"` \| `"neutral"`; `language?`: `string` \| `null`; `isDefault`: `boolean`; \}[] \| `null` | [src/core/service-configuration/support-llm.ts:73](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/support-llm.ts#L73) |
| `agent.model.supportLanguages?` | \| \{ `languageId`: `string`; `name`: `string`; `code`: `string`; `isDefault`: `boolean`; `isExperimental`: `boolean`; \}[] \| `null` | [src/core/service-configuration/support-llm.ts:74](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/support-llm.ts#L74) |
| <a id="instruction"></a> `instruction?` | \| \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `instructionName`: `string`; `role`: `string`; `introductionMessage?`: `string`; `instructions`: `string`; `guardrails`: `string`; `requiredSkills?`: `string`[]; `validationRules?`: `Record`\<`string`, `any`\>; `serviceId?`: `string`; `supportedServices`: [`BusinessSupportServices`](../../type-definitions/enumerations/BusinessSupportServices.md)[]; `tools?`: `string`[]; `isTemplate`: `boolean`; `isPrimary`: `boolean`; `metadata?`: `Record`\<`string`, `any`\>; `knowledgeSourceIds`: `string`[]; `knowledgeSources`: \{ `id`: `string`; `updatedAt?`: `number`; `name`: `string`; `sourceType`: [`KnowledgeTypes`](../../type-definitions/enumerations/KnowledgeTypes.md); `request_success`: `boolean`; `processingStatus`: [`KnowledgeBaseProcessingStatus`](../../type-definitions/enumerations/KnowledgeBaseProcessingStatus.md); `content?`: `string` \| `null`; `prepped_content?`: `string` \| `null`; `content_path?`: `string` \| `null`; `prepped_content_path?`: `string` \| `null`; `original_content_url?`: `string` \| `null`; `stored_content_url?`: `string` \| `null`; `prepped_content_url?`: `string` \| `null`; `content_size?`: `number`; `prepped_content_size?`: `number`; `storage_tier`: [`StorageTier`](../../type-definitions/enumerations/StorageTier.md); `createdAt`: `number` \| `null`; `last_accessed?`: `number`; `access_count`: `number`; `is_compressed`: `boolean`; `compression_ratio?`: `number`; `metadata`: `Record`\<`string`, `any`\>; `original_content_type?`: `string` \| `null`; `content_hash?`: `string` \| `null`; \}[]; `activeDeployments`: `number`; `isSystemManaged?`: `boolean` \| `null`; \} \| `null` | [src/core/service-configuration/agent-graph.schema.ts:44](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/agent-graph.schema.ts#L44) |
| <a id="knowledgesources"></a> `knowledgeSources` | \{ `id`: `string`; `updatedAt?`: `number`; `name`: `string`; `sourceType`: [`KnowledgeTypes`](../../type-definitions/enumerations/KnowledgeTypes.md); `request_success`: `boolean`; `processingStatus`: [`KnowledgeBaseProcessingStatus`](../../type-definitions/enumerations/KnowledgeBaseProcessingStatus.md); `content?`: `string` \| `null`; `prepped_content?`: `string` \| `null`; `content_path?`: `string` \| `null`; `prepped_content_path?`: `string` \| `null`; `original_content_url?`: `string` \| `null`; `stored_content_url?`: `string` \| `null`; `prepped_content_url?`: `string` \| `null`; `content_size?`: `number`; `prepped_content_size?`: `number`; `storage_tier`: [`StorageTier`](../../type-definitions/enumerations/StorageTier.md); `createdAt`: `number` \| `null`; `last_accessed?`: `number`; `access_count`: `number`; `is_compressed`: `boolean`; `compression_ratio?`: `number`; `metadata`: `Record`\<`string`, `any`\>; `original_content_type?`: `string` \| `null`; `content_hash?`: `string` \| `null`; \}[] | [src/core/service-configuration/agent-graph.schema.ts:45](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/agent-graph.schema.ts#L45) |
| <a id="deployments"></a> `deployments` | \{ `deployment`: \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `projectId`: `string`; `locationId?`: `string` \| `null`; `deploymentChannelId`: `string`; `deploymentName?`: `string`; `agentConfigurationId`: `string`; `instructionConfigurationId`: `string`; `deploymentStatus`: [`DeploymentStatus`](../../type-definitions/enumerations/DeploymentStatus.md); `provisioningType?`: \| [`DIRECT`](../../type-definitions/enumerations/DeploymentProvisioningType.md#direct) \| [`CHAINED`](../../type-definitions/enumerations/DeploymentProvisioningType.md#chained) \| `null`; `provisioningConfigChainId?`: `string` \| `null`; `isActive`: `boolean`; `widgetFaqs?`: `string`[] \| `null`; `supportDataCatalog`: `boolean`; `isSystemManaged?`: `boolean` \| `null`; `channel?`: \| \{ id: string; deploymentType: DeploymentType; recordingEnabled: boolean; isSystemChannel: boolean; channelIdentifier: string; createdAt?: number \| undefined; updatedAt?: number \| undefined; channelName?: string \| undefined; \} & (\{ ...; \} \| ... 4 more ... \| \{ ...; \}) \| `null`; `project?`: \| \{ `name`: `string`; `regionId?`: `string`; `description?`: `string`; `compliance?`: `string`[]; `isDefault`: `boolean`; `serviceStatus`: [`ServiceStatus`](../../type-definitions/enumerations/ServiceStatus.md); `metadata?`: `Record`\<`string`, `any`\>; `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; \} \| `null`; `agent?`: \| \{ `id`: `string`; `name`: `string`; `modelId`: `string`; `textProcessingModelId?`: `string` \| `null`; `defaultFunctionState`: [`LLMType`](../../type-definitions/enumerations/LLMType.md); `createdAt?`: `number` \| `null`; `instructionConfigurationId`: `string`; \} \| `null`; `instruction?`: \| \{ `id`: `string`; `instructionName`: `string`; `role`: `string`; \} \| `null`; \}; `channel?`: \| \{ id: string; deploymentType: DeploymentType; recordingEnabled: boolean; isSystemChannel: boolean; channelIdentifier: string; createdAt?: number \| undefined; updatedAt?: number \| undefined; channelName?: string \| undefined; \} & (\{ ...; \} \| ... 4 more ... \| \{ ...; \}) \| `null`; \}[] | [src/core/service-configuration/agent-graph.schema.ts:46](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/agent-graph.schema.ts#L46) |
