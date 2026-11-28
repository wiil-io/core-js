# Agent and Instruction Configuration

This document covers Agent Configuration and Instruction Configuration schemas, the core components that define AI agent behavior and capabilities.

## Table of Contents

1. [Overview](#overview)
2. [AgentConfiguration](#agentconfiguration)
3. [AgentCallTransferWiring](#agentcalltransferwiring)
4. [InstructionConfiguration](#instructionconfiguration)
5. [AgentGraph](#agentgraph)
6. [Relationships](#relationships)
7. [Best Practices](#best-practices)

---

## Overview

Agent and Instruction configurations work together to define complete AI agent personas:

- **Agent Configuration** - Defines capabilities, model selection, and operational mode
- **Instruction Configuration** - Defines behavioral guidelines, prompts, and conversation flow

Together they create reusable, composable agent personas that can be deployed across multiple channels.

All enum values in this document are shown as they appear on the wire (for example `"multi_mode"`, `"phone"`).

---

## AgentConfiguration

Defines the core behavior, capabilities, and personality of AI agents.

### Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| modelId | string | Yes | - | LLM model ID from the Wiil Support Registry |
| name | string | Yes | - | Agent's personal name (max 30 characters on create/update) |
| defaultFunctionState | LLMType | Yes | `multi_mode` | Default operational mode |
| usesWiilSupportModel | boolean | No | `true` | Whether the agent uses a Wiil registry model |
| requiredModelConfig | object | No | - | Additional model parameters (e.g. `voiceId`, `languageId`) |
| isDefault | boolean | Yes | `false` | Whether this is the organization's default agent |
| useCustomModel | boolean | No | `false` | Opt out of platform default model configurations and use only `modelId` and `requiredModelConfig` |
| textProcessingModelId | string \| null | No | - | Model ID for text processing, if different from `modelId` |
| instructionConfigurationId | string | Yes | - | Reference to the instruction configuration |
| assistantType | AssistantType | Yes | `general` | Channel specialization. Set at creation; cannot be updated |
| disableMultiMode | boolean \| null | No | - | Disables multi-mode (combined text and voice) functionality |
| enableAutomaticLanguageSwitch | boolean \| null | No | - | Lets the agent switch to the customer's language during a conversation |
| supportLanguages | string[] \| null | No | - | `languageId` values, from the model's `supportLanguages`, the agent should support |
| call_transfer_config | AgentCallTransferWiring[] \| null | No | - | **Read-only.** Handover destinations the agent is wired to for live call transfer. Never accepted on create or update |
| metadata | object | No | - | Additional custom metadata |
| model | WiilSupportModel | No | - | **Read-only.** Populated model information from the Wiil registry; omitted when not loaded |
| createdAt | number | No | auto-generated | Creation timestamp (ms) |
| updatedAt | number | No | - | Last modification timestamp (ms) |

### Example

```json
{
  "id": "agent_abc123xyz",
  "modelId": "YUSI21217J1",
  "name": "Sarah",
  "defaultFunctionState": "multi_mode",
  "usesWiilSupportModel": true,
  "requiredModelConfig": {
    "voiceId": "rachel",
    "languageId": "en-US"
  },
  "isDefault": false,
  "useCustomModel": false,
  "textProcessingModelId": null,
  "instructionConfigurationId": "instr_456def",
  "assistantType": "phone",
  "disableMultiMode": null,
  "enableAutomaticLanguageSwitch": true,
  "supportLanguages": ["en-US", "es-US"],
  "call_transfer_config": [
    { "bridgeId": "bridge_sales_desk", "destinationType": "HUMAN_UNIT" },
    { "bridgeId": "bridge_billing_agent", "destinationType": "AGENT" }
  ],
  "metadata": {
    "department": "customer_support"
  },
  "model": {
    "modelId": "YUSI21217J1",
    "proprietor": "OpenAI",
    "name": "GPT-4o Realtime",
    "provider_model_id": "gpt-4o-realtime-preview",
    "description": "Real-time speech-to-speech model",
    "type": "multi_mode",
    "discontinued": false,
    "supportedVoices": null,
    "supportLanguages": null
  },
  "createdAt": 1699900000000,
  "updatedAt": 1699900000000
}
```

### CreateAgentConfiguration

All AgentConfiguration fields except `id`, `createdAt`, `updatedAt`, `model` and `call_transfer_config`. Defaults apply to omitted fields.

```json
{
  "modelId": "YUSI21217J1",
  "name": "James",
  "defaultFunctionState": "text",
  "usesWiilSupportModel": true,
  "instructionConfigurationId": "instr_789ghi",
  "assistantType": "web",
  "enableAutomaticLanguageSwitch": true,
  "supportLanguages": ["en-US", "fr-FR"],
  "metadata": {
    "team": "sales"
  }
}
```

### UpdateAgentConfiguration

`id` is required; every other create field is optional and no defaults are applied, so omitted fields keep their stored values. `assistantType` cannot be updated.

```json
{
  "id": "agent_abc123xyz",
  "name": "Alex",
  "isDefault": true,
  "supportLanguages": null
}
```

### Enums

#### LLMType (`defaultFunctionState`)

| Value | Description |
|-------|-------------|
| `sts` | Speech-to-speech |
| `tts` | Text-to-speech |
| `stt` | Speech-to-text |
| `transcribe` | Transcription |
| `text` | Text processing |
| `multi_mode` | Combined text and voice |

#### AssistantType

| Value | Description |
|-------|-------------|
| `general` | Multi-channel support |
| `web` | Optimized for web chat |
| `phone` | Optimized for telephony |
| `email` | Optimized for email |

---

## AgentCallTransferWiring

`call_transfer_config` on an agent is **read-only**. It lists the handover destinations the agent is wired to, resolved by the platform from the agent's handover policy assignments. Each destination is a bridge that owns its own transfer number and transfer type, so the agent only references the bridge.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| bridgeId | string | Yes | Destination bridge that carries the transfer number |
| destinationType | HandoverDestinationType | Yes | Kind of destination the bridge resolves to |

#### HandoverDestinationType

| Value | Description |
|-------|-------------|
| `HUMAN_UNIT` | A team or unit of human operators |
| `HUMAN_ACCOUNT` | A specific human user account |
| `AGENT` | Another AI agent |

```json
{
  "call_transfer_config": [
    { "bridgeId": "bridge_sales_desk", "destinationType": "HUMAN_UNIT" }
  ]
}
```

---

## InstructionConfiguration

The heart of agent behavior - contains prompts, guidelines, and conversation patterns.

### Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| instructionName | string | Yes | - | System-readable name |
| role | string | Yes | - | Persona the agent adopts |
| introductionMessage | string | No | - | Initial greeting message |
| instructions | string | Yes | - | Detailed behavioral guidelines |
| guardrails | string | Yes | - | Safety and compliance constraints |
| requiredSkills | string[] | No | - | Required capabilities |
| validationRules | object | No | - | Input/output validation rules |
| serviceId | string | No | - | Associated service ID |
| supportedServices | BusinessSupportServices[] | No | `[]` | Enabled business tools |
| tools | string[] | No | - | Tool identifiers the agent can use |
| isTemplate | boolean | No | `false` | Whether this is a reusable template. Set at creation; cannot be updated |
| isPrimary | boolean | Yes | `false` | Whether this is the primary template. Set at creation; cannot be updated |
| metadata | object | No | - | Additional metadata |
| knowledgeSourceIds | string[] | No | `[]` | Referenced knowledge sources |
| knowledgeSources | KnowledgeSource[] | No | `[]` | **Read-only.** Hydrated knowledge sources referenced by `knowledgeSourceIds` |
| activeDeployments | number | Yes | `0` | **Read-only.** Number of active deployments using this configuration |
| isSystemManaged | boolean \| null | No | - | **Read-only.** Whether the configuration is managed by the platform |
| createdAt | number | No | auto-generated | Creation timestamp (ms) |
| updatedAt | number | No | - | Last modification timestamp (ms) |

### Example

```json
{
  "id": "instr_abc123xyz",
  "instructionName": "customer-support-agent",
  "role": "Customer Support Specialist",
  "introductionMessage": "Hello! I'm Sarah, your customer support specialist. How can I help you today?",
  "instructions": "You are a helpful and professional customer support agent for Acme Corporation...",
  "guardrails": "Never share customer personal data with unauthorized parties...",
  "requiredSkills": ["order_management", "appointment_booking"],
  "supportedServices": ["product_order_management", "appointment_management"],
  "knowledgeSourceIds": ["knowledge_product_docs"],
  "knowledgeSources": [
    {
      "id": "knowledge_product_docs",
      "name": "Product Documentation",
      "sourceType": "document",
      "request_success": true,
      "processingStatus": "completed",
      "storage_tier": "firestore",
      "access_count": 12,
      "is_compressed": false,
      "metadata": {},
      "createdAt": 1699800000000
    }
  ],
  "activeDeployments": 2,
  "isSystemManaged": false,
  "isTemplate": false,
  "isPrimary": false,
  "metadata": {
    "version": "3.0"
  },
  "createdAt": 1699900000000,
  "updatedAt": 1699900000000
}
```

### CreateInstructionConfiguration

All InstructionConfiguration fields except `id`, `createdAt`, `updatedAt` and the read-only `knowledgeSources`, `activeDeployments` and `isSystemManaged`.

```json
{
  "instructionName": "sales-representative",
  "role": "Sales Representative",
  "introductionMessage": "Hi! I'm James from Acme Sales. How can I help?",
  "instructions": "You are a knowledgeable sales representative. Be consultative, not pushy.",
  "guardrails": "Never make false claims about products. Always be transparent about pricing.",
  "supportedServices": ["product_order_management"],
  "knowledgeSourceIds": ["knowledge_product_catalog"],
  "isTemplate": false,
  "isPrimary": false
}
```

### UpdateInstructionConfiguration

`id` is required; every other field is optional and no defaults are applied. `isTemplate` and `isPrimary` cannot be updated. `supportedServices` and `knowledgeSourceIds` also accept `null`.

```json
{
  "id": "instr_abc123xyz",
  "introductionMessage": "Hello! How may I assist you today?",
  "supportedServices": ["appointment_management", "table_reservation_management"]
}
```

Knowledge sources can also be linked or unlinked through the instruction configuration's knowledge-source endpoints, which take `{ "knowledgeSourceIds": [...] }`.

### Supported Business Services (`supportedServices`)

| Value | Description |
|-------|-------------|
| `appointment_management` | Scheduling and calendar management |
| `menu_order_management` | Restaurant menu and food orders |
| `product_order_management` | Product browsing and ordering |
| `table_reservation_management` | Table reservations |
| `room_reservation_management` | Room reservations |
| `rental_reservation_management` | Rental reservations |
| `reservation_management` | Combined reservation management (existing organizations) |
| `property_management` | Property listings and rentals |
| `membership_management` | Memberships and subscriptions |
| `none` | No business services |

---

## AgentGraph

A **read-only** composite view that returns an agent fully hydrated with its instruction configuration, attached knowledge sources, and every deployment (each paired with its channel).

There are **no Create/Update variants** — the graph is assembled server-side from the underlying entities. To modify it, update the individual resources (AgentConfiguration, InstructionConfiguration, KnowledgeSource, DeploymentConfiguration).

### Structure

```
AgentConfiguration (agent)
  ├── instruction: InstructionConfiguration
  │     └── knowledgeSources: KnowledgeSource[]
  └── deployments: AgentDeploymentNode[]
        └── channel: DeploymentChannel
```

### Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| agent | AgentConfiguration | Yes | - | Core agent configuration — root node of the graph |
| instruction | InstructionConfiguration \| null | No | - | Instruction configuration linked to this agent |
| knowledgeSources | KnowledgeSource[] | No | `[]` | Knowledge sources attached to the instruction configuration |
| deployments | AgentDeploymentNode[] | No | `[]` | All deployments that use this agent, each paired with its channel |

### AgentDeploymentNode

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| deployment | DeploymentConfiguration | Yes | Deployment configuration using this agent (its `agent`/`instruction` are the lightweight AgentInfo/InstructionInfo references) |
| channel | DeploymentChannel \| null | No | Resolved deployment channel for this deployment |

### Example

> Abbreviated — each node contains the full schema for its resource type.

```json
{
  "agent": {
    "id": "agent_abc123xyz",
    "modelId": "YUSI21217J1",
    "name": "Sarah",
    "assistantType": "phone",
    "instructionConfigurationId": "instr_456def"
  },
  "instruction": {
    "id": "instr_456def",
    "instructionName": "customer-support-agent",
    "role": "Customer Support Specialist"
  },
  "knowledgeSources": [
    { "id": "knowledge_product_docs", "name": "Product Docs" }
  ],
  "deployments": [
    {
      "deployment": { "id": "deploy_web_001", "deploymentStatus": "active" },
      "channel": { "id": "channel_web_widget", "deploymentType": "web" }
    }
  ]
}
```

---

## Relationships

```
┌─────────────────────────────────────────────────────────────────────┐
│              AGENT & INSTRUCTION RELATIONSHIPS                       │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   ┌──────────────────┐                                              │
│   │  Wiil Support    │                                              │
│   │     Model        │                                              │
│   └────────┬─────────┘                                              │
│            │ N:1                                                     │
│            ▼                                                         │
│   ┌──────────────────┐         ┌──────────────────┐                │
│   │     Agent        │         │   Instruction    │                │
│   │  Configuration   │────────►│  Configuration   │                │
│   │                  │   N:1   │                  │                │
│   │ - modelId        │         │ - role           │                │
│   │ - name           │         │ - instructions   │                │
│   │ - assistantType  │         │ - guardrails     │                │
│   │ - call_transfer  │         │ - knowledge[]    │                │
│   │   (read-only)    │         │                  │                │
│   └────────┬─────────┘         └────────┬─────────┘                │
│            │ N:1                        │ 1:N                       │
│            ▼                            ▼                           │
│   ┌──────────────────┐         ┌──────────────────┐                │
│   │   Deployment     │         │   Knowledge      │                │
│   │  Configuration   │         │    Source        │                │
│   └──────────────────┘         └──────────────────┘                │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Key Relationships

| From | To | Relationship | Description |
|------|----|--------------|-------------|
| AgentConfiguration | InstructionConfiguration | N:1 | Multiple agents can share instructions |
| AgentConfiguration | WiilSupportModel | N:1 | Agents reference models |
| InstructionConfiguration | KnowledgeSource | 1:N | Instructions reference knowledge |
| DeploymentConfiguration | AgentConfiguration | N:1 | Deployments use agents |

---

## Best Practices

### Agent Configuration

1. **Use descriptive names** - Agent names should be human-friendly and memorable (Sarah, James, Alex).
2. **Match assistantType to channel** - Use `phone` for telephony, `web` for chat widgets, `general` for multi-channel. It cannot be changed after creation.
3. **Choose supported languages from the model** - `supportLanguages` must use `languageId` values from the model's `supportLanguages`.
4. **Configure call transfers through handover policies** - `call_transfer_config` is resolved from handover policies and bridges; it cannot be set on the agent.
5. **Use metadata for organization** - Track department, version, team ownership in metadata.

### Instruction Configuration

6. **Be specific in instructions** - Detailed instructions produce better agent behavior than vague ones.
7. **Define clear guardrails** - Explicitly state what the agent should never do.
8. **Link knowledge sources** - Connect relevant documentation to improve agent accuracy.
9. **Decide template flags at creation** - `isTemplate` and `isPrimary` cannot be changed later.

---

## Quick Reference

| Pattern | Agent Config | Instruction Config |
|---------|--------------|-------------------|
| Support Bot | `multi_mode`, `general` | Support-focused instructions |
| Sales Agent | `text`, `web` | Sales-focused, product knowledge |
| Phone Agent | `multi_mode`, `phone` | Call handling |
| Email Assistant | `text`, `email` | Async, detailed responses |
