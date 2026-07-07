import { z } from "zod";
import { AgentConfigurationSchema } from "./agent-config.schema";
import { InstructionConfigurationSchema } from "./instruction-config.schema";
import { KnowledgeSourceSchema } from "./knowledge.schema";
import { DeploymentConfigurationSchema } from "./deployment-config.schema";
import { DeploymentChannelSchema } from "./interaction-channels.schema";

/**
 * @fileoverview Read-only agent graph composite view.
 * @module service-configuration/agent-graph
 *
 * Fully hydrated graph of an agent and all its related entities, intended for
 * API responses, management UIs, and graph-aware operations. Read-only by design
 * — no Create/Update variants.
 */

// ============================================================================
// AGENT GRAPH — READ-ONLY COMPOSITE VIEW
// Full hydrated graph of an agent and all its related entities.
// Intended for API responses, management UIs, and graph-aware operations.
// No Create/Update variants — read-only by design.
// ============================================================================

/**
 * A single deployment node within the agent graph, pairing a deployment
 * configuration with its resolved channel.
 */
export const AgentDeploymentNodeSchema = z.object({
    deployment: DeploymentConfigurationSchema.describe("Deployment configuration using this agent"),
    channel: DeploymentChannelSchema.nullable().optional().describe("Resolved deployment channel for this deployment"),
}).describe("Deployment node in the agent graph — deployment configuration paired with its channel");

/**
 * Full read-only agent graph.
 *
 * Root: AgentConfiguration
 *   ├── instruction: InstructionConfiguration
 *   │     └── knowledgeSources: KnowledgeSource[]
 *   └── deployments: AgentDeploymentNode[]
 *         └── channel: DeploymentChannel
 */
export const AgentGraphSchema = z.object({
    agent: AgentConfigurationSchema.describe("Core agent configuration — root node of the graph"),
    instruction: InstructionConfigurationSchema.nullable().optional().describe("Instruction configuration (role/persona) linked to this agent"),
    knowledgeSources: z.array(KnowledgeSourceSchema).default([]).describe("Knowledge sources attached to the instruction configuration"),
    deployments: z.array(AgentDeploymentNodeSchema).default([]).describe("All deployment configurations that use this agent, each paired with its channel"),
}).describe("Read-only agent graph — fully hydrated view of an agent with its instruction, knowledge sources, and deployment channels");

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type AgentDeploymentNode = z.infer<typeof AgentDeploymentNodeSchema>;
export type AgentGraph = z.infer<typeof AgentGraphSchema>;
