import { z } from "zod";
import { BaseModelSchema } from "../base.schema";
import { BusinessSupportServices } from "../type-definitions/account-definitions";
import { withoutUpdateDefaults } from "../utils/update-schema.utils";
import { KnowledgeSourceSchema } from "./knowledge.schema";

/**
 * @fileoverview Instruction configuration schema definitions.
 *
 * The Instruction Configuration is the heart of agent behaviour in the Service Configuration architecture.
 * It contains the prompts, guidelines, and contextual instructions that fundamentally define how agents
 * operate during conversations.
 *
 * @module service-configuration/instruction-config
 */

/**
 * Zod schema for Instruction Configuration validation.
 *
 * The Instruction Configuration is the heart of agent behaviour in the Service Configuration architecture.
 * It contains the prompts, guidelines, and contextual instructions that fundamentally define how an agent
 * operates during conversations. A single Instruction Configuration can be associated with multiple Agent
 * Configurations (1:N relationship), allowing consistent behavioral guidelines across different agent types.
 *
 * @remarks
 * **Architecture Context:**
 * - **Central Role**: The Instruction Configuration is the core element that shapes agent behavior
 * - **Relationship**: 1:N with Agent Configurations - one instruction set can govern multiple agents
 * - **Reusability**: Designed to be reused across multiple deployments
 * - **Managed By**: Service Configuration (lifecycle management)
 * - **Used By**: Deployment Configurations reference instruction sets for agent behavior
 *
 * **Example Use Case:**
 * A "Customer Service Guidelines" instruction set might govern both a "Sales Agent" and a "Support Agent",
 * ensuring uniform tone and compliance while each agent maintains its specialized capabilities.
 *
 * @typedef {Object} InstructionConfigurationProperties
 * @property {string} id - Unique identifier for the instruction configuration
 * @property {string} instructionName - System-readable name, typically auto-generated based on role (e.g., 'customer-support-agent')
 * @property {string} role - The role or persona the agent should adopt (e.g., 'Customer Support Specialist', 'Sales Representative')
 * @property {string} [introductionMessage] - Initial greeting message presented to users when starting a conversation
 * @property {string} instructions - Detailed instructions that guide agent behavior, responses, conversation flow, and decision-making processes
 * @property {string} guardrails - Safety and behavioral constraints the agent must follow, including compliance rules, forbidden topics, and ethical guidelines
 * @property {string[]} [requiredSkills] - Specific skills or capabilities required for this instruction set (e.g., 'appointment_booking', 'order_management')
 * @property {Record<string, any>} [validationRules] - Custom validation rules for input/output processing to ensure response quality and format compliance
 * @property {string} [serviceId] - ID of the service this instruction configuration is associated with for organizational purposes
 * @property {BusinessSupportServices[]} [supportedServices=[]] - Platform business services (tools) enabled for this agent, such as appointment management or order processing
 * @property {string[]} [tools] - Tool identifiers the agent can use with this instruction set for extended capabilities
 * @property {boolean} [isTemplate=false] - Whether this is a reusable template for creating other instruction configurations (fixed at creation)
 * @property {boolean} isPrimary - Whether this is the primary system instruction configuration template used as a baseline (fixed at creation)
 * @property {Record<string, any>} [metadata] - Additional metadata for the instruction configuration, such as version info or custom attributes
 * @property {string[]} [knowledgeSourceIds=[]] - Array of IDs referencing knowledge sources that provide context and information for this instruction set
 * @property {KnowledgeSource[]} [knowledgeSources=[]] - Read-only. Hydrated knowledge sources referenced by knowledgeSourceIds
 * @property {number} activeDeployments - Read-only. Number of active deployments using this instruction configuration (default: 0)
 * @property {boolean|null} [isSystemManaged] - Read-only. Whether this instruction configuration is managed by the platform
 * @property {number} [createdAt] - Unix timestamp (milliseconds) when the configuration was created
 * @property {number} [updatedAt] - Unix timestamp (milliseconds) when the configuration was last updated
 *
 * @example
 * ```typescript
 * const instructionConfig: InstructionConfiguration = {
 *   id: '123*',
 *   instructionName: 'customer-support-agent',
 *   role: 'Customer Support Specialist',
 *   introductionMessage: 'Hello! How can I help you today?',
 *   instructions: 'You are a helpful customer support agent...',
 *   guardrails: 'Never share sensitive customer data...',
 *   supportedServices: [BusinessSupportServices.APPOINTMENT_MANAGEMENT],
 *   knowledgeSourceIds: ['789*'],
 *   knowledgeSources: [],
 *   activeDeployments: 2,
 *   isTemplate: false,
 *   isPrimary: false,
 *   createdAt: Date.now(),
 *   updatedAt: Date.now()
 * };
 * ```
 */
