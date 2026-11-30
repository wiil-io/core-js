"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DynamicAgentSetupResultSchema = exports.DynamicAgentProcessingStateSchema = exports.UpdateDynamicTTSModelConfigurationSchema = exports.UpdateDynamicSTTModelConfigurationSchema = exports.DynamicTTSModelConfigurationSchema = exports.DynamicSTTModelConfigurationSchema = exports.DynamicModelConfigurationSchema = exports.DynamicBaseAgentSetupSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const type_definitions_1 = require("../type-definitions");
const base_schema_1 = require("../base.schema");
const knowledge_schema_1 = require("./knowledge.schema");
const update_schema_utils_1 = require("../utils/update-schema.utils");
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
exports.DynamicBaseAgentSetupSchema = zod_1.default.object({
    assistantName: zod_1.default.string().max(30).describe("Name of the AI assistant to use in conversations (max 30 characters)"),
    instructionConfigurationId: zod_1.default.string().optional().describe("ID of the instruction configuration to use for this assistant"),
    role_template_identifier: zod_1.default.enum(type_definitions_1.AgentRoleTemplateIdentifier).optional().describe("The role or persona that the agent adopts with this instruction set"),
    capabilities: zod_1.default.array(zod_1.default.enum(type_definitions_1.AgentCapabilities)).optional().default([]).describe("List of platform services (tools) enabled for this agent configuration"),
    knowledgeSourceIds: zod_1.default.array(zod_1.default.string()).optional().describe("List of knowledge source IDs to associate with this assistant"),
    textKnowledgeSource: knowledge_schema_1.CreateTextKnowledgeSourceSchema.omit({ metadata: true, merge_strategy: true }).nullable().optional().describe("New text knowledge source (optional name and at least 1000 characters of content) to create and associate with this assistant"),
    language: zod_1.default.string().optional().default("en").describe("Language ID for the assistant, e.g., en, es, fr, etc."),
    voice: zod_1.default.string().optional().describe("Voice ID for the assistant, if applicable, used for voice interactions"),
    isCustomVoice: zod_1.default.boolean().optional().default(false).describe("Whether voice is a provider-side voice the business supplied rather than one from the platform's registry for the chosen model. A custom voice is not validated against, or replaced by, the model's supported voices"),
    enableAutomaticLanguageSwitch: zod_1.default.boolean().nullable().optional().describe("Lets the agent switch to the customer's language during a conversation"),
    supportLanguages: zod_1.default.array(zod_1.default.string()).nullable().optional().describe("languageId values, taken from the agent model's supportLanguages, that the agent should support"),
    providerType: zod_1.default.enum(type_definitions_1.SupportedProprietor).nullable().optional().describe("The AI model provider (proprietor) for this agent, e.g., 'OpenAI', 'Google', 'Anthropic'"),
    providerModelId: zod_1.default.string().nullable().optional().describe("The specific model ID from the provider to use for this agent, e.g., gpt-4, gpt-3.5-turbo, etc."),
}).describe("Base schema for setting up an AI assistant, used for both phone and web channels");
/**
 * Model configuration schema.
 *
 * @typedef {Object} DynamicModelConfiguration
 * @property {SupportedProprietor} providerType - AI model provider (proprietor)
 * @property {string} providerModelId - Specific model ID from the provider
 */
exports.DynamicModelConfigurationSchema = zod_1.default.object({
    providerType: zod_1.default.enum(type_definitions_1.SupportedProprietor).describe("The AI model provider (proprietor), e.g., 'OpenAI', 'Google', 'Deepgram', 'ElevenLabs'"),
    providerModelId: zod_1.default.string().describe("The specific model ID from the provider to use for this agent, e.g., gpt-4, gpt-3.5-turbo, etc."),
}).describe("Base schema for model configuration");
/**
 * Speech-to-text model configuration schema.
 *
 * @typedef {Object} DynamicSTTModelConfiguration
 * @property {SupportedProprietor} providerType - AI model provider (proprietor)
 * @property {string} providerModelId - Specific model ID from the provider
 * @property {string} [languageId] - Language ID for speech recognition
 */
