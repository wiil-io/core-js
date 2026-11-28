import { z } from 'zod';
import { BaseModelSchema } from "../base.schema";
import { AgentConfigurationSchema, AgentInfoSchema } from './agent-config.schema';
import { InstructionConfigurationSchema, InstructionInfoSchema } from './instruction-config.schema';
import { DeploymentChannelSchema } from './interaction-channels.schema';
import { DeploymentProvisioningType, DeploymentStatus } from '../type-definitions';
import { ProjectSchema } from '../account/project.schema';
import { withoutUpdateDefaults } from '../utils/update-schema.utils';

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
export const DeploymentConfigurationSchema = BaseModelSchema.safeExtend({
    projectId: z.string().describe("ID of the project this deployment belongs to for organizational grouping, access control, and resource management"),
    locationId: z.string().nullable().optional().describe("ID of the business location this deployment is scoped to, if applicable"),
    deploymentChannelId: z.string().describe("ID of the deployment channel through which this deployment is accessible (1:1 relationship - each deployment has exactly one channel)"),
    deploymentName: z.string().optional().describe("Optional human-readable name for the deployment used in administrative interfaces and reporting"),
    agentConfigurationId: z.string().describe("ID of the agent configuration that defines the agent's core behavior, capabilities, and LLM model (N:1 relationship - multiple deployments can share an agent)"),
    instructionConfigurationId: z.string().describe("ID of the instruction configuration that provides behavioral guidelines, role definition, and conversation patterns for the agent (N:1 relationship)"),
    deploymentStatus: z.enum(DeploymentStatus).describe("Current operational status of the deployment: 'pending' (awaiting activation), 'active' (operational), 'paused' (temporarily paused) or 'archived' (retired)"),
    provisioningType: z.enum(DeploymentProvisioningType).nullable().optional().describe("How this deployment processes interactions: 'direct' for direct agent processing, 'chained' for a provisioning chain (STT â†’ Agent â†’ TTS)"),
    provisioningConfigChainId: z.string().optional().nullable().describe("ID of the provisioning configuration chain for voice processing (required for the 'chained' provisioning type, links STT, agent, and TTS models)"),
    isActive: z.boolean().default(false).describe("Whether this deployment is currently active and accepting user interactions (independent of deploymentStatus for granular control)"),
    widgetFaqs: z.array(z.string()).nullable().optional().describe("IDs of widget FAQs to surface in the chat widget for this deployment"),
    supportDataCatalog: z.boolean().default(false).describe("Whether customer chat may augment the conversation with image galleries and the cart tray. Applies to new chat sessions"),
    isSystemManaged: z.boolean().nullable().optional().describe("Read-only. Whether this deployment is managed by the platform rather than the organization"),
    channel: DeploymentChannelSchema.optional().nullable().describe("Populated deployment channel configuration including type, identifier, and channel-specific settings (null if not loaded)"),
    project: ProjectSchema.optional().nullable().describe("Populated project information including name and organizational details (null if not loaded)"),
    agent: AgentInfoSchema.optional().nullable().describe("Populated lightweight agent reference (id, name, model and operational mode; null if not loaded)"),
    instruction: InstructionInfoSchema.optional().nullable().describe("Populated lightweight instruction reference (id, name and role; null if not loaded)"),
});

/**
 * Type definition for Deployment Configuration.
 */
export type DeploymentConfiguration = z.infer<typeof DeploymentConfigurationSchema>;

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
export const CreateDeploymentConfigurationSchema = DeploymentConfigurationSchema.omit({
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
 * Type definition for creating a deployment configuration.
 */
export type CreateDeploymentConfiguration = z.input<typeof CreateDeploymentConfigurationSchema>;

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
export const CreateChainDeploymentConfigurationSchema = DeploymentConfigurationSchema.omit({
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
    provisioningConfigChainId: z.string().describe("ID of the provisioning chain configuration (STT â†’ Agent â†’ TTS) to use"),
    deploymentStatus: z.literal(DeploymentStatus.PENDING).describe("Initial deployment status (always 'pending' for new deployments)"),
    provisioningType: z.enum(DeploymentProvisioningType).default(DeploymentProvisioningType.CHAINED).describe("Provisioning type (defaults to 'chained' for chain deployments)"),
});

/**
 * Type definition for creating a chained deployment configuration.
 */
export type CreateChainDeploymentConfiguration = z.input<typeof CreateChainDeploymentConfigurationSchema>;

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
export const UpdateDeploymentConfigurationSchema = withoutUpdateDefaults(CreateDeploymentConfigurationSchema.partial().safeExtend({
    id: z.string().describe("Unique identifier of the deployment configuration to update"),
    provisioningConfigChainId: z.string().optional().describe("Optional provisioning chain configuration ID to update"),
}));

/**
 * Type definition for updating a deployment configuration.
 */
export type UpdateDeploymentConfiguration = z.input<typeof UpdateDeploymentConfigurationSchema>;

/**
 * Zod schema for the deployment configuration API response (without populated relations).
 */
export const DeploymentConfigurationResultSchema = DeploymentConfigurationSchema.omit({
    channel: true,
    project: true,
    agent: true,
    instruction: true,
});

/**
 * Type definition for the deployment configuration API response.
 */
export type DeploymentConfigurationResult = z.infer<typeof DeploymentConfigurationResultSchema>;

/**
 * Zod schema for deployment configuration details with all relations fully populated.
 */
export const DeploymentConfigurationDetailsSchema = DeploymentConfigurationSchema.omit({
    channel: true,
    project: true,
    agent: true,
    instruction: true,
}).safeExtend({
    channel: DeploymentChannelSchema.describe("Complete channel configuration details"),
    project: ProjectSchema.describe("Complete project details this deployment belongs to"),
    agent: AgentConfigurationSchema.describe("Complete agent configuration details"),
    instruction: InstructionConfigurationSchema.describe("Complete instruction configuration details"),
});

/**
 * Type definition for deployment configuration details.
 */
export type DeploymentConfigurationDetails = z.infer<typeof DeploymentConfigurationDetailsSchema>;