export const InstructionConfigurationSchema = BaseModelSchema.safeExtend({
    instructionName: z.string().describe("System-readable name for the instruction configuration, typically auto-generated based on the role (e.g., 'customer-support-agent', 'sales-representative')"),
    role: z.string().describe("The role or persona the agent should adopt during conversations (e.g., 'Customer Support Specialist', 'Sales Representative', 'Technical Advisor')"),
    introductionMessage: z.string().optional().describe("Initial greeting message presented to users when starting a conversation with the agent"),
    instructions: z.string().describe("Detailed instructions that fundamentally define how the agent operates, including behavioral guidelines, conversation flow, response patterns, and decision-making processes"),
    guardrails: z.string().describe("Safety and behavioral constraints the agent must strictly follow, including compliance rules, forbidden topics, ethical guidelines, and escalation criteria"),
    requiredSkills: z.array(z.string()).optional().describe("Specific skills or capabilities required for this instruction set (e.g., 'appointment_booking', 'order_management', 'technical_troubleshooting')"),
    validationRules: z.record(z.string(), z.any()).optional().describe("Custom validation rules for input/output processing to ensure response quality, format compliance, and data integrity"),
    serviceId: z.string().optional().describe("ID of the parent service this instruction configuration is associated with for organizational and access control purposes"),
    supportedServices: z.array(z.enum(BusinessSupportServices)).optional().default([]).describe("Array of platform business services (tools) enabled for this agent, such as appointment management, order processing, or payment handling"),
    tools: z.array(z.string()).optional().describe("Array of tool identifiers the agent can use with this instruction set for extended capabilities and integrations"),
    isTemplate: z.boolean().optional().default(false).describe("Whether this instruction configuration is a reusable template that can be used as a baseline for creating other instruction configurations. Set at creation; not changeable by update"),
    isPrimary: z.boolean().default(false).describe("Whether this is the primary system instruction configuration template used as the default baseline for new instruction configurations. Set at creation; not changeable by update"),
    metadata: z.record(z.string(), z.any()).optional().describe("Additional metadata for the instruction configuration, such as version information, tags, custom attributes, or categorization data"),
    knowledgeSourceIds: z.array(z.string()).optional().default([]).describe("Array of IDs referencing knowledge sources that provide contextual information, documentation, and domain knowledge for this instruction set (1:N relationship with Knowledge Sources)"),
    knowledgeSources: z.array(KnowledgeSourceSchema).optional().default([]).describe("Read-only. Complete knowledge source records referenced by knowledgeSourceIds, hydrated by the platform"),
    activeDeployments: z.number().default(0).describe("Read-only. Number of active deployments currently using this instruction configuration"),
    isSystemManaged: z.boolean().nullable().optional().describe("Read-only. Whether this instruction configuration is managed by the platform rather than the organization"),
});

/**
 * Type definition for Instruction Configuration.
 *
 * Represents a complete instruction configuration including all metadata,
 * behavioral guidelines, and knowledge sources.
 */
export type InstructionConfiguration = z.infer<typeof InstructionConfigurationSchema>;

/**
 * Zod schema for creating a new instruction configuration.
 *
 * Omits auto-generated fields (id, timestamps) and the read-only fields (knowledgeSources,
 * activeDeployments, isSystemManaged) that are populated by the system.
 *
 * @example
 * ```typescript
 * const newInstruction: CreateInstructionConfiguration = {
 *   instructionName: 'sales-agent',
 *   role: 'Sales Representative',
 *   introductionMessage: 'Hi! I can help you find the perfect solution.',
 *   instructions: 'You are a knowledgeable sales agent...',
 *   guardrails: 'Always be honest about product capabilities...',
 *   supportedServices: [BusinessSupportServices.PRODUCT_ORDER_MANAGEMENT],
 *   knowledgeSourceIds: ['123*'],
 *   isTemplate: false,
 *   isPrimary: false
 * };
 * ```
 */
export const CreateInstructionConfigurationSchema = InstructionConfigurationSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    knowledgeSources: true,
    activeDeployments: true,
    isSystemManaged: true,
});

/**
 * Type definition for creating a new instruction configuration.
 *
 * Represents the payload required to create a new instruction configuration,
 * excluding system-generated fields.
 */
export type CreateInstructionConfiguration = z.input<typeof CreateInstructionConfigurationSchema>;

/**
 * Zod schema for updating an existing instruction configuration.
 *
 * All fields from CreateInstructionConfigurationSchema are optional (partial) and keep no defaults,
 * with the id field required to identify the configuration to update.
 *
 * @remarks
 * Supports partial updates - only include the fields you want to modify.
 * `isTemplate` and `isPrimary` are fixed at creation and cannot be updated.
 * `supportedServices` and `knowledgeSourceIds` also accept null.
 *
 * @example
 * ```typescript
 * const updateInstruction: UpdateInstructionConfiguration = {
 *   id: '123*',
 *   introductionMessage: 'Hello! How may I assist you today?',
 *   guardrails: 'Updated safety guidelines...'
 * };
 * ```
 */
export const UpdateInstructionConfigurationSchema = withoutUpdateDefaults(CreateInstructionConfigurationSchema.omit({
    isTemplate: true,
    isPrimary: true,
    supportedServices: true,
    knowledgeSourceIds: true,
}).partial().safeExtend({
    id: z.string().describe("Unique identifier of the instruction configuration to update"),
    supportedServices: z.array(z.enum(BusinessSupportServices)).nullable().optional().describe("Array of platform business services (tools) enabled for this agent, such as appointment management, order processing, or payment handling"),
    knowledgeSourceIds: z.array(z.string()).nullable().optional().describe("Array of IDs referencing knowledge sources that provide contextual information for this instruction set"),
}));

/**
 * Type definition for updating an existing instruction configuration.
 *
 * Represents a partial update payload with required id field.
 */
export type UpdateInstructionConfiguration = z.input<typeof UpdateInstructionConfigurationSchema>;

/**
 * Zod schema for the lightweight instruction reference populated on deployment configurations.
 */
export const InstructionInfoSchema = z.object({
    id: z.string().describe("Unique identifier of the instruction configuration"),
    instructionName: z.string().describe("System-readable name of the instruction configuration"),
    role: z.string().describe("The role or persona the agent adopts with this instruction set"),
}).describe("Lightweight instruction configuration reference populated on deployment configurations");

/**
 * Type definition for the lightweight instruction reference.
 */
export type InstructionInfo = z.infer<typeof InstructionInfoSchema>;
