import z from "zod";
/**
 * @fileoverview Provisioning configuration chain schema definitions.
 *
 * Provisioning chains orchestrate the complete voice interaction pipeline by linking Speech-to-Text (STT),
 * Agent Configuration, and Text-to-Speech (TTS) models. Used for voice-based deployments with CHAINED
 * provisioning type. Provisioning chains are read-only through the public API.
 *
 * @module service-configuration/provisioning-config
 */
/**
 * Zod schema for Speech-to-Text (STT) model configuration.
 *
 * Defines the STT model used to convert user speech to text in voice-based interactions.
 * Part of the provisioning chain's input processing stage.
 *
 * @remarks
 * **Architecture Context:**
 * - **Used In**: ProvisioningConfigChain (sttConfig field)
 * - **Purpose**: Converts incoming voice to text for agent processing
 * - **Pipeline Position**: First stage (Speech → Text)
 *
 * @typedef {Object} SttModelConfigProperties
 * @property {string} modelId - Identifier of the STT model from Wiil registry (e.g., 'whisper-v3', 'google-stt-enhanced')
 * @property {string} defaultLanguage - Default language code for speech recognition in ISO format (default: "en-US")
 *
 * @example
 * ```typescript
 * const sttConfig: SttModelConfig = {
 *   modelId: 'whisper-v3',
 *   defaultLanguage: 'en-US'
 * };
 * ```
 */
export declare const SttModelConfigSchema: z.ZodObject<{
    modelId: z.ZodString;
    defaultLanguage: z.ZodDefault<z.ZodString>;
}, z.core.$strip>;
/**
 * Type definition for STT model configuration.
 */
export type SttModelConfig = z.infer<typeof SttModelConfigSchema>;
/**
 * Zod schema for Text-to-Speech (TTS) model configuration.
 *
 * Defines the TTS model and voice used to convert agent text responses to speech in voice interactions.
 * Part of the provisioning chain's output generation stage.
 *
 * @remarks
 * **Architecture Context:**
 * - **Used In**: ProvisioningConfigChain (ttsConfig field)
 * - **Purpose**: Converts agent text responses to natural speech
 * - **Pipeline Position**: Final stage (Text → Speech)
 * - **Voice Selection**: References voices from WiilSupportModel.supportedVoices
 *
 * @typedef {Object} TtsModelConfigProperties
 * @property {string} modelId - Identifier of the TTS model from Wiil registry (e.g., 'eleven-labs-v2', 'google-tts-wavenet')
 * @property {string} voiceId - Identifier of the specific voice for speech synthesis (e.g., 'adam', 'rachel', 'en-us-neural-female')
 * @property {boolean} isCustomVoice - Whether voiceId is a business-supplied provider voice outside the platform registry (default: false)
 * @property {string} defaultLanguage - Default language code for speech synthesis (default: "en-US")
 * @property {Record<string, any>} [voiceSettings] - Optional voice-specific settings (pitch, speed, stability, etc.)
 *
 * @example
 * ```typescript
 * const ttsConfig: TtsModelConfig = {
 *   modelId: 'eleven-labs-v2',
 *   voiceId: 'adam',
 *   isCustomVoice: false,
 *   defaultLanguage: 'en-US',
 *   voiceSettings: { stability: 0.75, similarity_boost: 0.5 }
 * };
 * ```
 */
export declare const TtsModelConfigSchema: z.ZodObject<{
    modelId: z.ZodString;
    voiceId: z.ZodString;
    isCustomVoice: z.ZodDefault<z.ZodBoolean>;
    defaultLanguage: z.ZodDefault<z.ZodString>;
    voiceSettings: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
}, z.core.$strip>;
/**
 * Type definition for TTS model configuration.
 */
export type TtsModelConfig = z.infer<typeof TtsModelConfigSchema>;
/**
 * Zod schema for provisioning configuration chain.
 *
 * Represents a complete voice interaction processing pipeline that chains Speech-to-Text (STT),
 * Agent Configuration, and Text-to-Speech (TTS) for end-to-end voice conversations. Referenced
 * by Deployment Configurations with CHAINED provisioning type.
 *
 * @remarks
 * **Architecture Context:**
 * - **Used By**: Deployment Configuration (provisioningConfigChainId for CHAINED type)
 * - **Purpose**: Orchestrates complete voice interaction pipeline
 * - **Pipeline Flow**: User Speech → STT → Text → Agent → Text Response → TTS → Agent Speech
 * - **Organization**: Scoped to organization for multi-tenant isolation
 *
 * **Voice Processing Pipeline:**
 * 1. **STT Stage**: Converts incoming user speech to text using sttConfig
 * 2. **Agent Stage**: Processes text through agent (referenced by agentConfigurationId)
 * 3. **TTS Stage**: Converts agent text response to speech using ttsConfig
 *
 * @typedef {Object} ProvisioningConfigChainProperties
 * @property {string} id - Unique identifier for the provisioning chain
 * @property {string} chainName - Human-readable name for the provisioning chain for administrative identification
 * @property {string} [description] - Optional description of the chain's purpose, use case, and configuration details
 * @property {SttModelConfig} sttConfig - Speech-to-text model configuration for converting user voice to text (pipeline stage 1)
 * @property {string} agentConfigurationId - ID of the agent configuration to use for processing text interactions (pipeline stage 2)
 * @property {TtsModelConfig} ttsConfig - Text-to-speech model configuration for converting agent responses to voice (pipeline stage 3)
 * @property {number} [createdAt] - Unix timestamp (milliseconds) when created
 * @property {number} [updatedAt] - Unix timestamp (milliseconds) when last updated
 *
 * @example
 * ```typescript
 * const provisioningChain: ProvisioningConfigChain = {
 *   id: 'chain-123',
 *   chainName: 'Customer Support Voice Chain',
 *   description: 'Voice processing chain for customer support calls',
 *   sttConfig: {
 *     modelId: 'whisper-v3',
 *     defaultLanguage: 'en-US'
 *   },
 *   agentConfigurationId: 'agent-789',
 *   ttsConfig: {
 *     modelId: 'eleven-labs-v2',
 *     voiceId: 'adam',
 *     defaultLanguage: 'en-US'
 *   },
 *   createdAt: Date.now(),
 *   updatedAt: Date.now()
 * };
 * ```
 */
export declare const ProvisioningConfigChainSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    chainName: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    sttConfig: z.ZodObject<{
        modelId: z.ZodString;
        defaultLanguage: z.ZodDefault<z.ZodString>;
    }, z.core.$strip>;
    agentConfigurationId: z.ZodString;
    ttsConfig: z.ZodObject<{
        modelId: z.ZodString;
        voiceId: z.ZodString;
        isCustomVoice: z.ZodDefault<z.ZodBoolean>;
        defaultLanguage: z.ZodDefault<z.ZodString>;
        voiceSettings: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    }, z.core.$strip>;
}, z.core.$strip>;
/**
 * Type definition for provisioning configuration chain.
 */
export type ProvisioningConfigChain = z.infer<typeof ProvisioningConfigChainSchema>;
