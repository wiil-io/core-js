import z from "zod";
import { AgentRoleTemplateIdentifier, SupportedProprietor } from "../type-definitions";
import { type CreateTextKnowledgeSource } from "./knowledge.schema";
/**
 * @fileoverview Shared base schemas for dynamic AI assistant setup and model configuration.
 * @module service-configuration/base-agent-setup
 *
 * Provides foundational schemas for configuring AI assistants across different
 * channels (phone, web) and reusable provider model configuration schemas.
 */
/**
 * @deprecated Use {@link CreateTextKnowledgeSource} from `knowledge.schema` instead.
 */
export type TextBasedKnowledgeSource = CreateTextKnowledgeSource;
/**
 * Base agent setup schema.
 *
 * @typedef {Object} DynamicBaseAgentSetup
 * @property {string} assistantName - Name of the AI assistant (max 30 characters)
 * @property {string} [instructionConfigurationId] - ID of the instruction configuration
 * @property {AgentRoleTemplateIdentifier} [role_template_identifier] - Role/persona for the agent
 * @property {AgentCapabilities[]} [capabilities] - List of enabled platform services
 * @property {string[]} [knowledgeSourceIds] - Knowledge source IDs to associate
 * @property {Object|null} [textKnowledgeSource] - New text knowledge source ({ name?, content }) to create and associate
 * @property {string} [language] - Language ID (e.g., en, es, fr)
 * @property {string} [voice] - Voice ID for voice interactions
 * @property {boolean} [isCustomVoice=false] - Whether voice is a business-supplied provider voice outside the platform registry
 * @property {boolean|null} [enableAutomaticLanguageSwitch] - Lets the agent switch to the customer's language during a conversation
 * @property {string[]|null} [supportLanguages] - languageId values from the agent model's supportLanguages the agent should support
 * @property {SupportedProprietor} [providerType] - AI model provider (proprietor)
 * @property {string} [providerModelId] - Specific model ID from the provider
 */
export declare const DynamicBaseAgentSetupSchema: z.ZodObject<{
    assistantName: z.ZodString;
    instructionConfigurationId: z.ZodOptional<z.ZodString>;
    role_template_identifier: z.ZodOptional<z.ZodEnum<typeof AgentRoleTemplateIdentifier>>;
    capabilities: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../type-definitions").BusinessSupportServices>>>>;
    knowledgeSourceIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    textKnowledgeSource: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        content: z.ZodString;
    }, z.core.$strip>>>;
    language: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    voice: z.ZodOptional<z.ZodString>;
    isCustomVoice: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    enableAutomaticLanguageSwitch: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    supportLanguages: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    providerType: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof SupportedProprietor>>>;
    providerModelId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
/**
 * Model configuration schema.
 *
 * @typedef {Object} DynamicModelConfiguration
 * @property {SupportedProprietor} providerType - AI model provider (proprietor)
 * @property {string} providerModelId - Specific model ID from the provider
 */
export declare const DynamicModelConfigurationSchema: z.ZodObject<{
    providerType: z.ZodEnum<typeof SupportedProprietor>;
    providerModelId: z.ZodString;
}, z.core.$strip>;
/**
 * Speech-to-text model configuration schema.
 *
 * @typedef {Object} DynamicSTTModelConfiguration
 * @property {SupportedProprietor} providerType - AI model provider (proprietor)
 * @property {string} providerModelId - Specific model ID from the provider
 * @property {string} [languageId] - Language ID for speech recognition
 */
export declare const DynamicSTTModelConfigurationSchema: z.ZodObject<{
    providerType: z.ZodEnum<typeof SupportedProprietor>;
    providerModelId: z.ZodString;
    languageId: z.ZodDefault<z.ZodOptional<z.ZodString>>;
}, z.core.$strip>;
/**
 * Text-to-speech model configuration schema.
 *
 * @typedef {Object} DynamicTTSModelConfiguration
 * @property {SupportedProprietor} providerType - AI model provider (proprietor)
 * @property {string} providerModelId - Specific model ID from the provider
 * @property {string} [languageId] - Language ID for speech synthesis
 * @property {string} [voiceId] - Voice ID for speech output
 * @property {boolean} [isCustomVoice=false] - Whether voiceId is a business-supplied provider voice outside the platform registry
 * @property {Record<string, any>} [voiceSettings] - Provider-specific tuning for this voice
 */
