import { z } from 'zod';
import { DeploymentProvisioningType, DeploymentStatus } from '../type-definitions';
/**
 * @fileoverview Deployment configuration schema definitions.
 *
 * Deployment Configuration is the central composition entity in the Service Configuration architecture.
 * It brings together agent behavior, instructions, organizational context, and channel configuration
 * to create a complete deployable unit. Each deployment has exactly one channel (1:1 relationship).
 *
 * @module service-configuration/deployment-config
 */
/**
 * Zod schema for deployment configuration validation.
 *
 * The Deployment Configuration is the central composition entity that brings together agent behavior,
 * instructions, and organizational context to create a deployable unit. It serves as the primary
 * entity that operators interact with when setting up new agent deployments.
 *
 * @remarks
 * **Architecture Context:**
 * - **Central Entity**: Primary composition point for all deployment components
 * - **Uses**: Agent Configuration (N:1), Instruction Configuration (N:1)
 * - **Associated With**: Project (N:1 for organizational grouping), optionally a business location
 * - **Has**: Deployment Channel (1:1 - each deployment exposes through exactly one channel)
 * - **Pattern**: Multi-channel deployments require separate Deployment Configurations per channel
 *
 * **Provisioning Types:**
 * - **direct**: Agent processes interactions directly without additional chains
 * - **chained**: Uses a provisioning chain (STT â†’ Agent â†’ TTS) for voice processing
 *
 * **Deployment Lifecycle (`deploymentStatus`):**
 * - **pending**: Created but not yet activated
 * - **active**: Operational and accepting interactions
 * - **paused**: Temporarily paused
 * - **archived**: Retired
 *
 * @typedef {Object} DeploymentConfigurationProperties
 * @property {string} id - Unique identifier for the deployment configuration
 * @property {string} projectId - ID of the project this deployment belongs to for organizational grouping and access control
 * @property {string|null} [locationId] - ID of the business location this deployment is scoped to, if any
 * @property {string} deploymentChannelId - ID of the deployment channel (1:1 relationship)
 * @property {string} [deploymentName] - Optional human-readable name for administrative identification
 * @property {string} agentConfigurationId - ID of the agent configuration defining core behavior and capabilities (N:1)
 * @property {string} instructionConfigurationId - ID of the instruction configuration providing behavioral guidelines (N:1)
 * @property {DeploymentStatus} deploymentStatus - Current operational status ('pending', 'active', 'paused', 'archived')
 * @property {DeploymentProvisioningType|null} [provisioningType] - How this deployment processes interactions ('direct' or 'chained')
 * @property {string | null} [provisioningConfigChainId] - ID of the provisioning chain for voice processing (required for 'chained')
 * @property {boolean} isActive - Whether this deployment is currently active and accepting interactions (default: false)
 * @property {string[]|null} [widgetFaqs] - IDs of widget FAQs to surface in the chat widget for this deployment
 * @property {boolean} supportDataCatalog - Whether customer chat may augment the conversation with image galleries and the cart tray (default: false)
 * @property {boolean|null} [isSystemManaged] - Read-only. Whether this deployment is managed by the platform
 * @property {DeploymentChannel | null} [channel] - Populated deployment channel (for detail views)
 * @property {Project | null} [project] - Populated project information (for detail views)
 * @property {AgentInfo | null} [agent] - Populated lightweight agent reference (for detail views)
 * @property {InstructionInfo | null} [instruction] - Populated lightweight instruction reference (for detail views)
 * @property {number} [createdAt] - Unix timestamp (milliseconds) when created
 * @property {number} [updatedAt] - Unix timestamp (milliseconds) when last updated
 *
 * @example
 * ```typescript
 * const deployment: DeploymentConfiguration = {
 *   id: '123*',
 *   projectId: '456*',
 *   locationId: null,
 *   deploymentChannelId: 'abc*',
 *   deploymentName: 'Production Customer Support',
 *   agentConfigurationId: 'def*',
 *   instructionConfigurationId: 'ghi*',
 *   deploymentStatus: DeploymentStatus.ACTIVE,
 *   provisioningType: DeploymentProvisioningType.DIRECT,
 *   isActive: true,
 *   widgetFaqs: ['faq_hours', 'faq_booking'],
 *   supportDataCatalog: false,
 *   createdAt: Date.now(),
 *   updatedAt: Date.now()
 * };
 * ```
 */
