import { z } from "zod";
import { AssistantType, LLMType } from "../type-definitions/service-config.definitions";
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
export declare const AgentConfigurationSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    modelId: z.ZodString;
    name: z.ZodString;
    defaultFunctionState: z.ZodDefault<z.ZodEnum<typeof LLMType>>;
    usesWiilSupportModel: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    requiredModelConfig: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    isDefault: z.ZodDefault<z.ZodBoolean>;
    useCustomModel: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    textProcessingModelId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    instructionConfigurationId: z.ZodString;
    assistantType: z.ZodDefault<z.ZodEnum<typeof AssistantType>>;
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
        proprietor: z.ZodEnum<typeof import("../type-definitions/service-config.definitions").SupportedProprietor>;
        name: z.ZodString;
        provider_model_id: z.ZodString;
        description: z.ZodString;
        type: z.ZodEnum<typeof LLMType>;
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
/**
 * Type definition for Agent Configuration.
 *
 * Represents a complete agent configuration including all metadata,
 * model settings, and operational parameters.
 */
export type AgentConfiguration = z.infer<typeof AgentConfigurationSchema>;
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
export declare const CreateAgentConfigurationSchema: z.ZodObject<{
    metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    isDefault: z.ZodDefault<z.ZodBoolean>;
    instructionConfigurationId: z.ZodString;
    modelId: z.ZodString;
    supportLanguages: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    defaultFunctionState: z.ZodDefault<z.ZodEnum<typeof LLMType>>;
    usesWiilSupportModel: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    requiredModelConfig: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    useCustomModel: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    textProcessingModelId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    assistantType: z.ZodDefault<z.ZodEnum<typeof AssistantType>>;
    disableMultiMode: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    enableAutomaticLanguageSwitch: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    name: z.ZodString;
}, z.core.$strip>;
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
export declare const UpdateAgentConfigurationSchema: z.ZodObject<import("../utils/update-schema.utils").WithoutUpdateDefaults<{
    metadata: z.ZodOptional<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    name: z.ZodOptional<z.ZodString>;
    isDefault: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    instructionConfigurationId: z.ZodOptional<z.ZodString>;
    modelId: z.ZodOptional<z.ZodString>;
    supportLanguages: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>>;
    defaultFunctionState: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof LLMType>>>;
    usesWiilSupportModel: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodBoolean>>>;
    requiredModelConfig: z.ZodOptional<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    useCustomModel: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodBoolean>>>;
    textProcessingModelId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    disableMultiMode: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodBoolean>>>;
    enableAutomaticLanguageSwitch: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodBoolean>>>;
    id: z.ZodString;
}>, z.core.$strip>;
/**
 * Type definition for updating an existing agent configuration.
 *
 * Represents a partial update payload with required id field.
 */
export type UpdateAgentConfiguration = z.input<typeof UpdateAgentConfigurationSchema>;
/**
 * Zod schema for the lightweight agent reference populated on deployment configurations.
 */
export declare const AgentInfoSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    modelId: z.ZodString;
    textProcessingModelId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    defaultFunctionState: z.ZodEnum<typeof LLMType>;
    createdAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    instructionConfigurationId: z.ZodString;
}, z.core.$strip>;
/**
 * Type definition for the lightweight agent reference.
 */
export type AgentInfo = z.infer<typeof AgentInfoSchema>;
