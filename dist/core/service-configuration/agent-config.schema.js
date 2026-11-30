"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AgentInfoSchema = exports.UpdateAgentConfigurationSchema = exports.CreateAgentConfigurationSchema = exports.AgentConfigurationSchema = void 0;
const zod_1 = require("zod");
const base_schema_1 = require("../base.schema");
const support_llm_1 = require("./support-llm");
const service_config_definitions_1 = require("../type-definitions/service-config.definitions");
const call_transfer_config_schema_1 = require("./call-transfer-config.schema");
const update_schema_utils_1 = require("../utils/update-schema.utils");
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
exports.AgentConfigurationSchema = base_schema_1.BaseModelSchema.safeExtend({
    modelId: zod_1.z.string().describe("Identifier of the LLM model from Wiil Support Registry to power this agent (e.g., 'YUSI21217J1'). References WiilSupportModel.modelId"),
    name: zod_1.z.string().describe("Personal name for the AI agent used in conversations (e.g., 'Sarah', 'James', 'Alex')"),
    defaultFunctionState: zod_1.z.enum(service_config_definitions_1.LLMType).default(service_config_definitions_1.LLMType.MULTI_MODE).describe("Default operational mode: 'sts' (speech-to-speech), 'tts', 'stt', 'transcribe', 'text' (text processing) or 'multi_mode' (combined text and voice)"),
    usesWiilSupportModel: zod_1.z.boolean().optional().default(true).describe("Whether this agent uses a model from Wiil's curated registry (true) or a custom external model (false)"),
    requiredModelConfig: zod_1.z.record(zod_1.z.string(), zod_1.z.any()).optional().describe("Model-specific configuration parameters as key-value pairs (e.g., { voiceId: 'adam', languageId: 'en-US', temperature: 0.7 })"),
    isDefault: zod_1.z.boolean().default(false).describe("Whether this is the default agent configuration for the organization"),
    useCustomModel: zod_1.z.boolean().optional().default(false).describe("Whether to opt out of platform default model configurations and only use the specified modelId and requiredModelConfig"),
    textProcessingModelId: zod_1.z.string().nullable().optional().describe("Specific model ID to use for text processing, if different from the main modelId"),
    instructionConfigurationId: zod_1.z.string().describe("ID of the Instruction Configuration providing behavioral guidelines and conversation patterns. Multiple agents can share the same instruction configuration (N:1)"),
    assistantType: zod_1.z.enum(service_config_definitions_1.AssistantType).default(service_config_definitions_1.AssistantType.GENERAL).describe("Channel specialization type: 'general' for multi-channel, 'web' for browser, 'phone' for telephony, 'email' for email. Set at creation; not changeable by update"),
    disableMultiMode: zod_1.z.boolean().nullable().optional().describe("Whether multi-mode (combined text and voice) functionality is disabled for this agent"),
    enableAutomaticLanguageSwitch: zod_1.z.boolean().nullable().optional().describe("Lets the agent switch to the customer's language during a conversation"),
    supportLanguages: zod_1.z.array(zod_1.z.string()).nullable().optional().describe("languageId values, taken from the agent model's supportLanguages, that the agent should support (e.g., ['en-US', 'es-US'])"),
    call_transfer_config: zod_1.z.array(call_transfer_config_schema_1.AgentCallTransferWiringSchema).nullable().optional().catch(undefined).describe("Read-only. Handover destinations this agent is wired to for live call transfer, resolved from the agent's handover policy assignments; the transfer number lives on each destination bridge. Never accepted on create or update"),
    metadata: zod_1.z.record(zod_1.z.string(), zod_1.z.any()).optional().describe("Additional metadata for organization including tags, categories, department, or custom attributes for filtering and reporting"),
    model: support_llm_1.WiilSupportModelSchema.optional().describe("Complete model information auto-populated from Wiil registry (includes provider, voices, languages). Omitted if not loaded or custom model"),
});
/**
 * Agent name accepted on create and update requests (max 30 characters).
 */
const AgentNameInputSchema = zod_1.z.string().max(30).describe("Personal name for the AI agent used in conversations, max 30 characters (e.g., 'Sarah', 'James', 'Alex')");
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
exports.CreateAgentConfigurationSchema = exports.AgentConfigurationSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    model: true,
    call_transfer_config: true,
}).safeExtend({
    name: AgentNameInputSchema,
});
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
exports.UpdateAgentConfigurationSchema = (0, update_schema_utils_1.withoutUpdateDefaults)(exports.CreateAgentConfigurationSchema.omit({
    assistantType: true,
}).partial().safeExtend({
    id: zod_1.z.string().describe("Unique identifier of the agent configuration to update"),
}));
/**
 * Zod schema for the lightweight agent reference populated on deployment configurations.
 */
exports.AgentInfoSchema = zod_1.z.object({
    id: zod_1.z.string().describe("Unique identifier of the agent configuration"),
    name: zod_1.z.string().describe("Personal name of the agent"),
    modelId: zod_1.z.string().describe("ID of the LLM model this agent uses"),
    textProcessingModelId: zod_1.z.string().nullable().optional().describe("Specific model ID used for text processing, if different from the main modelId"),
    defaultFunctionState: zod_1.z.enum(service_config_definitions_1.LLMType).describe("Default operational mode of this agent"),
    createdAt: zod_1.z.number().nullable().optional().describe("Unix timestamp (milliseconds) when the agent was created"),
    instructionConfigurationId: zod_1.z.string().describe("ID of the instruction configuration assigned to this agent"),
}).describe("Lightweight agent reference populated on deployment configurations");
