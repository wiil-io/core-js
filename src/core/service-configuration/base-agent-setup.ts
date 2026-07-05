import z from "zod";
import { AgentCapabilities, AgentRoleTemplateIdentifier, SupportedProprietor } from "../type-definitions";
import { BaseModelSchema } from "../base.schema";

/**
 * @fileoverview Shared base schemas for dynamic AI assistant setup and model configuration.
 * @module service-configuration/base-agent-setup
 *
 * Provides foundational schemas for configuring AI assistants across different
 * channels (phone, web) and reusable provider model configuration schemas.
 */

/**
 * Text-based knowledge source schema.
 * Used to create a new knowledge source from raw text during a web agent update.
 *
 * @typedef {Object} TextBasedKnowledgeSource
 * @property {string|null} [name] - Optional human-readable name for the text knowledge source
 * @property {string} content - Raw text content to create as a new knowledge source
 */
export const TextBasedKnowledgeSourceSchema = z.object({
    name: z.string().nullable().optional().describe("Optional human-readable name for the text knowledge source"),
    content: z.string().min(1, "Content is required").describe("Raw text content to create as a new knowledge source"),
}).describe("Schema for creating a new text knowledge source during a web agent update");

/**
 * Base agent setup schema.
 *
 * @typedef {Object} DynamicBaseAgentSetup
 * @property {string} assistantName - Name of the AI assistant (max 30 characters)
 * @property {string} [instructionConfigurationId] - ID of the instruction configuration
 * @property {AgentRoleTemplateIdentifier} [role_template_identifier] - Role/persona for the agent
 * @property {AgentCapabilities[]} [capabilities] - List of enabled platform services
 * @property {string[]} [knowledgeSourceIds] - Knowledge source IDs to associate
 * @property {TextBasedKnowledgeSource|null} [textKnowledgeSource] - New text knowledge source to create and associate
 * @property {string} [language] - Language ID (e.g., en, es, fr)
 * @property {string} [voice] - Voice ID for voice interactions
 * @property {SupportedProprietor} [providerType] - AI model provider type
 * @property {string} [providerModelId] - Specific model ID from the provider
 */
export const DynamicBaseAgentSetupSchema = z.object({
    assistantName: z.string().max(30).describe("Name of the AI assistant to use in conversations"),
    instructionConfigurationId: z.string().optional().describe("ID of the instruction configuration to use for this assistant"),
    role_template_identifier: z.enum(AgentRoleTemplateIdentifier).optional().describe("The role or persona that the agent adopts with this instruction set"),
    capabilities: z.array(z.enum(AgentCapabilities)).optional().default([]).describe("List of platform services (tools) enabled for this agent configuration"),
    knowledgeSourceIds: z.array(z.string()).optional().describe("List of knowledge source IDs to associate with this assistant"),
    textKnowledgeSource: TextBasedKnowledgeSourceSchema.nullable().optional().describe("New text knowledge source to create and associate with this web agent"),
    language: z.string().optional().default("en").describe("Language ID for the assistant, e.g., en, es, fr, etc."),
    voice: z.string().optional().describe("Voice ID for the assistant, if applicable, used for voice interactions"),
    providerType: z.enum(SupportedProprietor).nullable().optional().describe("The AI model provider type for this agent configuration, e.g., OPENAI, AZURE, etc."),
    providerModelId: z.string().nullable().optional().describe("The specific model ID from the provider to use for this agent, e.g., gpt-4, gpt-3.5-turbo, etc."),
}).describe("Base schema for setting up an AI assistant, used for both phone and web channels");

/**
 * Model configuration schema.
 *
 * @typedef {Object} DynamicModelConfiguration
 * @property {SupportedProprietor} providerType - AI model provider type
 * @property {string} providerModelId - Specific model ID from the provider
 */
export const DynamicModelConfigurationSchema = z.object({
    providerType: z.enum(SupportedProprietor).describe("The AI model provider type for this agent configuration, e.g., OPENAI, AZURE, etc."),
    providerModelId: z.string().describe("The specific model ID from the provider to use for this agent, e.g., gpt-4, gpt-3.5-turbo, etc."),
}).describe("Base schema for model configuration");

/**
 * Speech-to-text model configuration schema.
 *
 * @typedef {Object} DynamicSTTModelConfiguration
 * @property {SupportedProprietor} providerType - AI model provider type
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
 * @property {SupportedProprietor} providerType - AI model provider type
 * @property {string} providerModelId - Specific model ID from the provider
 * @property {string} [languageId] - Language ID for speech synthesis
 * @property {string} [voiceId] - Voice ID for speech output
 */
export const DynamicTTSModelConfigurationSchema = DynamicModelConfigurationSchema.extend({
    languageId: z.string().optional().default("en").describe("Language ID for the text-to-speech model, e.g., en, es, fr, etc."),
    voiceId: z.string().optional().describe("Voice ID for the text-to-speech model, if applicable"),
}).describe("Schema for text-to-speech model configuration, extending the base model configuration with language and voice support");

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
export type DynamicAgentProcessingState = z.infer<typeof DynamicAgentProcessingStateSchema>;
export type DynamicAgentSetupResult = z.infer<typeof DynamicAgentSetupResultSchema>;
export type TextBasedKnowledgeSource = z.infer<typeof TextBasedKnowledgeSourceSchema>;
