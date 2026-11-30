"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeploymentConfigurationDetailsSchema = exports.DeploymentConfigurationResultSchema = exports.UpdateDeploymentConfigurationSchema = exports.CreateChainDeploymentConfigurationSchema = exports.CreateDeploymentConfigurationSchema = exports.DeploymentConfigurationSchema = void 0;
const zod_1 = require("zod");
const base_schema_1 = require("../base.schema");
const agent_config_schema_1 = require("./agent-config.schema");
const instruction_config_schema_1 = require("./instruction-config.schema");
const interaction_channels_schema_1 = require("./interaction-channels.schema");
const type_definitions_1 = require("../type-definitions");
const project_schema_1 = require("../account/project.schema");
const update_schema_utils_1 = require("../utils/update-schema.utils");
/**
 * @fileoverview Deployment configuration schema definitions.
 *
 * Deployment Configuration is the central composition entity in the Service Configuration architecture.
 * It brings together agent behavior, instructions, organizational context, and channel configuration
 * to create a complete deployable unit. Each deployment has exactly one channel (1:1 relationship).
 *
 * @module service-configuration/deployment-config
 */
/**
 * Zod schema for deployment configuration validation.
 *
 * The Deployment Configuration is the central composition entity that brings together agent behavior,
 * instructions, and organizational context to create a deployable unit. It serves as the primary
 * entity that operators interact with when setting up new agent deployments.
 *
 * @remarks
 * **Architecture Context:**
 * - **Central Entity**: Primary composition point for all deployment components
 * - **Uses**: Agent Configuration (N:1), Instruction Configuration (N:1)
 * - **Associated With**: Project (N:1 for organizational grouping), optionally a business location
 * - **Has**: Deployment Channel (1:1 - each deployment exposes through exactly one channel)
 * - **Pattern**: Multi-channel deployments require separate Deployment Configurations per channel
 *
 * **Provisioning Types:**
 * - **direct**: Agent processes interactions directly without additional chains
 * - **chained**: Uses a provisioning chain (STT â†’ Agent â†’ TTS) for voice processing
 *
 * **Deployment Lifecycle (`deploymentStatus`):**
 * - **pending**: Created but not yet activated
 * - **active**: Operational and accepting interactions
 * - **paused**: Temporarily paused
 * - **archived**: Retired
 *
 * @typedef {Object} DeploymentConfigurationProperties
 * @property {string} id - Unique identifier for the deployment configuration
 * @property {string} projectId - ID of the project this deployment belongs to for organizational grouping and access control
 * @property {string|null} [locationId] - ID of the business location this deployment is scoped to, if any
 * @property {string} deploymentChannelId - ID of the deployment channel (1:1 relationship)
 * @property {string} [deploymentName] - Optional human-readable name for administrative identification
 * @property {string} agentConfigurationId - ID of the agent configuration defining core behavior and capabilities (N:1)
 * @property {string} instructionConfigurationId - ID of the instruction configuration providing behavioral guidelines (N:1)
 * @property {DeploymentStatus} deploymentStatus - Current operational status ('pending', 'active', 'paused', 'archived')
 * @property {DeploymentProvisioningType|null} [provisioningType] - How this deployment processes interactions ('direct' or 'chained')
 * @property {string | null} [provisioningConfigChainId] - ID of the provisioning chain for voice processing (required for 'chained')
 * @property {boolean} isActive - Whether this deployment is currently active and accepting interactions (default: false)
 * @property {string[]|null} [widgetFaqs] - IDs of widget FAQs to surface in the chat widget for this deployment
 * @property {boolean} supportDataCatalog - Whether customer chat may augment the conversation with image galleries and the cart tray (default: false)
 * @property {boolean|null} [isSystemManaged] - Read-only. Whether this deployment is managed by the platform
 * @property {DeploymentChannel | null} [channel] - Populated deployment channel (for detail views)
 * @property {Project | null} [project] - Populated project information (for detail views)
 * @property {AgentInfo | null} [agent] - Populated lightweight agent reference (for detail views)
 * @property {InstructionInfo | null} [instruction] - Populated lightweight instruction reference (for detail views)
 * @property {number} [createdAt] - Unix timestamp (milliseconds) when created
 * @property {number} [updatedAt] - Unix timestamp (milliseconds) when last updated
 *
 * @example
 * ```typescript
 * const deployment: DeploymentConfiguration = {
 *   id: '123*',
 *   projectId: '456*',
 *   locationId: null,
 *   deploymentChannelId: 'abc*',
 *   deploymentName: 'Production Customer Support',
 *   agentConfigurationId: 'def*',
 *   instructionConfigurationId: 'ghi*',
 *   deploymentStatus: DeploymentStatus.ACTIVE,
 *   provisioningType: DeploymentProvisioningType.DIRECT,
 *   isActive: true,
 *   widgetFaqs: ['faq_hours', 'faq_booking'],
 *   supportDataCatalog: false,
 *   createdAt: Date.now(),
 *   updatedAt: Date.now()
 * };
 * ```
 */
