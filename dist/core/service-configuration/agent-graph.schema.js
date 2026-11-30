"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AgentGraphSchema = exports.AgentDeploymentNodeSchema = void 0;
const zod_1 = require("zod");
const agent_config_schema_1 = require("./agent-config.schema");
const instruction_config_schema_1 = require("./instruction-config.schema");
const knowledge_schema_1 = require("./knowledge.schema");
const deployment_config_schema_1 = require("./deployment-config.schema");
const interaction_channels_schema_1 = require("./interaction-channels.schema");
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
exports.AgentDeploymentNodeSchema = zod_1.z.object({
    deployment: deployment_config_schema_1.DeploymentConfigurationSchema.describe("Deployment configuration using this agent"),
    channel: interaction_channels_schema_1.DeploymentChannelSchema.nullable().optional().describe("Resolved deployment channel for this deployment"),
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
exports.AgentGraphSchema = zod_1.z.object({
    agent: agent_config_schema_1.AgentConfigurationSchema.describe("Core agent configuration — root node of the graph"),
    instruction: instruction_config_schema_1.InstructionConfigurationSchema.nullable().optional().describe("Instruction configuration (role/persona) linked to this agent"),
    knowledgeSources: zod_1.z.array(knowledge_schema_1.KnowledgeSourceSchema).default([]).describe("Knowledge sources attached to the instruction configuration"),
    deployments: zod_1.z.array(exports.AgentDeploymentNodeSchema).default([]).describe("All deployment configurations that use this agent, each paired with its channel"),
}).describe("Read-only agent graph — fully hydrated view of an agent with its instruction, knowledge sources, and deployment channels");
