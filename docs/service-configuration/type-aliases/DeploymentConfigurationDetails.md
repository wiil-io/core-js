[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / DeploymentConfigurationDetails

# Type Alias: DeploymentConfigurationDetails

```ts
type DeploymentConfigurationDetails = {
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
  channel: {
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
  project: {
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
  };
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
  instruction: {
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
  };
};
```

Defined in: [src/core/service-configuration/deployment-config.schema.ts:250](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L250)

Type definition for deployment configuration details.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L10) |
| <a id="projectid"></a> `projectId` | `string` | [src/core/service-configuration/deployment-config.schema.ts:88](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L88) |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/service-configuration/deployment-config.schema.ts:89](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L89) |
| <a id="deploymentchannelid"></a> `deploymentChannelId` | `string` | [src/core/service-configuration/deployment-config.schema.ts:90](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L90) |
| <a id="deploymentname"></a> `deploymentName?` | `string` | [src/core/service-configuration/deployment-config.schema.ts:91](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L91) |
| <a id="agentconfigurationid"></a> `agentConfigurationId` | `string` | [src/core/service-configuration/deployment-config.schema.ts:92](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L92) |
| <a id="instructionconfigurationid"></a> `instructionConfigurationId` | `string` | [src/core/service-configuration/deployment-config.schema.ts:93](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L93) |
| <a id="deploymentstatus"></a> `deploymentStatus` | [`DeploymentStatus`](../../type-definitions/enumerations/DeploymentStatus.md) | [src/core/service-configuration/deployment-config.schema.ts:94](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L94) |
| <a id="provisioningtype"></a> `provisioningType?` | \| [`DIRECT`](../../type-definitions/enumerations/DeploymentProvisioningType.md#direct) \| [`CHAINED`](../../type-definitions/enumerations/DeploymentProvisioningType.md#chained) \| `null` | [src/core/service-configuration/deployment-config.schema.ts:95](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L95) |
| <a id="provisioningconfigchainid"></a> `provisioningConfigChainId?` | `string` \| `null` | [src/core/service-configuration/deployment-config.schema.ts:96](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L96) |
| <a id="isactive"></a> `isActive` | `boolean` | [src/core/service-configuration/deployment-config.schema.ts:97](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L97) |
| <a id="widgetfaqs"></a> `widgetFaqs?` | `string`[] \| `null` | [src/core/service-configuration/deployment-config.schema.ts:98](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L98) |
| <a id="supportdatacatalog"></a> `supportDataCatalog` | `boolean` | [src/core/service-configuration/deployment-config.schema.ts:99](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L99) |
| <a id="issystemmanaged"></a> `isSystemManaged?` | `boolean` \| `null` | [src/core/service-configuration/deployment-config.schema.ts:100](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L100) |
| <a id="channel"></a> `channel` | \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `deploymentType`: [`DeploymentType`](../../type-definitions/enumerations/DeploymentType.md); `channelName?`: `string`; `recordingEnabled`: `boolean`; `isSystemChannel`: `boolean`; `channelIdentifier`: `string`; \} & \| \{ `deploymentType`: [`CALLS`](../../type-definitions/enumerations/DeploymentType.md#calls); `channelIdentifier`: `string`; `configuration`: \{ `phoneConfigurationId`: `string`; `hasForwardingEnabled`: `boolean`; `forwardingPhoneNumber?`: `string` \| `null`; \}; \} \| \{ `deploymentType`: [`SMS`](../../type-definitions/enumerations/DeploymentType.md#sms); `channelIdentifier`: `string`; `configuration`: \{ `phoneConfigurationId`: `string`; `hasForwardingEnabled`: `boolean`; `forwardingPhoneNumber?`: `string` \| `null`; \}; \} \| \{ `deploymentType`: [`WEB`](../../type-definitions/enumerations/DeploymentType.md#web); `channelIdentifier`: `string`; `allowedOrigins?`: `string`[]; `configuration`: \{ `communicationType`: [`OttCommunicationType`](../../type-definitions/enumerations/OttCommunicationType.md); `customCssUrl`: `string` \| `null`; `widgetConfiguration?`: \{ `position`: `"left"` \| `"right"`; `theme?`: `"custom"` \| `"light"` \| `"dark"` \| `null`; `customTheme`: `Record`\<`string`, `string`\>; \}; \}; \} \| \{ `deploymentType`: [`MOBILE`](../../type-definitions/enumerations/DeploymentType.md#mobile); `channelIdentifier`: `string`; `configuration`: \{ `packageName`: `string`; `platform`: [`MobilePlatform`](../../type-definitions/enumerations/MobilePlatform.md); \}; \} \| \{ `deploymentType`: [`SOCIAL_MESSAGING`](../../type-definitions/enumerations/DeploymentType.md#social_messaging); `channelIdentifier`: `string`; `configuration`: \{ `socialMessagingConfigurationId`: `string`; `channelType`: [`SocialChannelType`](../enumerations/SocialChannelType.md); `channelMode`: [`SocialMessagingChannelMode`](../enumerations/SocialMessagingChannelMode.md); \}; \} \| \{ `deploymentType`: [`EMAIL`](../../type-definitions/enumerations/DeploymentType.md#email); `channelIdentifier`: `string`; `configuration`: \{ `emailConfigurationId`: `string`; \}; \} | [src/core/service-configuration/deployment-config.schema.ts:241](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L241) |
| <a id="project"></a> `project` | \{ `name`: `string`; `regionId?`: `string`; `description?`: `string`; `compliance?`: `string`[]; `isDefault`: `boolean`; `serviceStatus`: [`ServiceStatus`](../../type-definitions/enumerations/ServiceStatus.md); `metadata?`: `Record`\<`string`, `any`\>; `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; \} | [src/core/service-configuration/deployment-config.schema.ts:242](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L242) |
| `project.name` | `string` | [src/core/account/project.schema.ts:46](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/project.schema.ts#L46) |
| `project.regionId?` | `string` | [src/core/account/project.schema.ts:47](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/project.schema.ts#L47) |
| `project.description?` | `string` | [src/core/account/project.schema.ts:48](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/project.schema.ts#L48) |
| `project.compliance?` | `string`[] | [src/core/account/project.schema.ts:49](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/project.schema.ts#L49) |
| `project.isDefault` | `boolean` | [src/core/account/project.schema.ts:50](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/project.schema.ts#L50) |
| `project.serviceStatus` | [`ServiceStatus`](../../type-definitions/enumerations/ServiceStatus.md) | [src/core/account/project.schema.ts:51](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/project.schema.ts#L51) |
| `project.metadata?` | `Record`\<`string`, `any`\> | [src/core/account/project.schema.ts:52](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/project.schema.ts#L52) |
| `project.id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L8) |
| `project.createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L9) |
| `project.updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L10) |
| <a id="agent"></a> `agent` | \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `modelId`: `string`; `name`: `string`; `defaultFunctionState`: [`LLMType`](../../type-definitions/enumerations/LLMType.md); `usesWiilSupportModel`: `boolean`; `requiredModelConfig?`: `Record`\<`string`, `any`\>; `isDefault`: `boolean`; `useCustomModel`: `boolean`; `textProcessingModelId?`: `string` \| `null`; `instructionConfigurationId`: `string`; `assistantType`: [`AssistantType`](../../type-definitions/enumerations/AssistantType.md); `disableMultiMode?`: `boolean` \| `null`; `enableAutomaticLanguageSwitch?`: `boolean` \| `null`; `supportLanguages?`: `string`[] \| `null`; `call_transfer_config?`: \| \{ `bridgeId`: `string`; `destinationType`: [`HandoverDestinationType`](../enumerations/HandoverDestinationType.md); \}[] \| `null`; `metadata?`: `Record`\<`string`, `any`\>; `model?`: \{ `modelId`: `string`; `proprietor`: [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md); `name`: `string`; `provider_model_id`: `string`; `description`: `string`; `type`: [`LLMType`](../../type-definitions/enumerations/LLMType.md); `discontinued`: `boolean`; `supportedVoices?`: \| \{ `voiceId`: `string`; `name`: `string`; `description`: `string`; `gender`: `"female"` \| `"male"` \| `"neutral"`; `language?`: `string` \| `null`; `isDefault`: `boolean`; \}[] \| `null`; `supportLanguages?`: \| \{ `languageId`: `string`; `name`: `string`; `code`: `string`; `isDefault`: `boolean`; `isExperimental`: `boolean`; \}[] \| `null`; \}; \} | [src/core/service-configuration/deployment-config.schema.ts:243](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L243) |
| `agent.id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L8) |
| `agent.createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L9) |
| `agent.updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L10) |
| `agent.modelId` | `string` | [src/core/service-configuration/agent-config.schema.ts:83](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/agent-config.schema.ts#L83) |
| `agent.name` | `string` | [src/core/service-configuration/agent-config.schema.ts:84](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/agent-config.schema.ts#L84) |
| `agent.defaultFunctionState` | [`LLMType`](../../type-definitions/enumerations/LLMType.md) | [src/core/service-configuration/agent-config.schema.ts:85](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/agent-config.schema.ts#L85) |
| `agent.usesWiilSupportModel` | `boolean` | [src/core/service-configuration/agent-config.schema.ts:86](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/agent-config.schema.ts#L86) |
| `agent.requiredModelConfig?` | `Record`\<`string`, `any`\> | [src/core/service-configuration/agent-config.schema.ts:87](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/agent-config.schema.ts#L87) |
| `agent.isDefault` | `boolean` | [src/core/service-configuration/agent-config.schema.ts:88](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/agent-config.schema.ts#L88) |
| `agent.useCustomModel` | `boolean` | [src/core/service-configuration/agent-config.schema.ts:89](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/agent-config.schema.ts#L89) |
| `agent.textProcessingModelId?` | `string` \| `null` | [src/core/service-configuration/agent-config.schema.ts:90](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/agent-config.schema.ts#L90) |
| `agent.instructionConfigurationId` | `string` | [src/core/service-configuration/agent-config.schema.ts:91](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/agent-config.schema.ts#L91) |
| `agent.assistantType` | [`AssistantType`](../../type-definitions/enumerations/AssistantType.md) | [src/core/service-configuration/agent-config.schema.ts:92](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/agent-config.schema.ts#L92) |
| `agent.disableMultiMode?` | `boolean` \| `null` | [src/core/service-configuration/agent-config.schema.ts:93](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/agent-config.schema.ts#L93) |
| `agent.enableAutomaticLanguageSwitch?` | `boolean` \| `null` | [src/core/service-configuration/agent-config.schema.ts:94](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/agent-config.schema.ts#L94) |
| `agent.supportLanguages?` | `string`[] \| `null` | [src/core/service-configuration/agent-config.schema.ts:95](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/agent-config.schema.ts#L95) |
| `agent.call_transfer_config?` | \| \{ `bridgeId`: `string`; `destinationType`: [`HandoverDestinationType`](../enumerations/HandoverDestinationType.md); \}[] \| `null` | [src/core/service-configuration/agent-config.schema.ts:96](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/agent-config.schema.ts#L96) |
| `agent.metadata?` | `Record`\<`string`, `any`\> | [src/core/service-configuration/agent-config.schema.ts:97](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/agent-config.schema.ts#L97) |
| `agent.model?` | \{ `modelId`: `string`; `proprietor`: [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md); `name`: `string`; `provider_model_id`: `string`; `description`: `string`; `type`: [`LLMType`](../../type-definitions/enumerations/LLMType.md); `discontinued`: `boolean`; `supportedVoices?`: \| \{ `voiceId`: `string`; `name`: `string`; `description`: `string`; `gender`: `"female"` \| `"male"` \| `"neutral"`; `language?`: `string` \| `null`; `isDefault`: `boolean`; \}[] \| `null`; `supportLanguages?`: \| \{ `languageId`: `string`; `name`: `string`; `code`: `string`; `isDefault`: `boolean`; `isExperimental`: `boolean`; \}[] \| `null`; \} | [src/core/service-configuration/agent-config.schema.ts:98](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/agent-config.schema.ts#L98) |
| `agent.model.modelId` | `string` | [src/core/service-configuration/support-llm.ts:66](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/support-llm.ts#L66) |
| `agent.model.proprietor` | [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md) | [src/core/service-configuration/support-llm.ts:67](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/support-llm.ts#L67) |
| `agent.model.name` | `string` | [src/core/service-configuration/support-llm.ts:68](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/support-llm.ts#L68) |
| `agent.model.provider_model_id` | `string` | [src/core/service-configuration/support-llm.ts:69](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/support-llm.ts#L69) |
| `agent.model.description` | `string` | [src/core/service-configuration/support-llm.ts:70](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/support-llm.ts#L70) |
| `agent.model.type` | [`LLMType`](../../type-definitions/enumerations/LLMType.md) | [src/core/service-configuration/support-llm.ts:71](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/support-llm.ts#L71) |
| `agent.model.discontinued` | `boolean` | [src/core/service-configuration/support-llm.ts:72](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/support-llm.ts#L72) |
| `agent.model.supportedVoices?` | \| \{ `voiceId`: `string`; `name`: `string`; `description`: `string`; `gender`: `"female"` \| `"male"` \| `"neutral"`; `language?`: `string` \| `null`; `isDefault`: `boolean`; \}[] \| `null` | [src/core/service-configuration/support-llm.ts:73](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/support-llm.ts#L73) |
| `agent.model.supportLanguages?` | \| \{ `languageId`: `string`; `name`: `string`; `code`: `string`; `isDefault`: `boolean`; `isExperimental`: `boolean`; \}[] \| `null` | [src/core/service-configuration/support-llm.ts:74](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/support-llm.ts#L74) |
| <a id="instruction"></a> `instruction` | \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `instructionName`: `string`; `role`: `string`; `introductionMessage?`: `string`; `instructions`: `string`; `guardrails`: `string`; `requiredSkills?`: `string`[]; `validationRules?`: `Record`\<`string`, `any`\>; `serviceId?`: `string`; `supportedServices`: [`BusinessSupportServices`](../../type-definitions/enumerations/BusinessSupportServices.md)[]; `tools?`: `string`[]; `isTemplate`: `boolean`; `isPrimary`: `boolean`; `metadata?`: `Record`\<`string`, `any`\>; `knowledgeSourceIds`: `string`[]; `knowledgeSources`: \{ `id`: `string`; `updatedAt?`: `number`; `name`: `string`; `sourceType`: [`KnowledgeTypes`](../../type-definitions/enumerations/KnowledgeTypes.md); `request_success`: `boolean`; `processingStatus`: [`KnowledgeBaseProcessingStatus`](../../type-definitions/enumerations/KnowledgeBaseProcessingStatus.md); `content?`: `string` \| `null`; `prepped_content?`: `string` \| `null`; `content_path?`: `string` \| `null`; `prepped_content_path?`: `string` \| `null`; `original_content_url?`: `string` \| `null`; `stored_content_url?`: `string` \| `null`; `prepped_content_url?`: `string` \| `null`; `content_size?`: `number`; `prepped_content_size?`: `number`; `storage_tier`: [`StorageTier`](../../type-definitions/enumerations/StorageTier.md); `createdAt`: `number` \| `null`; `last_accessed?`: `number`; `access_count`: `number`; `is_compressed`: `boolean`; `compression_ratio?`: `number`; `metadata`: `Record`\<`string`, `any`\>; `original_content_type?`: `string` \| `null`; `content_hash?`: `string` \| `null`; \}[]; `activeDeployments`: `number`; `isSystemManaged?`: `boolean` \| `null`; \} | [src/core/service-configuration/deployment-config.schema.ts:244](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L244) |
| `instruction.id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L8) |
| `instruction.createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L9) |
| `instruction.updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L10) |
| `instruction.instructionName` | `string` | [src/core/service-configuration/instruction-config.schema.ts:80](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L80) |
| `instruction.role` | `string` | [src/core/service-configuration/instruction-config.schema.ts:81](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L81) |
| `instruction.introductionMessage?` | `string` | [src/core/service-configuration/instruction-config.schema.ts:82](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L82) |
| `instruction.instructions` | `string` | [src/core/service-configuration/instruction-config.schema.ts:83](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L83) |
| `instruction.guardrails` | `string` | [src/core/service-configuration/instruction-config.schema.ts:84](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L84) |
| `instruction.requiredSkills?` | `string`[] | [src/core/service-configuration/instruction-config.schema.ts:85](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L85) |
| `instruction.validationRules?` | `Record`\<`string`, `any`\> | [src/core/service-configuration/instruction-config.schema.ts:86](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L86) |
| `instruction.serviceId?` | `string` | [src/core/service-configuration/instruction-config.schema.ts:87](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L87) |
| `instruction.supportedServices` | [`BusinessSupportServices`](../../type-definitions/enumerations/BusinessSupportServices.md)[] | [src/core/service-configuration/instruction-config.schema.ts:88](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L88) |
| `instruction.tools?` | `string`[] | [src/core/service-configuration/instruction-config.schema.ts:89](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L89) |
| `instruction.isTemplate` | `boolean` | [src/core/service-configuration/instruction-config.schema.ts:90](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L90) |
| `instruction.isPrimary` | `boolean` | [src/core/service-configuration/instruction-config.schema.ts:91](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L91) |
| `instruction.metadata?` | `Record`\<`string`, `any`\> | [src/core/service-configuration/instruction-config.schema.ts:92](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L92) |
| `instruction.knowledgeSourceIds` | `string`[] | [src/core/service-configuration/instruction-config.schema.ts:93](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L93) |
| `instruction.knowledgeSources` | \{ `id`: `string`; `updatedAt?`: `number`; `name`: `string`; `sourceType`: [`KnowledgeTypes`](../../type-definitions/enumerations/KnowledgeTypes.md); `request_success`: `boolean`; `processingStatus`: [`KnowledgeBaseProcessingStatus`](../../type-definitions/enumerations/KnowledgeBaseProcessingStatus.md); `content?`: `string` \| `null`; `prepped_content?`: `string` \| `null`; `content_path?`: `string` \| `null`; `prepped_content_path?`: `string` \| `null`; `original_content_url?`: `string` \| `null`; `stored_content_url?`: `string` \| `null`; `prepped_content_url?`: `string` \| `null`; `content_size?`: `number`; `prepped_content_size?`: `number`; `storage_tier`: [`StorageTier`](../../type-definitions/enumerations/StorageTier.md); `createdAt`: `number` \| `null`; `last_accessed?`: `number`; `access_count`: `number`; `is_compressed`: `boolean`; `compression_ratio?`: `number`; `metadata`: `Record`\<`string`, `any`\>; `original_content_type?`: `string` \| `null`; `content_hash?`: `string` \| `null`; \}[] | [src/core/service-configuration/instruction-config.schema.ts:94](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L94) |
| `instruction.activeDeployments` | `number` | [src/core/service-configuration/instruction-config.schema.ts:95](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L95) |
| `instruction.isSystemManaged?` | `boolean` \| `null` | [src/core/service-configuration/instruction-config.schema.ts:96](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L96) |