export declare const DynamicTTSModelConfigurationSchema: z.ZodObject<{
    providerType: z.ZodEnum<typeof SupportedProprietor>;
    providerModelId: z.ZodString;
    languageId: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    voiceId: z.ZodOptional<z.ZodString>;
    isCustomVoice: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    voiceSettings: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
}, z.core.$strip>;
/**
 * Speech-to-text model configuration accepted when updating a dynamic agent.
 *
 * Same fields as {@link DynamicSTTModelConfigurationSchema} without defaults, so an omitted
 * languageId leaves the stored value unchanged.
 */
export declare const UpdateDynamicSTTModelConfigurationSchema: z.ZodObject<import("../utils/update-schema.utils").WithoutUpdateDefaults<{
    providerType: z.ZodEnum<typeof SupportedProprietor>;
    providerModelId: z.ZodString;
    languageId: z.ZodDefault<z.ZodOptional<z.ZodString>>;
}>, z.core.$strip>;
/**
 * Text-to-speech model configuration accepted when updating a dynamic agent.
 *
 * Same fields as {@link DynamicTTSModelConfigurationSchema} without defaults, so an omitted
 * languageId or isCustomVoice leaves the stored value unchanged.
 */
export declare const UpdateDynamicTTSModelConfigurationSchema: z.ZodObject<import("../utils/update-schema.utils").WithoutUpdateDefaults<{
    providerType: z.ZodEnum<typeof SupportedProprietor>;
    providerModelId: z.ZodString;
    languageId: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    voiceId: z.ZodOptional<z.ZodString>;
    isCustomVoice: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    voiceSettings: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
}>, z.core.$strip>;
/**
 * Agent processing state schema for tracking long-running setup operations.
 *
 * @typedef {Object} DynamicAgentProcessingState
 * @property {string} status - Current processing status (pending, in_progress, completed, failed)
 * @property {number} progressPercentage - Progress percentage (0-100)
 * @property {string} [message] - Additional details about current state
 */
export declare const DynamicAgentProcessingStateSchema: z.ZodObject<{
    status: z.ZodEnum<{
        pending: "pending";
        completed: "completed";
        failed: "failed";
        in_progress: "in_progress";
    }>;
    progressPercentage: z.ZodNumber;
    message: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
/**
 * Agent setup result schema.
 * Extends BaseModelSchema to include id, createdAt, and updatedAt fields.
 *
 * @typedef {Object} DynamicAgentSetupResult
 * @property {Object} processingState - Real-time processing state for async operations
 * @property {boolean} [success] - Whether the setup was successful (nullable during processing)
 * @property {string} [agentConfigurationId] - ID of the created agent configuration
 * @property {string} [instructionConfigurationId] - ID of the created instruction configuration
 * @property {string} [errorMessage] - Error message if setup failed
 * @property {Object} [metadata] - Additional metadata about the setup
 */
export declare const DynamicAgentSetupResultSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    processingState: z.ZodObject<{
        status: z.ZodEnum<{
            pending: "pending";
            completed: "completed";
            failed: "failed";
            in_progress: "in_progress";
        }>;
        progressPercentage: z.ZodNumber;
        message: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    success: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    agentConfigurationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    instructionConfigurationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    errorMessage: z.ZodOptional<z.ZodString>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
}, z.core.$strip>;
export type DynamicBaseAgentSetup = z.infer<typeof DynamicBaseAgentSetupSchema>;
export type DynamicModelConfiguration = z.infer<typeof DynamicModelConfigurationSchema>;
export type DynamicSTTModelConfiguration = z.infer<typeof DynamicSTTModelConfigurationSchema>;
export type DynamicTTSModelConfiguration = z.infer<typeof DynamicTTSModelConfigurationSchema>;
export type UpdateDynamicSTTModelConfiguration = z.input<typeof UpdateDynamicSTTModelConfigurationSchema>;
export type UpdateDynamicTTSModelConfiguration = z.input<typeof UpdateDynamicTTSModelConfigurationSchema>;
export type DynamicAgentProcessingState = z.infer<typeof DynamicAgentProcessingStateSchema>;
export type DynamicAgentSetupResult = z.infer<typeof DynamicAgentSetupResultSchema>;
