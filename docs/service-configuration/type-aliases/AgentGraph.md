[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.86**](../../README.md)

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
     useCustomModel: boolean;
     textProcessingModelId?: string | null;
     instructionConfigurationId: string;
     assistantType: AssistantType;
     call_transfer_config: {
        transfer_number: string;
        transfer_type: "blind" | "warm";
        transfer_conditions: string[];
     }[];
     metadata?: Record<string, any>;
     model?:   | {
        modelId: string;
        proprietor: SupportedProprietor;
        name: string;
        provider_model_id?: string;
        description: string;
        type: LLMType;
        discontinued: boolean;
        supportedVoices?:   | {
           voiceId: string;
           name: string;
           description: string;
           gender: "neutral" | "male" | "female";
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
      }
        | null;
  };
  instruction?:   | {
     id: string;
     createdAt?: number;
     updatedAt?: number;
     instructionName: string;
     role: string;
     introductionMessage: string;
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
   }
     | null;
  knowledgeSources: {
     id: string;
     createdAt?: number;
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
        deploymentChannelId: string;
        deploymentName?: string;
        agentConfigurationId: string;
        instructionConfigurationId: string;
        deploymentStatus: DeploymentStatus;
        provisioningType: DeploymentProvisioningType;
        provisioningConfigChainId?: string | null;
        isActive: boolean;
        channel?:   | {
           id: string;
           createdAt?: number;
           updatedAt?: number;
           deploymentType: DeploymentType;
           channelName?: string;
           recordingEnabled: boolean;
           channelIdentifier: string;
           configuration:   | {
              phoneConfigurationId: string;
            }
              | {
              communicationType: OttCommunicationType;
              widgetConfiguration?: {
                 position: ... | ...;
                 customTheme: Record<..., ...>;
              };
            }
              | {
              packageName: string;
              platform: MobilePlatform;
            };
         }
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
           createdAt?: number;
           updatedAt?: number;
           modelId: string;
           name: string;
           defaultFunctionState: LLMType;
           usesWiilSupportModel: boolean;
           requiredModelConfig?: Record<string, any>;
           useCustomModel: boolean;
           textProcessingModelId?: string | null;
           instructionConfigurationId: string;
           assistantType: AssistantType;
           call_transfer_config: {
              transfer_number: string;
              transfer_type: "blind" | "warm";
              transfer_conditions: string[];
           }[];
           metadata?: Record<string, any>;
           model?:   | {
              modelId: string;
              proprietor: SupportedProprietor;
              name: string;
              provider_model_id?: string;
              description: string;
              type: LLMType;
              discontinued: boolean;
              supportedVoices?:   | {
                 voiceId: ...;
                 name: ...;
                 description: ...;
                 gender: ...;
                 language?: ...;
                 isDefault: ...;
               }[]
                 | null;
              supportLanguages?:   | {
                 languageId: ...;
                 name: ...;
                 code: ...;
                 isDefault: ...;
                 isExperimental: ...;
               }[]
                 | null;
            }
              | null;
         }
           | null;
        instruction?:   | {
           id: string;
           createdAt?: number;
           updatedAt?: number;
           instructionName: string;
           role: string;
           introductionMessage: string;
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
         }
           | null;
     };
     channel?:   | {
        id: string;
        createdAt?: number;
        updatedAt?: number;
        deploymentType: DeploymentType;
        channelName?: string;
        recordingEnabled: boolean;
        channelIdentifier: string;
        configuration:   | {
           phoneConfigurationId: string;
         }
           | {
           communicationType: OttCommunicationType;
           widgetConfiguration?: {
              position: "left" | "right";
              customTheme: Record<string, string>;
           };
         }
           | {
           packageName: string;
           platform: MobilePlatform;
         };
      }
        | null;
  }[];
};
```

Defined in: [src/core/service-configuration/agent-graph.schema.ts:54](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/service-configuration/agent-graph.schema.ts#L54)

Full read-only agent graph.

Root: AgentConfiguration
  ├── instruction: InstructionConfiguration
  │     └── knowledgeSources: KnowledgeSource[]
  └── deployments: AgentDeploymentNode[]
        └── channel: DeploymentChannel

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="agent"></a> `agent` | \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `modelId`: `string`; `name`: `string`; `defaultFunctionState`: [`LLMType`](../../type-definitions/enumerations/LLMType.md); `usesWiilSupportModel`: `boolean`; `requiredModelConfig?`: `Record`\<`string`, `any`\>; `useCustomModel`: `boolean`; `textProcessingModelId?`: `string` \| `null`; `instructionConfigurationId`: `string`; `assistantType`: [`AssistantType`](../../type-definitions/enumerations/AssistantType.md); `call_transfer_config`: \{ `transfer_number`: `string`; `transfer_type`: `"blind"` \| `"warm"`; `transfer_conditions`: `string`[]; \}[]; `metadata?`: `Record`\<`string`, `any`\>; `model?`: \| \{ `modelId`: `string`; `proprietor`: [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md); `name`: `string`; `provider_model_id?`: `string`; `description`: `string`; `type`: [`LLMType`](../../type-definitions/enumerations/LLMType.md); `discontinued`: `boolean`; `supportedVoices?`: \| \{ `voiceId`: `string`; `name`: `string`; `description`: `string`; `gender`: `"neutral"` \| `"male"` \| `"female"`; `language?`: `string` \| `null`; `isDefault`: `boolean`; \}[] \| `null`; `supportLanguages?`: \| \{ `languageId`: `string`; `name`: `string`; `code`: `string`; `isDefault`: `boolean`; `isExperimental`: `boolean`; \}[] \| `null`; \} \| `null`; \} | [src/core/service-configuration/agent-graph.schema.ts:43](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/service-configuration/agent-graph.schema.ts#L43) |
| `agent.id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/base.schema.ts#L8) |
| `agent.createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/base.schema.ts#L9) |
| `agent.updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/base.schema.ts#L10) |
| `agent.modelId` | `string` | [src/core/service-configuration/agent-config.schema.ts:79](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/service-configuration/agent-config.schema.ts#L79) |
| `agent.name` | `string` | [src/core/service-configuration/agent-config.schema.ts:80](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/service-configuration/agent-config.schema.ts#L80) |
| `agent.defaultFunctionState` | [`LLMType`](../../type-definitions/enumerations/LLMType.md) | [src/core/service-configuration/agent-config.schema.ts:81](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/service-configuration/agent-config.schema.ts#L81) |
| `agent.usesWiilSupportModel` | `boolean` | [src/core/service-configuration/agent-config.schema.ts:82](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/service-configuration/agent-config.schema.ts#L82) |
| `agent.requiredModelConfig?` | `Record`\<`string`, `any`\> | [src/core/service-configuration/agent-config.schema.ts:83](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/service-configuration/agent-config.schema.ts#L83) |
| `agent.useCustomModel` | `boolean` | [src/core/service-configuration/agent-config.schema.ts:84](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/service-configuration/agent-config.schema.ts#L84) |
| `agent.textProcessingModelId?` | `string` \| `null` | [src/core/service-configuration/agent-config.schema.ts:85](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/service-configuration/agent-config.schema.ts#L85) |
| `agent.instructionConfigurationId` | `string` | [src/core/service-configuration/agent-config.schema.ts:86](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/service-configuration/agent-config.schema.ts#L86) |
| `agent.assistantType` | [`AssistantType`](../../type-definitions/enumerations/AssistantType.md) | [src/core/service-configuration/agent-config.schema.ts:87](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/service-configuration/agent-config.schema.ts#L87) |
| `agent.call_transfer_config` | \{ `transfer_number`: `string`; `transfer_type`: `"blind"` \| `"warm"`; `transfer_conditions`: `string`[]; \}[] | [src/core/service-configuration/agent-config.schema.ts:88](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/service-configuration/agent-config.schema.ts#L88) |
| `agent.metadata?` | `Record`\<`string`, `any`\> | [src/core/service-configuration/agent-config.schema.ts:89](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/service-configuration/agent-config.schema.ts#L89) |
| `agent.model?` | \| \{ `modelId`: `string`; `proprietor`: [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md); `name`: `string`; `provider_model_id?`: `string`; `description`: `string`; `type`: [`LLMType`](../../type-definitions/enumerations/LLMType.md); `discontinued`: `boolean`; `supportedVoices?`: \| \{ `voiceId`: `string`; `name`: `string`; `description`: `string`; `gender`: `"neutral"` \| `"male"` \| `"female"`; `language?`: `string` \| `null`; `isDefault`: `boolean`; \}[] \| `null`; `supportLanguages?`: \| \{ `languageId`: `string`; `name`: `string`; `code`: `string`; `isDefault`: `boolean`; `isExperimental`: `boolean`; \}[] \| `null`; \} \| `null` | [src/core/service-configuration/agent-config.schema.ts:90](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/service-configuration/agent-config.schema.ts#L90) |
| <a id="instruction"></a> `instruction?` | \| \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `instructionName`: `string`; `role`: `string`; `introductionMessage`: `string`; `instructions`: `string`; `guardrails`: `string`; `requiredSkills?`: `string`[]; `validationRules?`: `Record`\<`string`, `any`\>; `serviceId?`: `string`; `supportedServices`: [`BusinessSupportServices`](../../type-definitions/enumerations/BusinessSupportServices.md)[]; `tools?`: `string`[]; `isTemplate`: `boolean`; `isPrimary`: `boolean`; `metadata?`: `Record`\<`string`, `any`\>; `knowledgeSourceIds`: `string`[]; \} \| `null` | [src/core/service-configuration/agent-graph.schema.ts:44](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/service-configuration/agent-graph.schema.ts#L44) |
| <a id="knowledgesources"></a> `knowledgeSources` | \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `name`: `string`; `sourceType`: [`KnowledgeTypes`](../../type-definitions/enumerations/KnowledgeTypes.md); `request_success`: `boolean`; `processingStatus`: [`KnowledgeBaseProcessingStatus`](../../type-definitions/enumerations/KnowledgeBaseProcessingStatus.md); `content?`: `string` \| `null`; `prepped_content?`: `string` \| `null`; `content_path?`: `string` \| `null`; `prepped_content_path?`: `string` \| `null`; `original_content_url?`: `string` \| `null`; `stored_content_url?`: `string` \| `null`; `prepped_content_url?`: `string` \| `null`; `content_size?`: `number`; `prepped_content_size?`: `number`; `storage_tier`: [`StorageTier`](../../type-definitions/enumerations/StorageTier.md); `last_accessed?`: `number`; `access_count`: `number`; `is_compressed`: `boolean`; `compression_ratio?`: `number`; `metadata`: `Record`\<`string`, `any`\>; `original_content_type?`: `string` \| `null`; `content_hash?`: `string` \| `null`; \}[] | [src/core/service-configuration/agent-graph.schema.ts:45](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/service-configuration/agent-graph.schema.ts#L45) |
| <a id="deployments"></a> `deployments` | \{ `deployment`: \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `projectId`: `string`; `deploymentChannelId`: `string`; `deploymentName?`: `string`; `agentConfigurationId`: `string`; `instructionConfigurationId`: `string`; `deploymentStatus`: [`DeploymentStatus`](../../type-definitions/enumerations/DeploymentStatus.md); `provisioningType`: [`DeploymentProvisioningType`](../../type-definitions/enumerations/DeploymentProvisioningType.md); `provisioningConfigChainId?`: `string` \| `null`; `isActive`: `boolean`; `channel?`: \| \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `deploymentType`: [`DeploymentType`](../../type-definitions/enumerations/DeploymentType.md); `channelName?`: `string`; `recordingEnabled`: `boolean`; `channelIdentifier`: `string`; `configuration`: \| \{ `phoneConfigurationId`: `string`; \} \| \{ `communicationType`: [`OttCommunicationType`](../../type-definitions/enumerations/OttCommunicationType.md); `widgetConfiguration?`: \{ `position`: ... \| ...; `customTheme`: `Record`\<..., ...\>; \}; \} \| \{ `packageName`: `string`; `platform`: [`MobilePlatform`](../../type-definitions/enumerations/MobilePlatform.md); \}; \} \| `null`; `project?`: \| \{ `name`: `string`; `regionId?`: `string`; `description?`: `string`; `compliance?`: `string`[]; `isDefault`: `boolean`; `serviceStatus`: [`ServiceStatus`](../../type-definitions/enumerations/ServiceStatus.md); `metadata?`: `Record`\<`string`, `any`\>; `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; \} \| `null`; `agent?`: \| \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `modelId`: `string`; `name`: `string`; `defaultFunctionState`: [`LLMType`](../../type-definitions/enumerations/LLMType.md); `usesWiilSupportModel`: `boolean`; `requiredModelConfig?`: `Record`\<`string`, `any`\>; `useCustomModel`: `boolean`; `textProcessingModelId?`: `string` \| `null`; `instructionConfigurationId`: `string`; `assistantType`: [`AssistantType`](../../type-definitions/enumerations/AssistantType.md); `call_transfer_config`: \{ `transfer_number`: `string`; `transfer_type`: `"blind"` \| `"warm"`; `transfer_conditions`: `string`[]; \}[]; `metadata?`: `Record`\<`string`, `any`\>; `model?`: \| \{ `modelId`: `string`; `proprietor`: [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md); `name`: `string`; `provider_model_id?`: `string`; `description`: `string`; `type`: [`LLMType`](../../type-definitions/enumerations/LLMType.md); `discontinued`: `boolean`; `supportedVoices?`: \| \{ `voiceId`: ...; `name`: ...; `description`: ...; `gender`: ...; `language?`: ...; `isDefault`: ...; \}[] \| `null`; `supportLanguages?`: \| \{ `languageId`: ...; `name`: ...; `code`: ...; `isDefault`: ...; `isExperimental`: ...; \}[] \| `null`; \} \| `null`; \} \| `null`; `instruction?`: \| \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `instructionName`: `string`; `role`: `string`; `introductionMessage`: `string`; `instructions`: `string`; `guardrails`: `string`; `requiredSkills?`: `string`[]; `validationRules?`: `Record`\<`string`, `any`\>; `serviceId?`: `string`; `supportedServices`: [`BusinessSupportServices`](../../type-definitions/enumerations/BusinessSupportServices.md)[]; `tools?`: `string`[]; `isTemplate`: `boolean`; `isPrimary`: `boolean`; `metadata?`: `Record`\<`string`, `any`\>; `knowledgeSourceIds`: `string`[]; \} \| `null`; \}; `channel?`: \| \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `deploymentType`: [`DeploymentType`](../../type-definitions/enumerations/DeploymentType.md); `channelName?`: `string`; `recordingEnabled`: `boolean`; `channelIdentifier`: `string`; `configuration`: \| \{ `phoneConfigurationId`: `string`; \} \| \{ `communicationType`: [`OttCommunicationType`](../../type-definitions/enumerations/OttCommunicationType.md); `widgetConfiguration?`: \{ `position`: `"left"` \| `"right"`; `customTheme`: `Record`\<`string`, `string`\>; \}; \} \| \{ `packageName`: `string`; `platform`: [`MobilePlatform`](../../type-definitions/enumerations/MobilePlatform.md); \}; \} \| `null`; \}[] | [src/core/service-configuration/agent-graph.schema.ts:46](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/service-configuration/agent-graph.schema.ts#L46) |
