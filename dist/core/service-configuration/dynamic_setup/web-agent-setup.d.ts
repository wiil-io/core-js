import z from "zod";
import { OttCommunicationType } from "../../type-definitions";
/**
 * @fileoverview Web agent setup schemas for AI assistant configuration.
 * @module service-configuration/dynamic_setup/web-agent-setup
 *
 * Provides schemas for configuring AI assistants deployed on web channels.
 * Extends the base agent setup with web-specific settings like website URL,
 * communication type, and optional voice interaction configurations.
 */
/**
 * Web agent setup schema.
 *
 * @typedef {Object} DynamicWebAgentSetup
 * @property {string} websiteUrl - URL of the website for this assistant
 * @property {OttCommunicationType} [communicationType] - Communication method (text, voice, unified)
 * @property {Object|null} [widgetConfiguration] - Custom theme configuration for the web chat widget
 * @property {Object} [sttConfiguration] - Speech-to-text configuration for voice
 * @property {Object} [ttsConfiguration] - Text-to-speech configuration for voice
 */
export declare const DynamicWebAgentSchema: z.ZodObject<{
    assistantName: z.ZodString;
    instructionConfigurationId: z.ZodOptional<z.ZodString>;
    role_template_identifier: z.ZodOptional<z.ZodEnum<typeof import("../../type-definitions").AgentRoleTemplateIdentifier>>;
    capabilities: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../../type-definitions").BusinessSupportServices>>>>;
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
    providerType: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof import("../../type-definitions").SupportedProprietor>>>;
    providerModelId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    websiteUrl: z.ZodString;
    communicationType: z.ZodDefault<z.ZodOptional<z.ZodEnum<typeof OttCommunicationType>>>;
    widgetConfiguration: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodString>>>;
    sttConfiguration: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        providerType: z.ZodEnum<typeof import("../../type-definitions").SupportedProprietor>;
        providerModelId: z.ZodString;
        languageId: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    }, z.core.$strip>>>;
    ttsConfiguration: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        providerType: z.ZodEnum<typeof import("../../type-definitions").SupportedProprietor>;
        providerModelId: z.ZodString;
        languageId: z.ZodDefault<z.ZodOptional<z.ZodString>>;
        voiceId: z.ZodOptional<z.ZodString>;
        isCustomVoice: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
        voiceSettings: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Web agent setup result schema.
 *
 * @typedef {Object} DynamicWebAgentSetupResult
 * @property {boolean} success - Whether the setup was successful
 * @property {string} agentConfigurationId - ID of the created agent configuration
 * @property {string} instructionConfigurationId - ID of the created instruction configuration
 * @property {string[]|null} [integrationSnippets] - Code snippets for deploying the web assistant; absent while pending
 */
export declare const DynamicWebAgentSetupResultSchema: z.ZodObject<{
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
    integrationSnippets: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
}, z.core.$strip>;
/**
 * Schema for updating an existing web agent configuration.
 *
 * All fields are optional except id and keep no defaults. STT/TTS configurations use the update
 * variants, whose languageId and isCustomVoice keep no defaults.
 */
export declare const UpdateDynamicWebAgentSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    voice: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    instructionConfigurationId: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    language: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodString>>>;
    supportLanguages: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>>;
    enableAutomaticLanguageSwitch: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodBoolean>>>;
    websiteUrl: z.ZodOptional<z.ZodString>;
    knowledgeSourceIds: z.ZodOptional<z.ZodOptional<z.ZodArray<z.ZodString>>>;
    communicationType: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodEnum<typeof OttCommunicationType>>>>;
    widgetConfiguration: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodString>>>>;
    assistantName: z.ZodOptional<z.ZodString>;
    role_template_identifier: z.ZodOptional<z.ZodOptional<z.ZodEnum<typeof import("../../type-definitions").AgentRoleTemplateIdentifier>>>;
    capabilities: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../../type-definitions").BusinessSupportServices>>>>>;
    textKnowledgeSource: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodObject<{
        name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        content: z.ZodString;
    }, z.core.$strip>>>>;
    isCustomVoice: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodBoolean>>>;
    providerType: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof import("../../type-definitions").SupportedProprietor>>>>;
    providerModelId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    id: z.ZodString;
    sttConfiguration: z.ZodOptional<z.ZodNullable<z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
        providerType: z.ZodEnum<typeof import("../../type-definitions").SupportedProprietor>;
        providerModelId: z.ZodString;
        languageId: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    }>, z.core.$strip>>>;
    ttsConfiguration: z.ZodOptional<z.ZodNullable<z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
        providerType: z.ZodEnum<typeof import("../../type-definitions").SupportedProprietor>;
        providerModelId: z.ZodString;
        languageId: z.ZodDefault<z.ZodOptional<z.ZodString>>;
        voiceId: z.ZodOptional<z.ZodString>;
        isCustomVoice: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
        voiceSettings: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    }>, z.core.$strip>>>;
}>, z.core.$strip>;
export type DynamicWebAgentSetup = z.infer<typeof DynamicWebAgentSchema>;
export type UpdateDynamicWebAgent = z.input<typeof UpdateDynamicWebAgentSchema>;
export type DynamicWebAgentSetupResult = z.infer<typeof DynamicWebAgentSetupResultSchema>;
