[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../README.md) / service-configuration

# service-configuration

## Fileoverview

Central export point for all service configuration schemas.

## Enumerations

| Enumeration | Description |
| ------ | ------ |
| [HandoverDestinationType](enumerations/HandoverDestinationType.md) | Kind of handover destination a call transfer bridge resolves to. |
| [SocialChannelType](enumerations/SocialChannelType.md) | Social messaging provider channel types. |
| [SocialMessagingChannelMode](enumerations/SocialMessagingChannelMode.md) | Interaction modes a social messaging channel can enable. |

## Type Aliases

| Type Alias | Description |
| ------ | ------ |
| [AgentConfiguration](type-aliases/AgentConfiguration.md) | Type definition for Agent Configuration. |
| [CreateAgentConfiguration](type-aliases/CreateAgentConfiguration.md) | Type definition for creating a new agent configuration. |
| [UpdateAgentConfiguration](type-aliases/UpdateAgentConfiguration.md) | Type definition for updating an existing agent configuration. |
| [AgentInfo](type-aliases/AgentInfo.md) | Type definition for the lightweight agent reference. |
| [AgentDeploymentNode](type-aliases/AgentDeploymentNode.md) | A single deployment node within the agent graph, pairing a deployment configuration with its resolved channel. |
| [AgentGraph](type-aliases/AgentGraph.md) | Full read-only agent graph. |
| [~~TextBasedKnowledgeSource~~](type-aliases/TextBasedKnowledgeSource.md) | - |
| [DynamicBaseAgentSetup](type-aliases/DynamicBaseAgentSetup.md) | Base agent setup schema. |
| [DynamicModelConfiguration](type-aliases/DynamicModelConfiguration.md) | Model configuration schema. |
| [DynamicSTTModelConfiguration](type-aliases/DynamicSTTModelConfiguration.md) | Speech-to-text model configuration schema. |
| [DynamicTTSModelConfiguration](type-aliases/DynamicTTSModelConfiguration.md) | Text-to-speech model configuration schema. |
| [UpdateDynamicSTTModelConfiguration](type-aliases/UpdateDynamicSTTModelConfiguration.md) | Speech-to-text model configuration accepted when updating a dynamic agent. |
| [UpdateDynamicTTSModelConfiguration](type-aliases/UpdateDynamicTTSModelConfiguration.md) | Text-to-speech model configuration accepted when updating a dynamic agent. |
| [DynamicAgentProcessingState](type-aliases/DynamicAgentProcessingState.md) | Agent processing state schema for tracking long-running setup operations. |
| [DynamicAgentSetupResult](type-aliases/DynamicAgentSetupResult.md) | Agent setup result schema. Extends BaseModelSchema to include id, createdAt, and updatedAt fields. |
| [AgentCallTransferWiring](type-aliases/AgentCallTransferWiring.md) | Type definition for an agent call transfer wiring entry. |
| [DeploymentConfiguration](type-aliases/DeploymentConfiguration.md) | Type definition for Deployment Configuration. |
| [CreateDeploymentConfiguration](type-aliases/CreateDeploymentConfiguration.md) | Type definition for creating a deployment configuration. |
| [CreateChainDeploymentConfiguration](type-aliases/CreateChainDeploymentConfiguration.md) | Type definition for creating a chained deployment configuration. |
| [UpdateDeploymentConfiguration](type-aliases/UpdateDeploymentConfiguration.md) | Type definition for updating a deployment configuration. |
| [DeploymentConfigurationResult](type-aliases/DeploymentConfigurationResult.md) | Type definition for the deployment configuration API response. |
| [DeploymentConfigurationDetails](type-aliases/DeploymentConfigurationDetails.md) | Type definition for deployment configuration details. |
| [DynamicPhoneAgentSetup](type-aliases/DynamicPhoneAgentSetup.md) | Phone agent setup schema. |
| [UpdateDynamicPhoneAgent](type-aliases/UpdateDynamicPhoneAgent.md) | Schema for updating an existing phone agent configuration. |
| [DynamicPhoneAgentSetupResult](type-aliases/DynamicPhoneAgentSetupResult.md) | Phone agent setup result schema. |
| [DynamicWebAgentSetup](type-aliases/DynamicWebAgentSetup.md) | Web agent setup schema. |
| [UpdateDynamicWebAgent](type-aliases/UpdateDynamicWebAgent.md) | Schema for updating an existing web agent configuration. |
| [DynamicWebAgentSetupResult](type-aliases/DynamicWebAgentSetupResult.md) | Web agent setup result schema. |
| [InstructionConfiguration](type-aliases/InstructionConfiguration.md) | Type definition for Instruction Configuration. |
| [CreateInstructionConfiguration](type-aliases/CreateInstructionConfiguration.md) | Type definition for creating a new instruction configuration. |
| [UpdateInstructionConfiguration](type-aliases/UpdateInstructionConfiguration.md) | Type definition for updating an existing instruction configuration. |
| [InstructionInfo](type-aliases/InstructionInfo.md) | Type definition for the lightweight instruction reference. |
| [CallChannelType](type-aliases/CallChannelType.md) | Type definition for call channel. |
| [SmsChannelType](type-aliases/SmsChannelType.md) | Type definition for SMS channel. |
| [WebWidgetConfiguration](type-aliases/WebWidgetConfiguration.md) | Type definition for web widget configuration. |
| [WebChannelType](type-aliases/WebChannelType.md) | Type definition for web channel. |
| [MobileAppChannelType](type-aliases/MobileAppChannelType.md) | Type definition for mobile app channel. |
| [SocialMessagingChannelType](type-aliases/SocialMessagingChannelType.md) | Type definition for social messaging channel. |
| [EmailChannelType](type-aliases/EmailChannelType.md) | Type definition for email channel. |
| [DeploymentChannel](type-aliases/DeploymentChannel.md) | Type definition for deployment channel. |
| [CreateDeploymentChannel](type-aliases/CreateDeploymentChannel.md) | Type definition for creating a deployment channel. |
| [UpdateDeploymentChannel](type-aliases/UpdateDeploymentChannel.md) | Type definition for updating a deployment channel. |
| [DeploymentChannelRequest](type-aliases/DeploymentChannelRequest.md) | Type definition for deployment channel request. |
| [DeploymentChannelType](type-aliases/DeploymentChannelType.md) | Type definition for deployment channel (alias). |
| [DeploymentChannelUpdate](type-aliases/DeploymentChannelUpdate.md) | Type definition for deployment channel update (alias). |
| [DeploymentChannelInfo](type-aliases/DeploymentChannelInfo.md) | Type definition for deployment channel with deployment information. |
| [DeploymentChannelDeletionRequest](type-aliases/DeploymentChannelDeletionRequest.md) | Type definition for deployment channel deletion request. |
| [KnowledgeSource](type-aliases/KnowledgeSource.md) | Type definition for Knowledge Source. |
| [CreateTextKnowledgeSource](type-aliases/CreateTextKnowledgeSource.md) | Type definition for the create-text-knowledge-source payload. |
| [CreateBusinessWebsiteKnowledgeSource](type-aliases/CreateBusinessWebsiteKnowledgeSource.md) | Type definition for the create-business-website-knowledge-source payload. |
| [PhoneConfiguration](type-aliases/PhoneConfiguration.md) | Type definition for Phone Configuration. |
| [UpdatePhoneConfiguration](type-aliases/UpdatePhoneConfiguration.md) | Type definition for updating an existing phone configuration. |
| [BasePhoneNumberInfo](type-aliases/BasePhoneNumberInfo.md) | Type definition for base phone number information. |
| [PhoneNumberPurchase](type-aliases/PhoneNumberPurchase.md) | Type definition for phone number purchase. |
| [BusinessPhoneNumberPurchaseRequest](type-aliases/BusinessPhoneNumberPurchaseRequest.md) | Type definition for a business phone number purchase request. |
| [PhoneNumberPricing](type-aliases/PhoneNumberPricing.md) | Type definition for phone number pricing. |
| [SttModelConfig](type-aliases/SttModelConfig.md) | Type definition for STT model configuration. |
| [TtsModelConfig](type-aliases/TtsModelConfig.md) | Type definition for TTS model configuration. |
| [ProvisioningConfigChain](type-aliases/ProvisioningConfigChain.md) | Type definition for provisioning configuration chain. |
| [WiilSupportModel](type-aliases/WiilSupportModel.md) | Type definition for WIIL Platform support model. |
| [VoiceGender](type-aliases/VoiceGender.md) | Type definition for voice gender. |
| [Voice](type-aliases/Voice.md) | Type definition for voice configuration. |
| [Language](type-aliases/Language.md) | Type definition for language configuration. |

