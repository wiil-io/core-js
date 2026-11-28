import z from "zod";
import { AgentCapabilities, AgentRoleTemplateIdentifier, SupportedProprietor } from "../type-definitions";
import { BaseModelSchema } from "../base.schema";
import { CreateTextKnowledgeSourceSchema, type CreateTextKnowledgeSource } from "./knowledge.schema";
import { withoutUpdateDefaults } from "../utils/update-schema.utils";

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
export const DynamicBaseAgentSetupSchema = z.object({
    assistantName: z.string().max(30).describe("Name of the AI assistant to use in conversations (max 30 characters)"),
    instructionConfigurationId: z.string().optional().describe("ID of the instruction configuration to use for this assistant"),
    role_template_identifier: z.enum(AgentRoleTemplateIdentifier).optional().describe("The role or persona that the agent adopts with this instruction set"),
    capabilities: z.array(z.enum(AgentCapabilities)).optional().default([]).describe("List of platform services (tools) enabled for this agent configuration"),
    knowledgeSourceIds: z.array(z.string()).optional().describe("List of knowledge source IDs to associate with this assistant"),
    textKnowledgeSource: CreateTextKnowledgeSourceSchema.omit({ metadata: true, merge_strategy: true }).nullable().optional().describe("New text knowledge source (optional name and at least 1000 characters of content) to create and associate with this assistant"),
    language: z.string().optional().default("en").describe("Language ID for the assistant, e.g., en, es, fr, etc."),
    voice: z.string().optional().describe("Voice ID for the assistant, if applicable, used for voice interactions"),
    isCustomVoice: z.boolean().optional().default(false).describe("Whether voice is a provider-side voice the business supplied rather than one from the platform's registry for the chosen model. A custom voice is not validated against, or replaced by, the model's supported voices"),
    enableAutomaticLanguageSwitch: z.boolean().nullable().optional().describe("Lets the agent switch to the customer's language during a conversation"),
    supportLanguages: z.array(z.string()).nullable().optional().describe("languageId values, taken from the agent model's supportLanguages, that the agent should support"),
    providerType: z.enum(SupportedProprietor).nullable().optional().describe("The AI model provider (proprietor) for this agent, e.g., 'OpenAI', 'Google', 'Anthropic'"),
    providerModelId: z.string().nullable().optional().describe("The specific model ID from the provider to use for this agent, e.g., gpt-4, gpt-3.5-turbo, etc."),
}).describe("Base schema for setting up an AI assistant, used for both phone and web channels");

/**
 * Model configuration schema.
 *
 * @typedef {Object} DynamicModelConfiguration
 * @property {SupportedProprietor} providerType - AI model provider (proprietor)
 * @property {string} providerModelId - Specific model ID from the provider
 */
export const DynamicModelConfigurationSchema = z.object({
    providerType: z.enum(SupportedProprietor).describe("The AI model provider (proprietor), e.g., 'OpenAI', 'Google', 'Deepgram', 'ElevenLabs'"),
    providerModelId: z.string().describe("The specific model ID from the provider to use for this agent, e.g., gpt-4, gpt-3.5-turbo, etc."),
}).describe("Base schema for model configuration");

/**
 * Speech-to-text model configuration schema.
 *
 * @typedef {Object} DynamicSTTModelConfiguration
 * @property {SupportedProprietor} providerType - AI model provider (proprietor)
 * @property {string} providerModelId - Specific model ID from the provider
 * @property {string} [languageId] - Language ID for speech recognition
 */
