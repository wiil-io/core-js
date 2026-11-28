import { z } from "zod";
import { BaseModelSchema } from "../base.schema";
import { WiilSupportModelSchema } from "./support-llm";
import { AssistantType, LLMType } from "../type-definitions/service-config.definitions";
import { AgentCallTransferWiringSchema } from "./call-transfer-config.schema";
import { withoutUpdateDefaults } from "../utils/update-schema.utils";

/**
 * @fileoverview Agent configuration schema definitions.
 *
 * Agent Configurations define the core behavior, capabilities, and personality of AI agents.
 * They reference LLM models and instruction configurations, and can be reused across multiple
 * deployments. The Instruction Configuration (1:N relationship) governs agent behavior.
 *
 * @module service-configuration/agent-config
 */

/**
 * Zod schema for Agent Configuration validation.
 *
 * Agent Configurations define the core behavior, capabilities, and personality of AI agents in the
 * Service Configuration architecture. They are designed to be reusable across multiple deployments,
 * with each agent governed by an Instruction Configuration (1:N relationship). Multiple Agent
 * Configurations can share the same Instruction Configuration for consistent behavioral guidelines.
 *
 * @remarks
 * **Architecture Context:**
 * - **Managed By**: Service Configuration (lifecycle management)
 * - **Used By**: Deployment Configurations (N:1 - multiple deployments can use the same agent)
 * - **Associated With**: Instruction Configuration (1:N - one instruction set can govern multiple agents)
 * - **References**: Wiil Support Model Registry (via modelId)
 * - **Reusability**: Designed to be reused across multiple deployments with different channels
 *
 * **Call transfer:** `call_transfer_config` is read-only. It lists the handover destinations the
 * agent is wired to, resolved from the agent's handover policy assignments, and is never accepted
 * on create or update.
 *
 * @typedef {Object} AgentConfigurationProperties
 * @property {string} id - Unique identifier for the agent configuration
 * @property {string} modelId - Identifier of the LLM model from Wiil Support Registry. References WiilSupportModel.modelId
 * @property {string} name - Personal name for the AI agent (e.g., 'Sarah', 'James'); max 30 characters on create/update
 * @property {LLMType} defaultFunctionState - Default operational mode (default: 'multi_mode')
 * @property {boolean} [usesWiilSupportModel=true] - Whether this agent uses Wiil's supported model registry
 * @property {Record<string, any>} [requiredModelConfig] - Additional model parameters (e.g., { voiceId: 'adam', languageId: 'en-US' })
 * @property {boolean} [isDefault=false] - Whether this is the organization's default agent configuration
 * @property {boolean} [useCustomModel=false] - Whether to opt out of platform default model configurations
 * @property {string|null} [textProcessingModelId] - Specific model ID to use for text processing, if different from modelId
 * @property {string} instructionConfigurationId - ID of the instruction configuration providing behavioral guidelines (N:1)
 * @property {AssistantType} assistantType - Channel specialization type (default: 'general'); fixed after creation
 * @property {boolean|null} [disableMultiMode] - Whether multi-mode functionality is disabled for this agent
 * @property {boolean|null} [enableAutomaticLanguageSwitch] - Lets the agent switch to the customer's language during a conversation
 * @property {string[]|null} [supportLanguages] - languageId values from the model's supportLanguages the agent should support
 * @property {AgentCallTransferWiring[]|null} [call_transfer_config] - Read-only handover destinations for live call transfer
 * @property {Record<string, any>} [metadata] - Additional metadata for organization and filtering
 * @property {WiilSupportModel} [model] - Auto-populated model information from registry (omitted if not loaded)
 * @property {number} [createdAt] - Unix timestamp (milliseconds) when created
 * @property {number} [updatedAt] - Unix timestamp (milliseconds) when last updated
 *
 * @example
 * ```typescript
 * const agentConfig: AgentConfiguration = {
 *   id: '123*',
 *   modelId: 'YUSI21217J1',
 *   name: 'Sarah',
 *   defaultFunctionState: LLMType.MULTI_MODE,
 *   usesWiilSupportModel: true,
 *   isDefault: false,
 *   useCustomModel: false,
 *   instructionConfigurationId: '456*',
 *   assistantType: AssistantType.PHONE,
 *   enableAutomaticLanguageSwitch: true,
 *   supportLanguages: ['en-US', 'es-US'],
 *   call_transfer_config: [
 *     { bridgeId: 'bridge_sales_desk', destinationType: HandoverDestinationType.HUMAN_UNIT }
 *   ],
 *   metadata: { department: 'support' },
 *   createdAt: Date.now(),
 *   updatedAt: Date.now()
 * };
 * ```
 */