exports.DeploymentConfigurationSchema = base_schema_1.BaseModelSchema.safeExtend({
    projectId: zod_1.z.string().describe("ID of the project this deployment belongs to for organizational grouping, access control, and resource management"),
    locationId: zod_1.z.string().nullable().optional().describe("ID of the business location this deployment is scoped to, if applicable"),
    deploymentChannelId: zod_1.z.string().describe("ID of the deployment channel through which this deployment is accessible (1:1 relationship - each deployment has exactly one channel)"),
    deploymentName: zod_1.z.string().optional().describe("Optional human-readable name for the deployment used in administrative interfaces and reporting"),
    agentConfigurationId: zod_1.z.string().describe("ID of the agent configuration that defines the agent's core behavior, capabilities, and LLM model (N:1 relationship - multiple deployments can share an agent)"),
    instructionConfigurationId: zod_1.z.string().describe("ID of the instruction configuration that provides behavioral guidelines, role definition, and conversation patterns for the agent (N:1 relationship)"),
    deploymentStatus: zod_1.z.enum(type_definitions_1.DeploymentStatus).describe("Current operational status of the deployment: 'pending' (awaiting activation), 'active' (operational), 'paused' (temporarily paused) or 'archived' (retired)"),
    provisioningType: zod_1.z.enum(type_definitions_1.DeploymentProvisioningType).nullable().optional().describe("How this deployment processes interactions: 'direct' for direct agent processing, 'chained' for a provisioning chain (STT â†’ Agent â†’ TTS)"),
    provisioningConfigChainId: zod_1.z.string().optional().nullable().describe("ID of the provisioning configuration chain for voice processing (required for the 'chained' provisioning type, links STT, agent, and TTS models)"),
    isActive: zod_1.z.boolean().default(false).describe("Whether this deployment is currently active and accepting user interactions (independent of deploymentStatus for granular control)"),
    widgetFaqs: zod_1.z.array(zod_1.z.string()).nullable().optional().describe("IDs of widget FAQs to surface in the chat widget for this deployment"),
    supportDataCatalog: zod_1.z.boolean().default(false).describe("Whether customer chat may augment the conversation with image galleries and the cart tray. Applies to new chat sessions"),
    isSystemManaged: zod_1.z.boolean().nullable().optional().describe("Read-only. Whether this deployment is managed by the platform rather than the organization"),
    channel: interaction_channels_schema_1.DeploymentChannelSchema.optional().nullable().describe("Populated deployment channel configuration including type, identifier, and channel-specific settings (null if not loaded)"),
    project: project_schema_1.ProjectSchema.optional().nullable().describe("Populated project information including name and organizational details (null if not loaded)"),
    agent: agent_config_schema_1.AgentInfoSchema.optional().nullable().describe("Populated lightweight agent reference (id, name, model and operational mode; null if not loaded)"),
    instruction: instruction_config_schema_1.InstructionInfoSchema.optional().nullable().describe("Populated lightweight instruction reference (id, name and role; null if not loaded)"),
});
/**
 * Zod schema for creating a new deployment configuration.
 *
 * Omits auto-generated fields, populated relations, read-only fields and the status/provisioning
 * fields set by the platform. New deployments start in the 'pending' status with 'direct'
 * provisioning.
 *
 * @example
 * ```typescript
 * const newDeployment: CreateDeploymentConfiguration = {
 *   projectId: '456*',
 *   deploymentChannelId: 'abc*',
 *   deploymentName: 'Website Support',
 *   agentConfigurationId: 'def*',
 *   instructionConfigurationId: 'ghi*',
 *   isActive: true,
 *   supportDataCatalog: false
 * };
 * ```
 */
