"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WiilSupportModelSchema = void 0;
const zod_1 = require("zod");
const service_config_definitions_1 = require("../type-definitions/service-config.definitions");
const voice_language_schema_1 = require("./voice-language.schema");
/**
 * @fileoverview WIIL Platform support model schema definitions.
 *
 * The WIIL Platform Support Model Registry maintains a curated list of LLM models from various providers
 * (OpenAI, Anthropic, etc.) that are supported by the platform. This registry includes model metadata,
 * capabilities, and associated voices/languages for configuration and deployment.
 *
 * @module service-configuration/support-llm
 */
/**
 * Zod schema for WIIL Platform supported model configuration.
 *
 * Represents a language model registered in the WIIL Platform's support registry. The registry
 * provides a centralized catalog of available models with their capabilities, supported languages,
 * and voices. Agent Configurations reference these models via modelId.
 *
 * @remarks
 * **Architecture Context:**
 * - **Used By**: Agent Configuration (modelId reference)
 * - **Purpose**: Central registry of supported LLM models with their capabilities
 * - **Model Types** (`type`): 'sts', 'tts', 'stt', 'transcribe', 'text', 'multi_mode'
 * - **Providers**: OpenAI, Anthropic, Google, ElevenLabs, and other LLM proprietors
 *
 * **Model Lifecycle:**
 * - **Active**: Available for new deployments (discontinued: false)
 * - **Discontinued**: Legacy support only, not recommended for new deployments (discontinued: true)
 *
 * **Model ID Distinction:**
 * - **modelId**: WIIL Platform unique model identifier (NOT the provider's model ID)
 * - **provider_model_id**: Original model ID from the provider's system (e.g., 'gpt-4-1106-preview' from OpenAI)
 *
 * @typedef {Object} WIILSupportModelProperties
 * @property {string} modelId - WIIL Platform unique model identifier used in Agent Configuration references (e.g., 'YUSI21217J1', 'EYUW&*EU@H$#')
 * @property {SupportedProprietor} proprietor - Model proprietor/provider organization ('OpenAI', 'Anthropic', 'Google', 'ElevenLabs', etc.)
 * @property {string} name - Human-readable name of the model for display in UI (e.g., 'GPT-4 Turbo', 'Claude 3 Sonnet', 'ElevenLabs Multilingual v2')
 * @property {string} provider_model_id -Original model ID from the provider's system (e.g., 'gpt-4-1106-preview' for OpenAI, 'claude-3-sonnet-20240229' for Anthropic)
 * @property {string} description - Description of the model's capabilities, use cases, strengths, and limitations for selection guidance
 * @property {LLMType} type - Type of LLM functionality ('sts', 'tts', 'stt', 'transcribe', 'text' or 'multi_mode')
 * @property {boolean} discontinued - Whether this model has been discontinued and is only available for legacy support (default: false)
 * @property {Voice[] | null} [supportedVoices] - Array of voice configurations supported by this model (populated for TTS/voice models, null for text-only models)
 * @property {Language[] | null} [supportLanguages] - Array of languages supported by this model for processing and generation (null if language-agnostic)
 *
 * @example
 * ```typescript
 * const supportModel: WIILSupportModel = {
 *   modelId: 'YUSI21217J1',
 *   proprietor: SupportedProprietor.OPENAI,
 *   name: 'GPT-4 Turbo',
 *   provider_model_id: 'gpt-4-1106-preview',
 *   description: 'Latest GPT-4 model with improved performance',
 *   type: LLMType.TEXT,
 *   discontinued: false,
 *   supportedVoices: null,
 *   supportLanguages: [
 *     { languageId: 'en', name: 'English', code: 'en-US', isDefault: true }
 *   ]
 * };
 * ```
 */
exports.WiilSupportModelSchema = zod_1.z.object({
    modelId: zod_1.z.string().describe("WIIL Platform unique model identifier (NOT the provider's model ID) used in Agent Configuration references (e.g., 'YUSI21217J1', 'EYUW&*EU@H$#')"),
    proprietor: zod_1.z.enum(service_config_definitions_1.SupportedProprietor).describe("Model proprietor/provider organization that developed and maintains the model: 'OpenAI', 'Google', 'Anthropic', 'Groq', 'xAI', 'Deepgram', 'ElevenLabs', 'DeepSeek', 'Cartesia', 'Microsoft', 'Soniox', 'Qwen', 'Meta' or 'Custom Model'"),
    name: zod_1.z.string().describe("Human-readable name of the model for display in administrative interfaces and model selection UI (e.g., 'GPT-4 Turbo', 'Claude 3 Sonnet')"),
    provider_model_id: zod_1.z.string().describe("Original model identifier from the provider's system (e.g., 'gpt-4-1106-preview' for OpenAI, 'claude-3-sonnet-20240229' for Anthropic, used for API calls to the provider)"),
    description: zod_1.z.string().describe("Comprehensive description of the model's capabilities, recommended use cases, strengths, limitations, and selection guidance for administrators"),
    type: zod_1.z.enum(service_config_definitions_1.LLMType).describe("Type of LLM functionality provided by this model: 'sts' (speech-to-speech), 'tts' (text-to-speech), 'stt' (speech-to-text), 'transcribe', 'text' (text processing) or 'multi_mode' (combined text and voice)"),
    discontinued: zod_1.z.boolean().optional().default(false).describe("Whether this model has been discontinued by the provider and is only available for legacy support of existing deployments (not recommended for new deployments)"),
    supportedVoices: zod_1.z.array(voice_language_schema_1.VoiceSchema).optional().nullable().describe("Array of voice configurations supported by this model (populated for TTS and voice models with available voice options, null for text-only models)"),
    supportLanguages: zod_1.z.array(voice_language_schema_1.LanguageSchema).optional().nullable().describe("Array of languages supported by this model for processing, generation, and understanding (null if model is language-agnostic or supports all languages)"),
});