export declare const DeploymentConfigurationSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    projectId: z.ZodString;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    deploymentChannelId: z.ZodString;
    deploymentName: z.ZodOptional<z.ZodString>;
    agentConfigurationId: z.ZodString;
    instructionConfigurationId: z.ZodString;
    deploymentStatus: z.ZodEnum<typeof DeploymentStatus>;
    provisioningType: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof DeploymentProvisioningType>>>;
    provisioningConfigChainId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    widgetFaqs: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    supportDataCatalog: z.ZodDefault<z.ZodBoolean>;
    isSystemManaged: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    channel: z.ZodNullable<z.ZodOptional<z.ZodIntersection<z.ZodObject<{
        id: z.ZodString;
        createdAt: z.ZodOptional<z.ZodNumber>;
        updatedAt: z.ZodOptional<z.ZodNumber>;
        deploymentType: z.ZodEnum<typeof import("../type-definitions").DeploymentType>;
        channelName: z.ZodOptional<z.ZodString>;
        recordingEnabled: z.ZodDefault<z.ZodBoolean>;
        isSystemChannel: z.ZodDefault<z.ZodBoolean>;
        channelIdentifier: z.ZodString;
    }, z.core.$strip>, z.ZodDiscriminatedUnion<[z.ZodObject<{
        deploymentType: z.ZodLiteral<import("../type-definitions").DeploymentType.CALLS>;
        channelIdentifier: z.ZodString;
        configuration: z.ZodObject<{
            phoneConfigurationId: z.ZodString;
            hasForwardingEnabled: z.ZodDefault<z.ZodBoolean>;
            forwardingPhoneNumber: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        deploymentType: z.ZodLiteral<import("../type-definitions").DeploymentType.SMS>;
        channelIdentifier: z.ZodString;
        configuration: z.ZodObject<{
            phoneConfigurationId: z.ZodString;
            hasForwardingEnabled: z.ZodDefault<z.ZodBoolean>;
            forwardingPhoneNumber: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        deploymentType: z.ZodLiteral<import("../type-definitions").DeploymentType.WEB>;
        channelIdentifier: z.ZodString;
        allowedOrigins: z.ZodOptional<z.ZodArray<z.ZodString>>;
        configuration: z.ZodObject<{
            communicationType: z.ZodDefault<z.ZodEnum<typeof import("../type-definitions").OttCommunicationType>>;
            customCssUrl: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodURL>>>;
            widgetConfiguration: z.ZodOptional<z.ZodObject<{
                position: z.ZodDefault<z.ZodEnum<{
                    left: "left";
                    right: "right";
                }>>;
                theme: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                    custom: "custom";
                    light: "light";
                    dark: "dark";
                }>>>;
                customTheme: z.ZodDefault<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>>;
            }, z.core.$strip>>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        deploymentType: z.ZodLiteral<import("../type-definitions").DeploymentType.MOBILE>;
        channelIdentifier: z.ZodString;
        configuration: z.ZodObject<{
            packageName: z.ZodDefault<z.ZodString>;
            platform: z.ZodDefault<z.ZodEnum<typeof import("../type-definitions").MobilePlatform>>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        deploymentType: z.ZodLiteral<import("../type-definitions").DeploymentType.SOCIAL_MESSAGING>;
        channelIdentifier: z.ZodString;
        configuration: z.ZodObject<{
            socialMessagingConfigurationId: z.ZodString;
            channelType: z.ZodEnum<typeof import("./interaction-channels.schema").SocialChannelType>;
            channelMode: z.ZodDefault<z.ZodEnum<typeof import("./interaction-channels.schema").SocialMessagingChannelMode>>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        deploymentType: z.ZodLiteral<import("../type-definitions").DeploymentType.EMAIL>;
        channelIdentifier: z.ZodEmail;
        configuration: z.ZodObject<{
            emailConfigurationId: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>], "deploymentType">>>>;
    project: z.ZodNullable<z.ZodOptional<z.ZodObject<{
        id: z.ZodString;
        createdAt: z.ZodOptional<z.ZodNumber>;
        updatedAt: z.ZodOptional<z.ZodNumber>;
        name: z.ZodString;
        regionId: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        compliance: z.ZodOptional<z.ZodArray<z.ZodString>>;
        isDefault: z.ZodDefault<z.ZodBoolean>;
        serviceStatus: z.ZodDefault<z.ZodEnum<typeof import("../type-definitions").ServiceStatus>>;
        metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    }, z.core.$strip>>>;
    agent: z.ZodNullable<z.ZodOptional<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        modelId: z.ZodString;
        textProcessingModelId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        defaultFunctionState: z.ZodEnum<typeof import("../type-definitions").LLMType>;
        createdAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        instructionConfigurationId: z.ZodString;
    }, z.core.$strip>>>;
    instruction: z.ZodNullable<z.ZodOptional<z.ZodObject<{
        id: z.ZodString;
        instructionName: z.ZodString;
        role: z.ZodString;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Type definition for Deployment Configuration.
 */
export type DeploymentConfiguration = z.infer<typeof DeploymentConfigurationSchema>;
/**
 * Zod schema for creating a new deployment configuration.
 *
 * Omits auto-generated fields, populated relations, read-only fields and the status/provisioning
 * fields set by the platform. New deployments start in the 'pending' status with 'direct'
 * provisioning.
 *
 * @example
 * ```typescript
 * const newDeployment: CreateDeploymentConfiguration = {
 *   projectId: '456*',
 *   deploymentChannelId: 'abc*',
 *   deploymentName: 'Website Support',
 *   agentConfigurationId: 'def*',
 *   instructionConfigurationId: 'ghi*',
 *   isActive: true,
 *   supportDataCatalog: false
 * };
 * ```
 */
export declare const CreateDeploymentConfigurationSchema: z.ZodObject<{
    isActive: z.ZodDefault<z.ZodBoolean>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    agentConfigurationId: z.ZodString;
    instructionConfigurationId: z.ZodString;
    projectId: z.ZodString;
    deploymentChannelId: z.ZodString;
    deploymentName: z.ZodOptional<z.ZodString>;
    provisioningConfigChainId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    widgetFaqs: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    supportDataCatalog: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>;
/**
 * Type definition for creating a deployment configuration.
 */
export type CreateDeploymentConfiguration = z.input<typeof CreateDeploymentConfigurationSchema>;
/**
 * Zod schema for creating a chained (STT â†’ Agent â†’ TTS) deployment configuration.
 *
 * Requires a provisioning chain and the initial 'pending' status; provisioning type defaults
 * to 'chained'.
 *
 * @example
 * ```typescript
 * const chainDeployment: CreateChainDeploymentConfiguration = {
 *   projectId: '456*',
 *   deploymentChannelId: 'abc*',
 *   agentConfigurationId: 'def*',
 *   instructionConfigurationId: 'ghi*',
 *   provisioningConfigChainId: 'chain_789',
 *   deploymentStatus: DeploymentStatus.PENDING,
 *   isActive: false
 * };
 * ```
 */
export declare const CreateChainDeploymentConfigurationSchema: z.ZodObject<{
    isActive: z.ZodDefault<z.ZodBoolean>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    agentConfigurationId: z.ZodString;
    instructionConfigurationId: z.ZodString;
    projectId: z.ZodString;
    deploymentChannelId: z.ZodString;
    deploymentName: z.ZodOptional<z.ZodString>;
    widgetFaqs: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    supportDataCatalog: z.ZodDefault<z.ZodBoolean>;
    provisioningConfigChainId: z.ZodString;
    deploymentStatus: z.ZodLiteral<DeploymentStatus.PENDING>;
    provisioningType: z.ZodDefault<z.ZodEnum<typeof DeploymentProvisioningType>>;
}, z.core.$strip>;
/**
 * Type definition for creating a chained deployment configuration.
 */
export type CreateChainDeploymentConfiguration = z.input<typeof CreateChainDeploymentConfigurationSchema>;
/**
 * Zod schema for updating an existing deployment configuration.
 *
 * All fields from CreateDeploymentConfigurationSchema are optional (partial) and keep no defaults,
 * with the id field required to identify the configuration to update.
 *
 * @example
 * ```typescript
 * const update: UpdateDeploymentConfiguration = {
 *   id: '123*',
 *   isActive: true,
 *   widgetFaqs: ['faq_hours']
 * };
 * ```
 */
export declare const UpdateDeploymentConfigurationSchema: z.ZodObject<import("../utils/update-schema.utils").WithoutUpdateDefaults<{
    isActive: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    locationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    agentConfigurationId: z.ZodOptional<z.ZodString>;
    instructionConfigurationId: z.ZodOptional<z.ZodString>;
    projectId: z.ZodOptional<z.ZodString>;
    deploymentChannelId: z.ZodOptional<z.ZodString>;
    deploymentName: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    widgetFaqs: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>>;
    supportDataCatalog: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    id: z.ZodString;
    provisioningConfigChainId: z.ZodOptional<z.ZodString>;
}>, z.core.$strip>;
/**
 * Type definition for updating a deployment configuration.
 */
export type UpdateDeploymentConfiguration = z.input<typeof UpdateDeploymentConfigurationSchema>;
/**
 * Zod schema for the deployment configuration API response (without populated relations).
 */
export declare const DeploymentConfigurationResultSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    agentConfigurationId: z.ZodString;
    instructionConfigurationId: z.ZodString;
    isSystemManaged: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    projectId: z.ZodString;
    deploymentChannelId: z.ZodString;
    deploymentName: z.ZodOptional<z.ZodString>;
    provisioningConfigChainId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    provisioningType: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof DeploymentProvisioningType>>>;
    deploymentStatus: z.ZodEnum<typeof DeploymentStatus>;
    widgetFaqs: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    supportDataCatalog: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>;
/**
 * Type definition for the deployment configuration API response.
 */
export type DeploymentConfigurationResult = z.infer<typeof DeploymentConfigurationResultSchema>;
/**
 * Zod schema for deployment configuration details with all relations fully populated.
 */
export declare const DeploymentConfigurationDetailsSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    agentConfigurationId: z.ZodString;
    instructionConfigurationId: z.ZodString;
    isSystemManaged: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    projectId: z.ZodString;
    deploymentChannelId: z.ZodString;
    deploymentName: z.ZodOptional<z.ZodString>;
    provisioningConfigChainId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    provisioningType: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof DeploymentProvisioningType>>>;
    deploymentStatus: z.ZodEnum<typeof DeploymentStatus>;
    widgetFaqs: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    supportDataCatalog: z.ZodDefault<z.ZodBoolean>;
    channel: z.ZodIntersection<z.ZodObject<{
        id: z.ZodString;
        createdAt: z.ZodOptional<z.ZodNumber>;
        updatedAt: z.ZodOptional<z.ZodNumber>;
        deploymentType: z.ZodEnum<typeof import("../type-definitions").DeploymentType>;
        channelName: z.ZodOptional<z.ZodString>;
        recordingEnabled: z.ZodDefault<z.ZodBoolean>;
        isSystemChannel: z.ZodDefault<z.ZodBoolean>;
        channelIdentifier: z.ZodString;
    }, z.core.$strip>, z.ZodDiscriminatedUnion<[z.ZodObject<{
        deploymentType: z.ZodLiteral<import("../type-definitions").DeploymentType.CALLS>;
        channelIdentifier: z.ZodString;
        configuration: z.ZodObject<{
            phoneConfigurationId: z.ZodString;
            hasForwardingEnabled: z.ZodDefault<z.ZodBoolean>;
            forwardingPhoneNumber: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        deploymentType: z.ZodLiteral<import("../type-definitions").DeploymentType.SMS>;
        channelIdentifier: z.ZodString;
        configuration: z.ZodObject<{
            phoneConfigurationId: z.ZodString;
            hasForwardingEnabled: z.ZodDefault<z.ZodBoolean>;
            forwardingPhoneNumber: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        deploymentType: z.ZodLiteral<import("../type-definitions").DeploymentType.WEB>;
        channelIdentifier: z.ZodString;
        allowedOrigins: z.ZodOptional<z.ZodArray<z.ZodString>>;
        configuration: z.ZodObject<{
            communicationType: z.ZodDefault<z.ZodEnum<typeof import("../type-definitions").OttCommunicationType>>;
            customCssUrl: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodURL>>>;
            widgetConfiguration: z.ZodOptional<z.ZodObject<{
                position: z.ZodDefault<z.ZodEnum<{
                    left: "left";
                    right: "right";
                }>>;
                theme: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                    custom: "custom";
                    light: "light";
                    dark: "dark";
                }>>>;
                customTheme: z.ZodDefault<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>>;
            }, z.core.$strip>>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        deploymentType: z.ZodLiteral<import("../type-definitions").DeploymentType.MOBILE>;
        channelIdentifier: z.ZodString;
        configuration: z.ZodObject<{
            packageName: z.ZodDefault<z.ZodString>;
            platform: z.ZodDefault<z.ZodEnum<typeof import("../type-definitions").MobilePlatform>>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        deploymentType: z.ZodLiteral<import("../type-definitions").DeploymentType.SOCIAL_MESSAGING>;
        channelIdentifier: z.ZodString;
        configuration: z.ZodObject<{
            socialMessagingConfigurationId: z.ZodString;
            channelType: z.ZodEnum<typeof import("./interaction-channels.schema").SocialChannelType>;
            channelMode: z.ZodDefault<z.ZodEnum<typeof import("./interaction-channels.schema").SocialMessagingChannelMode>>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        deploymentType: z.ZodLiteral<import("../type-definitions").DeploymentType.EMAIL>;
        channelIdentifier: z.ZodEmail;
        configuration: z.ZodObject<{
            emailConfigurationId: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>], "deploymentType">>;
    project: z.ZodObject<{
        id: z.ZodString;
        createdAt: z.ZodOptional<z.ZodNumber>;
        updatedAt: z.ZodOptional<z.ZodNumber>;
        name: z.ZodString;
        regionId: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        compliance: z.ZodOptional<z.ZodArray<z.ZodString>>;
        isDefault: z.ZodDefault<z.ZodBoolean>;
        serviceStatus: z.ZodDefault<z.ZodEnum<typeof import("../type-definitions").ServiceStatus>>;
        metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    }, z.core.$strip>;
    agent: z.ZodObject<{
        id: z.ZodString;
        createdAt: z.ZodOptional<z.ZodNumber>;
        updatedAt: z.ZodOptional<z.ZodNumber>;
        modelId: z.ZodString;
        name: z.ZodString;
        defaultFunctionState: z.ZodDefault<z.ZodEnum<typeof import("../type-definitions").LLMType>>;
        usesWiilSupportModel: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
        requiredModelConfig: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        isDefault: z.ZodDefault<z.ZodBoolean>;
        useCustomModel: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
        textProcessingModelId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        instructionConfigurationId: z.ZodString;
        assistantType: z.ZodDefault<z.ZodEnum<typeof import("../type-definitions").AssistantType>>;
        disableMultiMode: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        enableAutomaticLanguageSwitch: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        supportLanguages: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
        call_transfer_config: z.ZodCatch<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            bridgeId: z.ZodString;
            destinationType: z.ZodEnum<typeof import("./call-transfer-config.schema").HandoverDestinationType>;
        }, z.core.$strip>>>>>;
        metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        model: z.ZodOptional<z.ZodObject<{
            modelId: z.ZodString;
            proprietor: z.ZodEnum<typeof import("../type-definitions").SupportedProprietor>;
            name: z.ZodString;
            provider_model_id: z.ZodString;
            description: z.ZodString;
            type: z.ZodEnum<typeof import("../type-definitions").LLMType>;
            discontinued: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
            supportedVoices: z.ZodNullable<z.ZodOptional<z.ZodArray<z.ZodObject<{
                voiceId: z.ZodString;
                name: z.ZodString;
                description: z.ZodString;
                gender: z.ZodEnum<{
                    female: "female";
                    male: "male";
                    neutral: "neutral";
                }>;
                language: z.ZodNullable<z.ZodOptional<z.ZodString>>;
                isDefault: z.ZodDefault<z.ZodBoolean>;
            }, z.core.$strip>>>>;
            supportLanguages: z.ZodNullable<z.ZodOptional<z.ZodArray<z.ZodObject<{
                languageId: z.ZodString;
                name: z.ZodString;
                code: z.ZodString;
                isDefault: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
                isExperimental: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
            }, z.core.$strip>>>>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    instruction: z.ZodObject<{
        id: z.ZodString;
        createdAt: z.ZodOptional<z.ZodNumber>;
        updatedAt: z.ZodOptional<z.ZodNumber>;
        instructionName: z.ZodString;
        role: z.ZodString;
        introductionMessage: z.ZodOptional<z.ZodString>;
        instructions: z.ZodString;
        guardrails: z.ZodString;
        requiredSkills: z.ZodOptional<z.ZodArray<z.ZodString>>;
        validationRules: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        serviceId: z.ZodOptional<z.ZodString>;
        supportedServices: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../type-definitions").BusinessSupportServices>>>>;
        tools: z.ZodOptional<z.ZodArray<z.ZodString>>;
        isTemplate: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
        isPrimary: z.ZodDefault<z.ZodBoolean>;
        metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        knowledgeSourceIds: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodString>>>;
        knowledgeSources: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            updatedAt: z.ZodOptional<z.ZodNumber>;
            name: z.ZodString;
            sourceType: z.ZodEnum<typeof import("../type-definitions").KnowledgeTypes>;
            request_success: z.ZodBoolean;
            processingStatus: z.ZodDefault<z.ZodEnum<typeof import("../type-definitions").KnowledgeBaseProcessingStatus>>;
            content: z.ZodNullable<z.ZodOptional<z.ZodString>>;
            prepped_content: z.ZodNullable<z.ZodOptional<z.ZodString>>;
            content_path: z.ZodNullable<z.ZodOptional<z.ZodString>>;
            prepped_content_path: z.ZodNullable<z.ZodOptional<z.ZodString>>;
            original_content_url: z.ZodNullable<z.ZodOptional<z.ZodString>>;
            stored_content_url: z.ZodNullable<z.ZodOptional<z.ZodString>>;
            prepped_content_url: z.ZodNullable<z.ZodOptional<z.ZodString>>;
            content_size: z.ZodOptional<z.ZodNumber>;
            prepped_content_size: z.ZodOptional<z.ZodNumber>;
            storage_tier: z.ZodDefault<z.ZodEnum<typeof import("../type-definitions").StorageTier>>;
            createdAt: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
            last_accessed: z.ZodOptional<z.ZodNumber>;
            access_count: z.ZodDefault<z.ZodNumber>;
            is_compressed: z.ZodDefault<z.ZodBoolean>;
            compression_ratio: z.ZodOptional<z.ZodNumber>;
            metadata: z.ZodDefault<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>>;
            original_content_type: z.ZodNullable<z.ZodOptional<z.ZodString>>;
            content_hash: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        }, z.core.$strip>>>>;
        activeDeployments: z.ZodDefault<z.ZodNumber>;
        isSystemManaged: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    }, z.core.$strip>;
}, z.core.$strip>;
/**
 * Type definition for deployment configuration details.
 */
export type DeploymentConfigurationDetails = z.infer<typeof DeploymentConfigurationDetailsSchema>;