exports.CreateDeploymentConfigurationSchema = exports.DeploymentConfigurationSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    channel: true,
    project: true,
    agent: true,
    instruction: true,
    deploymentStatus: true,
    provisioningType: true,
    isSystemManaged: true,
});
/**
 * Zod schema for creating a chained (STT â†’ Agent â†’ TTS) deployment configuration.
 *
 * Requires a provisioning chain and the initial 'pending' status; provisioning type defaults
 * to 'chained'.
 *
 * @example
 * ```typescript
 * const chainDeployment: CreateChainDeploymentConfiguration = {
 *   projectId: '456*',
 *   deploymentChannelId: 'abc*',
 *   agentConfigurationId: 'def*',
 *   instructionConfigurationId: 'ghi*',
 *   provisioningConfigChainId: 'chain_789',
 *   deploymentStatus: DeploymentStatus.PENDING,
 *   isActive: false
 * };
 * ```
 */
exports.CreateChainDeploymentConfigurationSchema = exports.DeploymentConfigurationSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    channel: true,
    project: true,
    agent: true,
    instruction: true,
    deploymentStatus: true,
    provisioningType: true,
    provisioningConfigChainId: true,
    isSystemManaged: true,
}).safeExtend({
    provisioningConfigChainId: zod_1.z.string().describe("ID of the provisioning chain configuration (STT â†’ Agent â†’ TTS) to use"),
    deploymentStatus: zod_1.z.literal(type_definitions_1.DeploymentStatus.PENDING).describe("Initial deployment status (always 'pending' for new deployments)"),
    provisioningType: zod_1.z.enum(type_definitions_1.DeploymentProvisioningType).default(type_definitions_1.DeploymentProvisioningType.CHAINED).describe("Provisioning type (defaults to 'chained' for chain deployments)"),
});
/**
 * Zod schema for updating an existing deployment configuration.
 *
 * All fields from CreateDeploymentConfigurationSchema are optional (partial) and keep no defaults,
 * with the id field required to identify the configuration to update.
 *
 * @example
 * ```typescript
 * const update: UpdateDeploymentConfiguration = {
 *   id: '123*',
 *   isActive: true,
 *   widgetFaqs: ['faq_hours']
 * };
 * ```
 */
exports.UpdateDeploymentConfigurationSchema = (0, update_schema_utils_1.withoutUpdateDefaults)(exports.CreateDeploymentConfigurationSchema.partial().safeExtend({
    id: zod_1.z.string().describe("Unique identifier of the deployment configuration to update"),
    provisioningConfigChainId: zod_1.z.string().optional().describe("Optional provisioning chain configuration ID to update"),
}));
/**
 * Zod schema for the deployment configuration API response (without populated relations).
 */
exports.DeploymentConfigurationResultSchema = exports.DeploymentConfigurationSchema.omit({
    channel: true,
    project: true,
    agent: true,
    instruction: true,
});
/**
 * Zod schema for deployment configuration details with all relations fully populated.
 */
exports.DeploymentConfigurationDetailsSchema = exports.DeploymentConfigurationSchema.omit({
    channel: true,
    project: true,
    agent: true,
    instruction: true,
}).safeExtend({
    channel: interaction_channels_schema_1.DeploymentChannelSchema.describe("Complete channel configuration details"),
    project: project_schema_1.ProjectSchema.describe("Complete project details this deployment belongs to"),
    agent: agent_config_schema_1.AgentConfigurationSchema.describe("Complete agent configuration details"),
    instruction: instruction_config_schema_1.InstructionConfigurationSchema.describe("Complete instruction configuration details"),
});