exports.DynamicSTTModelConfigurationSchema = exports.DynamicModelConfigurationSchema.extend({
    languageId: zod_1.default.string().optional().default("en").describe("Language ID for the speech-to-text model, e.g., en, es, fr, etc."),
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
exports.DynamicTTSModelConfigurationSchema = exports.DynamicModelConfigurationSchema.extend({
    languageId: zod_1.default.string().optional().default("en").describe("Language ID for the text-to-speech model, e.g., en, es, fr, etc."),
    voiceId: zod_1.default.string().optional().describe("Voice ID for the text-to-speech model, if applicable"),
    isCustomVoice: zod_1.default.boolean().optional().default(false).describe("Whether voiceId is a provider-side voice the business supplied rather than one from the platform's registry for this model. A custom voice is not validated against the model's supported voices"),
    voiceSettings: zod_1.default.record(zod_1.default.string(), zod_1.default.any()).optional().describe("Provider-specific tuning for this voice, such as stability or similarity settings (e.g., { stability: 0.75, similarity_boost: 0.5 })"),
}).describe("Schema for text-to-speech model configuration, extending the base model configuration with language and voice support");
/**
 * Speech-to-text model configuration accepted when updating a dynamic agent.
 *
 * Same fields as {@link DynamicSTTModelConfigurationSchema} without defaults, so an omitted
 * languageId leaves the stored value unchanged.
 */
exports.UpdateDynamicSTTModelConfigurationSchema = (0, update_schema_utils_1.withoutUpdateDefaults)(exports.DynamicSTTModelConfigurationSchema);
/**
 * Text-to-speech model configuration accepted when updating a dynamic agent.
 *
 * Same fields as {@link DynamicTTSModelConfigurationSchema} without defaults, so an omitted
 * languageId or isCustomVoice leaves the stored value unchanged.
 */
exports.UpdateDynamicTTSModelConfigurationSchema = (0, update_schema_utils_1.withoutUpdateDefaults)(exports.DynamicTTSModelConfigurationSchema);
/**
 * Agent processing state schema for tracking long-running setup operations.
 *
 * @typedef {Object} DynamicAgentProcessingState
 * @property {string} status - Current processing status (pending, in_progress, completed, failed)
 * @property {number} progressPercentage - Progress percentage (0-100)
 * @property {string} [message] - Additional details about current state
 */
exports.DynamicAgentProcessingStateSchema = zod_1.default.object({
    status: zod_1.default.enum(["pending", "in_progress", "completed", "failed"]).describe("Current processing status of the agent setup"),
    progressPercentage: zod_1.default.number().min(0).max(100).describe("Progress percentage of the agent setup process"),
    message: zod_1.default.string().optional().describe("Optional message providing additional details about the current processing state"),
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
exports.DynamicAgentSetupResultSchema = base_schema_1.BaseModelSchema.safeExtend({
    processingState: exports.DynamicAgentProcessingStateSchema.describe("Optional field to provide real-time processing state of the agent setup, useful for asynchronous operations"),
    success: zod_1.default.boolean().nullable().optional().describe("Indicates if the assistant setup was successful"),
    agentConfigurationId: zod_1.default.string().nullable().optional().describe("ID of the agent configuration created for this assistant"),
    instructionConfigurationId: zod_1.default.string().nullable().optional().describe("ID of the instruction configuration created for this assistant"),
    errorMessage: zod_1.default.string().optional().describe("Error message if the setup failed, otherwise undefined"),
    metadata: zod_1.default.record(zod_1.default.string(), zod_1.default.any()).nullable().optional().describe("Additional metadata about the assistant setup, if any"),
}).describe("Schema for the result of creating or setting up a new AI assistant with dynamic setup");