export const DynamicSTTModelConfigurationSchema = DynamicModelConfigurationSchema.extend({
    languageId: z.string().optional().default("en").describe("Language ID for the speech-to-text model, e.g., en, es, fr, etc."),
}).describe("Schema for speech-to-text model configuration, extending the base model configuration with language support");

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
export const DynamicTTSModelConfigurationSchema = DynamicModelConfigurationSchema.extend({
    languageId: z.string().optional().default("en").describe("Language ID for the text-to-speech model, e.g., en, es, fr, etc."),
    voiceId: z.string().optional().describe("Voice ID for the text-to-speech model, if applicable"),
    isCustomVoice: z.boolean().optional().default(false).describe("Whether voiceId is a provider-side voice the business supplied rather than one from the platform's registry for this model. A custom voice is not validated against the model's supported voices"),
    voiceSettings: z.record(z.string(), z.any()).optional().describe("Provider-specific tuning for this voice, such as stability or similarity settings (e.g., { stability: 0.75, similarity_boost: 0.5 })"),
}).describe("Schema for text-to-speech model configuration, extending the base model configuration with language and voice support");

/**
 * Speech-to-text model configuration accepted when updating a dynamic agent.
 *
 * Same fields as {@link DynamicSTTModelConfigurationSchema} without defaults, so an omitted
 * languageId leaves the stored value unchanged.
 */
export const UpdateDynamicSTTModelConfigurationSchema = withoutUpdateDefaults(DynamicSTTModelConfigurationSchema);

/**
 * Text-to-speech model configuration accepted when updating a dynamic agent.
 *
 * Same fields as {@link DynamicTTSModelConfigurationSchema} without defaults, so an omitted
 * languageId or isCustomVoice leaves the stored value unchanged.
 */
export const UpdateDynamicTTSModelConfigurationSchema = withoutUpdateDefaults(DynamicTTSModelConfigurationSchema);

/**
 * Agent processing state schema for tracking long-running setup operations.
 *
 * @typedef {Object} DynamicAgentProcessingState
 * @property {string} status - Current processing status (pending, in_progress, completed, failed)
 * @property {number} progressPercentage - Progress percentage (0-100)
 * @property {string} [message] - Additional details about current state
 */
export const DynamicAgentProcessingStateSchema = z.object({
    status: z.enum(["pending", "in_progress", "completed", "failed"]).describe("Current processing status of the agent setup"),
    progressPercentage: z.number().min(0).max(100).describe("Progress percentage of the agent setup process"),
    message: z.string().optional().describe("Optional message providing additional details about the current processing state"),
}).describe("Schema for representing the processing state of a dynamic agent setup, useful for tracking long-running setup operations");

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
export const DynamicAgentSetupResultSchema = BaseModelSchema.safeExtend({
    processingState: DynamicAgentProcessingStateSchema.describe("Optional field to provide real-time processing state of the agent setup, useful for asynchronous operations"),
    success: z.boolean().nullable().optional().describe("Indicates if the assistant setup was successful"),
    agentConfigurationId: z.string().nullable().optional().describe("ID of the agent configuration created for this assistant"),
    instructionConfigurationId: z.string().nullable().optional().describe("ID of the instruction configuration created for this assistant"),
    errorMessage: z.string().optional().describe("Error message if the setup failed, otherwise undefined"),
    metadata: z.record(z.string(), z.any()).nullable().optional().describe("Additional metadata about the assistant setup, if any"),
}).describe("Schema for the result of creating or setting up a new AI assistant with dynamic setup");

export type DynamicBaseAgentSetup = z.infer<typeof DynamicBaseAgentSetupSchema>;
export type DynamicModelConfiguration = z.infer<typeof DynamicModelConfigurationSchema>;
export type DynamicSTTModelConfiguration = z.infer<typeof DynamicSTTModelConfigurationSchema>;
export type DynamicTTSModelConfiguration = z.infer<typeof DynamicTTSModelConfigurationSchema>;
export type UpdateDynamicSTTModelConfiguration = z.input<typeof UpdateDynamicSTTModelConfigurationSchema>;
export type UpdateDynamicTTSModelConfiguration = z.input<typeof UpdateDynamicTTSModelConfigurationSchema>;
export type DynamicAgentProcessingState = z.infer<typeof DynamicAgentProcessingStateSchema>;
export type DynamicAgentSetupResult = z.infer<typeof DynamicAgentSetupResultSchema>;