## Variables

| Variable | Description |
| ------ | ------ |
| [AgentConfigurationSchema](variables/AgentConfigurationSchema.md) | Zod schema for Agent Configuration validation. |
| [CreateAgentConfigurationSchema](variables/CreateAgentConfigurationSchema.md) | Zod schema for creating a new agent configuration. |
| [UpdateAgentConfigurationSchema](variables/UpdateAgentConfigurationSchema.md) | Zod schema for updating an existing agent configuration. |
| [AgentInfoSchema](variables/AgentInfoSchema.md) | Zod schema for the lightweight agent reference populated on deployment configurations. |
| [AgentDeploymentNodeSchema](variables/AgentDeploymentNodeSchema.md) | A single deployment node within the agent graph, pairing a deployment configuration with its resolved channel. |
| [AgentGraphSchema](variables/AgentGraphSchema.md) | Full read-only agent graph. |
| [DynamicBaseAgentSetupSchema](variables/DynamicBaseAgentSetupSchema.md) | Base agent setup schema. |
| [DynamicModelConfigurationSchema](variables/DynamicModelConfigurationSchema.md) | Model configuration schema. |
| [DynamicSTTModelConfigurationSchema](variables/DynamicSTTModelConfigurationSchema.md) | Speech-to-text model configuration schema. |
| [DynamicTTSModelConfigurationSchema](variables/DynamicTTSModelConfigurationSchema.md) | Text-to-speech model configuration schema. |
| [UpdateDynamicSTTModelConfigurationSchema](variables/UpdateDynamicSTTModelConfigurationSchema.md) | Speech-to-text model configuration accepted when updating a dynamic agent. |
| [UpdateDynamicTTSModelConfigurationSchema](variables/UpdateDynamicTTSModelConfigurationSchema.md) | Text-to-speech model configuration accepted when updating a dynamic agent. |
| [DynamicAgentProcessingStateSchema](variables/DynamicAgentProcessingStateSchema.md) | Agent processing state schema for tracking long-running setup operations. |
| [DynamicAgentSetupResultSchema](variables/DynamicAgentSetupResultSchema.md) | Agent setup result schema. Extends BaseModelSchema to include id, createdAt, and updatedAt fields. |
| [AgentCallTransferWiringSchema](variables/AgentCallTransferWiringSchema.md) | Zod schema for one phone-reachable handover destination an agent is wired to. |
| [DeploymentConfigurationSchema](variables/DeploymentConfigurationSchema.md) | Zod schema for deployment configuration validation. |
| [CreateDeploymentConfigurationSchema](variables/CreateDeploymentConfigurationSchema.md) | Zod schema for creating a new deployment configuration. |
| [CreateChainDeploymentConfigurationSchema](variables/CreateChainDeploymentConfigurationSchema.md) | Zod schema for creating a chained (STT â†’ Agent â†’ TTS) deployment configuration. |
| [UpdateDeploymentConfigurationSchema](variables/UpdateDeploymentConfigurationSchema.md) | Zod schema for updating an existing deployment configuration. |
| [DeploymentConfigurationResultSchema](variables/DeploymentConfigurationResultSchema.md) | Zod schema for the deployment configuration API response (without populated relations). |
| [DeploymentConfigurationDetailsSchema](variables/DeploymentConfigurationDetailsSchema.md) | Zod schema for deployment configuration details with all relations fully populated. |
| [DynamicPhoneAgentSchema](variables/DynamicPhoneAgentSchema.md) | Phone agent setup schema. |
| [DynamicPhoneAgentSetupResultSchema](variables/DynamicPhoneAgentSetupResultSchema.md) | Phone agent setup result schema. |
| [UpdateDynamicPhoneAgentSchema](variables/UpdateDynamicPhoneAgentSchema.md) | Schema for updating an existing phone agent configuration. |
| [DynamicWebAgentSchema](variables/DynamicWebAgentSchema.md) | Web agent setup schema. |
| [DynamicWebAgentSetupResultSchema](variables/DynamicWebAgentSetupResultSchema.md) | Web agent setup result schema. |
| [UpdateDynamicWebAgentSchema](variables/UpdateDynamicWebAgentSchema.md) | Schema for updating an existing web agent configuration. |
| [InstructionConfigurationSchema](variables/InstructionConfigurationSchema.md) | Zod schema for Instruction Configuration validation. |
| [CreateInstructionConfigurationSchema](variables/CreateInstructionConfigurationSchema.md) | Zod schema for creating a new instruction configuration. |
| [UpdateInstructionConfigurationSchema](variables/UpdateInstructionConfigurationSchema.md) | Zod schema for updating an existing instruction configuration. |
| [InstructionInfoSchema](variables/InstructionInfoSchema.md) | Zod schema for the lightweight instruction reference populated on deployment configurations. |
| [PhoneChannelConfigSchema](variables/PhoneChannelConfigSchema.md) | Zod schema for phone channel configuration. |
| [WebWidgetConfigurationSchema](variables/WebWidgetConfigurationSchema.md) | Zod schema for web chat widget appearance settings. |
| [WebChannelConfigSchema](variables/WebChannelConfigSchema.md) | Zod schema for web channel configuration. |
| [MobileAppChannelConfigSchema](variables/MobileAppChannelConfigSchema.md) | Zod schema for mobile app channel configuration. |
| [SocialMessagingChannelConfigSchema](variables/SocialMessagingChannelConfigSchema.md) | Zod schema for social messaging channel configuration. |
| [EmailChannelConfigSchema](variables/EmailChannelConfigSchema.md) | Zod schema for email channel configuration. |
| [CallChannelSchema](variables/CallChannelSchema.md) | Zod schema for a call-based (voice) deployment channel. |
| [SmsChannelSchema](variables/SmsChannelSchema.md) | Zod schema for an SMS deployment channel. |
| [WebChannelSchema](variables/WebChannelSchema.md) | Zod schema for a web (chat widget) deployment channel. |
| [MobileAppChannelSchema](variables/MobileAppChannelSchema.md) | Zod schema for a mobile app deployment channel. |
| [SocialMessagingChannelSchema](variables/SocialMessagingChannelSchema.md) | Zod schema for a social messaging deployment channel (WhatsApp, Telegram, Messenger, Instagram DM). |
| [EmailChannelSchema](variables/EmailChannelSchema.md) | Zod schema for an email deployment channel. |
| [DeploymentChannelRequestSchema](variables/DeploymentChannelRequestSchema.md) | Zod schema for deployment channel creation request. |
| [DeploymentChannelSchema](variables/DeploymentChannelSchema.md) | Zod schema for a deployment channel. |
| [CreateDeploymentChannelSchema](variables/CreateDeploymentChannelSchema.md) | Zod schema for creating a deployment channel (alias of DeploymentChannelRequestSchema). |
| [DeploymentChannelUpdateRequestSchema](variables/DeploymentChannelUpdateRequestSchema.md) | Zod schema for updating an existing deployment channel. |
| [DeploymentChannelWithDeploymentSchema](variables/DeploymentChannelWithDeploymentSchema.md) | Zod schema for deployment channel with associated deployment information. |
| [DeploymentChannelDeletionRequestSchema](variables/DeploymentChannelDeletionRequestSchema.md) | Zod schema for deployment channel deletion request. |
| [KnowledgeSourceSchema](variables/KnowledgeSourceSchema.md) | Zod schema for Knowledge Source validation. |
| [CreateTextKnowledgeSourceSchema](variables/CreateTextKnowledgeSourceSchema.md) | Zod schema for creating a knowledge source from raw text content. |
| [CreateBusinessWebsiteKnowledgeSourceSchema](variables/CreateBusinessWebsiteKnowledgeSourceSchema.md) | Zod schema for creating a knowledge source by crawling a business website. |
| [PhoneConfigurationSchema](variables/PhoneConfigurationSchema.md) | Zod schema for Phone Configuration validation. |
| [UpdatePhoneConfigurationSchema](variables/UpdatePhoneConfigurationSchema.md) | Zod schema for updating an existing phone configuration. |
| [BasePhoneNumberInfoSchema](variables/BasePhoneNumberInfoSchema.md) | Zod schema for base phone number information. |
| [PhoneNumberPurchaseSchema](variables/PhoneNumberPurchaseSchema.md) | Zod schema for phone number purchase transaction. |
| [BusinessPhoneNumberPurchaseRequestSchema](variables/BusinessPhoneNumberPurchaseRequestSchema.md) | Zod schema for a business phone number purchase request. |
| [PhoneNumberPricingSchema](variables/PhoneNumberPricingSchema.md) | Zod schema for phone number pricing information. |
| [SttModelConfigSchema](variables/SttModelConfigSchema.md) | Zod schema for Speech-to-Text (STT) model configuration. |
| [TtsModelConfigSchema](variables/TtsModelConfigSchema.md) | Zod schema for Text-to-Speech (TTS) model configuration. |
| [ProvisioningConfigChainSchema](variables/ProvisioningConfigChainSchema.md) | Zod schema for provisioning configuration chain. |
| [WiilSupportModelSchema](variables/WiilSupportModelSchema.md) | Zod schema for WIIL Platform supported model configuration. |
| [VoiceGender](variables/VoiceGender.md) | Enum schema for voice gender classification. |
| [VoiceSchema](variables/VoiceSchema.md) | Zod schema for voice configuration. |
| [LanguageSchema](variables/LanguageSchema.md) | Zod schema for language configuration. |