export const AgentConfigurationSchema = BaseModelSchema.safeExtend({
    modelId: z.string().describe("Identifier of the LLM model from Wiil Support Registry to power this agent (e.g., 'YUSI21217J1'). References WiilSupportModel.modelId"),
    name: z.string().describe("Personal name for the AI agent used in conversations (e.g., 'Sarah', 'James', 'Alex')"),
    defaultFunctionState: z.enum(LLMType).default(LLMType.MULTI_MODE).describe("Default operational mode: 'sts' (speech-to-speech), 'tts', 'stt', 'transcribe', 'text' (text processing) or 'multi_mode' (combined text and voice)"),
    usesWiilSupportModel: z.boolean().optional().default(true).describe("Whether this agent uses a model from Wiil's curated registry (true) or a custom external model (false)"),
    requiredModelConfig: z.record(z.string(), z.any()).optional().describe("Model-specific configuration parameters as key-value pairs (e.g., { voiceId: 'adam', languageId: 'en-US', temperature: 0.7 })"),
    isDefault: z.boolean().default(false).describe("Whether this is the default agent configuration for the organization"),
    useCustomModel: z.boolean().optional().default(false).describe("Whether to opt out of platform default model configurations and only use the specified modelId and requiredModelConfig"),
    textProcessingModelId: z.string().nullable().optional().describe("Specific model ID to use for text processing, if different from the main modelId"),
    instructionConfigurationId: z.string().describe("ID of the Instruction Configuration providing behavioral guidelines and conversation patterns. Multiple agents can share the same instruction configuration (N:1)"),
    assistantType: z.enum(AssistantType).default(AssistantType.GENERAL).describe("Channel specialization type: 'general' for multi-channel, 'web' for browser, 'phone' for telephony, 'email' for email. Set at creation; not changeable by update"),
    disableMultiMode: z.boolean().nullable().optional().describe("Whether multi-mode (combined text and voice) functionality is disabled for this agent"),
    enableAutomaticLanguageSwitch: z.boolean().nullable().optional().describe("Lets the agent switch to the customer's language during a conversation"),
    supportLanguages: z.array(z.string()).nullable().optional().describe("languageId values, taken from the agent model's supportLanguages, that the agent should support (e.g., ['en-US', 'es-US'])"),
    call_transfer_config: z.array(AgentCallTransferWiringSchema).nullable().optional().catch(undefined).describe("Read-only. Handover destinations this agent is wired to for live call transfer, resolved from the agent's handover policy assignments; the transfer number lives on each destination bridge. Never accepted on create or update"),
    metadata: z.record(z.string(), z.any()).optional().describe("Additional metadata for organization including tags, categories, department, or custom attributes for filtering and reporting"),
    model: WiilSupportModelSchema.optional().describe("Complete model information auto-populated from Wiil registry (includes provider, voices, languages). Omitted if not loaded or custom model"),
});

/**
 * Type definition for Agent Configuration.
 *
 * Represents a complete agent configuration including all metadata,
 * model settings, and operational parameters.
 */
export type AgentConfiguration = z.infer<typeof AgentConfigurationSchema>;

/**
 * Agent name accepted on create and update requests (max 30 characters).
 */
const AgentNameInputSchema = z.string().max(30).describe("Personal name for the AI agent used in conversations, max 30 characters (e.g., 'Sarah', 'James', 'Alex')");

/**
 * Zod schema for creating a new agent configuration.
 *
 * Omits auto-generated fields (id, timestamps, model) and the read-only
 * `call_transfer_config` wiring.
 *
 * @example
 * ```typescript
 * const newAgent: CreateAgentConfiguration = {
 *   modelId: 'YUSI21217J1',
 *   name: 'James',
 *   defaultFunctionState: LLMType.MULTI_MODE,
 *   usesWiilSupportModel: true,
 *   instructionConfigurationId: '789*',
 *   assistantType: AssistantType.WEB,
 *   requiredModelConfig: {
 *     voiceId: 'rachel',
 *     languageId: 'en-US'
 *   },
 *   metadata: { team: 'sales' }
 * };
 * ```
 */
export const CreateAgentConfigurationSchema = AgentConfigurationSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    model: true,
    call_transfer_config: true,
}).safeExtend({
    name: AgentNameInputSchema,
});

/**
 * Type definition for creating a new agent configuration.
 *
 * Represents the payload required to create a new agent, excluding
 * system-generated fields.
 */
export type CreateAgentConfiguration = z.input<typeof CreateAgentConfigurationSchema>;

/**
 * Zod schema for updating an existing agent configuration.
 *
 * All fields from CreateAgentConfigurationSchema are optional (partial) and keep no defaults,
 * with the id field required to identify the configuration to update. `assistantType` is fixed at
 * creation and cannot be updated.
 *
 * @example
 * ```typescript
 * const updatePayload: UpdateAgentConfiguration = {
 *   id: '123*',
 *   name: 'Alex',
 *   metadata: { team: 'enterprise-sales' }
 * };
 * ```
 */
export const UpdateAgentConfigurationSchema = withoutUpdateDefaults(CreateAgentConfigurationSchema.omit({
    assistantType: true,
}).partial().safeExtend({
    id: z.string().describe("Unique identifier of the agent configuration to update"),
}));

/**
 * Type definition for updating an existing agent configuration.
 *
 * Represents a partial update payload with required id field.
 */
export type UpdateAgentConfiguration = z.input<typeof UpdateAgentConfigurationSchema>;

/**
 * Zod schema for the lightweight agent reference populated on deployment configurations.
 */
export const AgentInfoSchema = z.object({
    id: z.string().describe("Unique identifier of the agent configuration"),
    name: z.string().describe("Personal name of the agent"),
    modelId: z.string().describe("ID of the LLM model this agent uses"),
    textProcessingModelId: z.string().nullable().optional().describe("Specific model ID used for text processing, if different from the main modelId"),
    defaultFunctionState: z.enum(LLMType).describe("Default operational mode of this agent"),
    createdAt: z.number().nullable().optional().describe("Unix timestamp (milliseconds) when the agent was created"),
    instructionConfigurationId: z.string().describe("ID of the instruction configuration assigned to this agent"),
}).describe("Lightweight agent reference populated on deployment configurations");

/**
 * Type definition for the lightweight agent reference.
 */
export type AgentInfo = z.infer<typeof AgentInfoSchema>;
