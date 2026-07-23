[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.85**](../../README.md)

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
};
```

Defined in: [src/core/service-configuration/agent-graph.schema.ts:53](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/agent-graph.schema.ts#L53)

A single deployment node within the agent graph, pairing a deployment
configuration with its resolved channel.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="deployment"></a> `deployment` | \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `projectId`: `string`; `deploymentChannelId`: `string`; `deploymentName?`: `string`; `agentConfigurationId`: `string`; `instructionConfigurationId`: `string`; `deploymentStatus`: [`DeploymentStatus`](../../type-definitions/enumerations/DeploymentStatus.md); `provisioningType`: [`DeploymentProvisioningType`](../../type-definitions/enumerations/DeploymentProvisioningType.md); `provisioningConfigChainId?`: `string` \| `null`; `isActive`: `boolean`; `channel?`: \| \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `deploymentType`: [`DeploymentType`](../../type-definitions/enumerations/DeploymentType.md); `channelName?`: `string`; `recordingEnabled`: `boolean`; `channelIdentifier`: `string`; `configuration`: \| \{ `phoneConfigurationId`: `string`; \} \| \{ `communicationType`: [`OttCommunicationType`](../../type-definitions/enumerations/OttCommunicationType.md); `widgetConfiguration?`: \{ `position`: `"left"` \| `"right"`; `customTheme`: `Record`\<`string`, `string`\>; \}; \} \| \{ `packageName`: `string`; `platform`: [`MobilePlatform`](../../type-definitions/enumerations/MobilePlatform.md); \}; \} \| `null`; `project?`: \| \{ `name`: `string`; `regionId?`: `string`; `description?`: `string`; `compliance?`: `string`[]; `isDefault`: `boolean`; `serviceStatus`: [`ServiceStatus`](../../type-definitions/enumerations/ServiceStatus.md); `metadata?`: `Record`\<`string`, `any`\>; `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; \} \| `null`; `agent?`: \| \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `modelId`: `string`; `name`: `string`; `defaultFunctionState`: [`LLMType`](../../type-definitions/enumerations/LLMType.md); `usesWiilSupportModel`: `boolean`; `requiredModelConfig?`: `Record`\<`string`, `any`\>; `useCustomModel`: `boolean`; `textProcessingModelId?`: `string` \| `null`; `instructionConfigurationId`: `string`; `assistantType`: [`AssistantType`](../../type-definitions/enumerations/AssistantType.md); `call_transfer_config`: \{ `transfer_number`: `string`; `transfer_type`: `"blind"` \| `"warm"`; `transfer_conditions`: `string`[]; \}[]; `metadata?`: `Record`\<`string`, `any`\>; `model?`: \| \{ `modelId`: `string`; `proprietor`: [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md); `name`: `string`; `provider_model_id?`: `string`; `description`: `string`; `type`: [`LLMType`](../../type-definitions/enumerations/LLMType.md); `discontinued`: `boolean`; `supportedVoices?`: \| \{ `voiceId`: `string`; `name`: `string`; `description`: `string`; `gender`: `"neutral"` \| `"male"` \| `"female"`; `language?`: `string` \| `null`; `isDefault`: `boolean`; \}[] \| `null`; `supportLanguages?`: \| \{ `languageId`: `string`; `name`: `string`; `code`: `string`; `isDefault`: `boolean`; `isExperimental`: `boolean`; \}[] \| `null`; \} \| `null`; \} \| `null`; `instruction?`: \| \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `instructionName`: `string`; `role`: `string`; `introductionMessage`: `string`; `instructions`: `string`; `guardrails`: `string`; `requiredSkills?`: `string`[]; `validationRules?`: `Record`\<`string`, `any`\>; `serviceId?`: `string`; `supportedServices`: [`BusinessSupportServices`](../../type-definitions/enumerations/BusinessSupportServices.md)[]; `tools?`: `string`[]; `isTemplate`: `boolean`; `isPrimary`: `boolean`; `metadata?`: `Record`\<`string`, `any`\>; `knowledgeSourceIds`: `string`[]; \} \| `null`; \} | [src/core/service-configuration/agent-graph.schema.ts:29](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/agent-graph.schema.ts#L29) |
| `deployment.id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/base.schema.ts#L8) |
| `deployment.createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/base.schema.ts#L9) |
| `deployment.updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/base.schema.ts#L10) |
| `deployment.projectId` | `string` | [src/core/service-configuration/deployment-config.schema.ts:81](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/deployment-config.schema.ts#L81) |
| `deployment.deploymentChannelId` | `string` | [src/core/service-configuration/deployment-config.schema.ts:82](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/deployment-config.schema.ts#L82) |
| `deployment.deploymentName?` | `string` | [src/core/service-configuration/deployment-config.schema.ts:83](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/deployment-config.schema.ts#L83) |
| `deployment.agentConfigurationId` | `string` | [src/core/service-configuration/deployment-config.schema.ts:84](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/deployment-config.schema.ts#L84) |
| `deployment.instructionConfigurationId` | `string` | [src/core/service-configuration/deployment-config.schema.ts:85](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/deployment-config.schema.ts#L85) |
| `deployment.deploymentStatus` | [`DeploymentStatus`](../../type-definitions/enumerations/DeploymentStatus.md) | [src/core/service-configuration/deployment-config.schema.ts:86](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/deployment-config.schema.ts#L86) |
| `deployment.provisioningType` | [`DeploymentProvisioningType`](../../type-definitions/enumerations/DeploymentProvisioningType.md) | [src/core/service-configuration/deployment-config.schema.ts:87](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/deployment-config.schema.ts#L87) |
| `deployment.provisioningConfigChainId?` | `string` \| `null` | [src/core/service-configuration/deployment-config.schema.ts:88](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/deployment-config.schema.ts#L88) |
| `deployment.isActive` | `boolean` | [src/core/service-configuration/deployment-config.schema.ts:89](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/deployment-config.schema.ts#L89) |
| `deployment.channel?` | \| \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `deploymentType`: [`DeploymentType`](../../type-definitions/enumerations/DeploymentType.md); `channelName?`: `string`; `recordingEnabled`: `boolean`; `channelIdentifier`: `string`; `configuration`: \| \{ `phoneConfigurationId`: `string`; \} \| \{ `communicationType`: [`OttCommunicationType`](../../type-definitions/enumerations/OttCommunicationType.md); `widgetConfiguration?`: \{ `position`: `"left"` \| `"right"`; `customTheme`: `Record`\<`string`, `string`\>; \}; \} \| \{ `packageName`: `string`; `platform`: [`MobilePlatform`](../../type-definitions/enumerations/MobilePlatform.md); \}; \} \| `null` | [src/core/service-configuration/deployment-config.schema.ts:90](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/deployment-config.schema.ts#L90) |
| `deployment.project?` | \| \{ `name`: `string`; `regionId?`: `string`; `description?`: `string`; `compliance?`: `string`[]; `isDefault`: `boolean`; `serviceStatus`: [`ServiceStatus`](../../type-definitions/enumerations/ServiceStatus.md); `metadata?`: `Record`\<`string`, `any`\>; `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; \} \| `null` | [src/core/service-configuration/deployment-config.schema.ts:91](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/deployment-config.schema.ts#L91) |
| `deployment.agent?` | \| \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `modelId`: `string`; `name`: `string`; `defaultFunctionState`: [`LLMType`](../../type-definitions/enumerations/LLMType.md); `usesWiilSupportModel`: `boolean`; `requiredModelConfig?`: `Record`\<`string`, `any`\>; `useCustomModel`: `boolean`; `textProcessingModelId?`: `string` \| `null`; `instructionConfigurationId`: `string`; `assistantType`: [`AssistantType`](../../type-definitions/enumerations/AssistantType.md); `call_transfer_config`: \{ `transfer_number`: `string`; `transfer_type`: `"blind"` \| `"warm"`; `transfer_conditions`: `string`[]; \}[]; `metadata?`: `Record`\<`string`, `any`\>; `model?`: \| \{ `modelId`: `string`; `proprietor`: [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md); `name`: `string`; `provider_model_id?`: `string`; `description`: `string`; `type`: [`LLMType`](../../type-definitions/enumerations/LLMType.md); `discontinued`: `boolean`; `supportedVoices?`: \| \{ `voiceId`: `string`; `name`: `string`; `description`: `string`; `gender`: `"neutral"` \| `"male"` \| `"female"`; `language?`: `string` \| `null`; `isDefault`: `boolean`; \}[] \| `null`; `supportLanguages?`: \| \{ `languageId`: `string`; `name`: `string`; `code`: `string`; `isDefault`: `boolean`; `isExperimental`: `boolean`; \}[] \| `null`; \} \| `null`; \} \| `null` | [src/core/service-configuration/deployment-config.schema.ts:92](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/deployment-config.schema.ts#L92) |
| `deployment.instruction?` | \| \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `instructionName`: `string`; `role`: `string`; `introductionMessage`: `string`; `instructions`: `string`; `guardrails`: `string`; `requiredSkills?`: `string`[]; `validationRules?`: `Record`\<`string`, `any`\>; `serviceId?`: `string`; `supportedServices`: [`BusinessSupportServices`](../../type-definitions/enumerations/BusinessSupportServices.md)[]; `tools?`: `string`[]; `isTemplate`: `boolean`; `isPrimary`: `boolean`; `metadata?`: `Record`\<`string`, `any`\>; `knowledgeSourceIds`: `string`[]; \} \| `null` | [src/core/service-configuration/deployment-config.schema.ts:93](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/deployment-config.schema.ts#L93) |
| <a id="channel"></a> `channel?` | \| \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `deploymentType`: [`DeploymentType`](../../type-definitions/enumerations/DeploymentType.md); `channelName?`: `string`; `recordingEnabled`: `boolean`; `channelIdentifier`: `string`; `configuration`: \| \{ `phoneConfigurationId`: `string`; \} \| \{ `communicationType`: [`OttCommunicationType`](../../type-definitions/enumerations/OttCommunicationType.md); `widgetConfiguration?`: \{ `position`: `"left"` \| `"right"`; `customTheme`: `Record`\<`string`, `string`\>; \}; \} \| \{ `packageName`: `string`; `platform`: [`MobilePlatform`](../../type-definitions/enumerations/MobilePlatform.md); \}; \} \| `null` | [src/core/service-configuration/agent-graph.schema.ts:30](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/agent-graph.schema.ts#L30) |
