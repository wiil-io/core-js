# Dynamic Agent Setup

This document covers the Dynamic Agent Setup schemas for streamlined AI assistant configuration across phone and web channels.

## Table of Contents

1. [Overview](#overview)
2. [Phone Agent Setup](#phone-agent-setup)
3. [Web Agent Setup](#web-agent-setup)
4. [Model Configuration](#model-configuration)
5. [Processing State](#processing-state)
6. [Relationships](#relationships)
7. [Best Practices](#best-practices)

---

## Overview

Dynamic Agent Setup provides a simplified interface for creating and configuring AI assistants. Instead of manually creating separate Agent Configurations, Instruction Configurations, and Deployment Configurations, the dynamic setup schemas enable:

- **Unified Creation** - Single request creates all required configurations
- **Channel-Specific Settings** - Phone and web channels have tailored options
- **Async Processing** - Track progress for long-running setup operations
- **Partial Updates** - Modify existing configurations with partial data

---

## Phone Agent Setup

### DynamicPhoneAgentSetup

Extends base setup with phone-specific configuration options.

#### Additional Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| phoneConfigurationId | string | No | - | Phone configuration to use |
| testPhoneNumber | string | No | - | Phone number for testing |
| sttConfiguration | object | No | - | Speech-to-text config |
| ttsConfiguration | object | No | - | Text-to-speech config |

**Note:** Both sttConfiguration and ttsConfiguration must be provided together, or neither.

#### Example (Create Phone Agent)

```json
{
  "assistantName": "Alex",
  "role_template_identifier": "sales-representative",
  "capabilities": ["appointment_management", "product_order_management"],
  "language": "en",
  "phoneConfigurationId": "phone_config_main",
  "testPhoneNumber": "+15551234567",
  "sttConfiguration": {
    "providerType": "DEEPGRAM",
    "providerModelId": "nova-2",
    "languageId": "en"
  },
  "ttsConfiguration": {
    "providerType": "ELEVENLABS",
    "providerModelId": "eleven_multilingual_v2",
    "languageId": "en",
    "voiceId": "adam"
  }
}
```

### DynamicPhoneAgentSetupResult

Result schema for phone agent setup, extending the base result.

#### Additional Fields

| Field | Type | Description |
|-------|------|-------------|
| phoneNumber | string | Phone number associated with the configuration |

#### Example

```json
{
  "id": "setup_result_phone_001",
  "processingState": {
    "status": "completed",
    "progressPercentage": 100
  },
  "success": true,
  "agentConfigurationId": "agent_alex_phone",
  "instructionConfigurationId": "instr_sales_alex",
  "phoneNumber": "+15551234567",
  "createdAt": 1699900000000,
  "updatedAt": 1699900005000
}
```

### UpdateDynamicPhoneAgent

Schema for updating existing phone agent configurations. All fields are optional except id.

**Note:** phoneConfigurationId cannot be changed after creation.

#### Example

```json
{
  "id": "agent_alex_phone",
  "assistantName": "Alex Updated",
  "capabilities": ["appointment_management", "product_order_management", "menu_order_management"],
  "ttsConfiguration": {
    "providerType": "ELEVENLABS",
    "providerModelId": "eleven_turbo_v2_5",
    "languageId": "en",
    "voiceId": "rachel"
  }
}
```

---

## Web Agent Setup

### DynamicWebAgentSetup

Extends base setup with web-specific configuration options.

#### Additional Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| websiteUrl | string | Yes | - | URL of the website |
| communicationType | enum | No | unified | Communication method (OttCommunicationType) |
| widgetConfiguration | object \| null | No | - | Web chat widget configuration as a key-value string map (keys are widget properties such as `primaryColor`, `widgetTitle`, `position`, `theme`, `features` — see the [Widget Configuration Guide](./widget-configuration-guide.mdx)) |
| knowledgeSourceIds | string[] | No | - | Existing knowledge source IDs to associate |
| textKnowledgeSource | object | No | - | New text knowledge source to create and associate (see below) |
| sttConfiguration | object | No | - | Speech-to-text config |
| ttsConfiguration | object | No | - | Text-to-speech config |

**Note:** Both sttConfiguration and ttsConfiguration must be provided together, or neither.

#### Communication Types

| Type | Description |
|------|-------------|
| text | Text-only communication |
| voice | Voice communication |
| unified | Combined text and voice communication |

#### Example (Create Web Agent)

```json
{
  "assistantName": "Maya",
  "role_template_identifier": "customer-support-general",
  "capabilities": ["appointment_management"],
  "knowledgeSourceIds": ["knowledge_help_center"],
  "language": "en",
  "websiteUrl": "https://www.example.com",
  "communicationType": "unified",
  "widgetConfiguration": {
    "primaryColor": "#0d9488",
    "widgetTitle": "Chat with Maya",
    "position": "bottom-right",
    "theme": "light",
    "features": "chat,voice"
  }
}
```

#### Example (Web Agent with Voice)

```json
{
  "assistantName": "James",
  "role_template_identifier": "sales-representative",
  "capabilities": ["product_order_management"],
  "websiteUrl": "https://shop.example.com",
  "communicationType": "unified",
  "sttConfiguration": {
    "providerType": "DEEPGRAM",
    "providerModelId": "nova-2",
    "languageId": "en"
  },
  "ttsConfiguration": {
    "providerType": "ELEVENLABS",
    "providerModelId": "eleven_multilingual_v2",
    "languageId": "en",
    "voiceId": "sam"
  }
}
```

### TextBasedKnowledgeSource (Dynamic Knowledge Creation)

`textKnowledgeSource` lets the setup **create a brand-new knowledge source from raw text inline**, without pre-creating it. The new source is associated to the agent's **Instruction Configuration** — and therefore the **Agent Configuration** — so the agent can immediately use it for grounded responses.

This complements `knowledgeSourceIds` (which links **existing** sources): use `knowledgeSourceIds` for sources that already exist, and `textKnowledgeSource` to seed a new one during setup.

#### Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| content | string | Yes | Raw text content to create as a new knowledge source (minimum 1000 characters) |
| name | string \| null | No | Optional human-readable name for the text knowledge source |
| metadata | object | No | Additional metadata (tags, categories, custom attributes) |

This field uses the canonical `CreateTextKnowledgeSourceSchema` (see [Knowledge & Provisioning → Create Text Knowledge Source](./knowledge-provisioning.md#create-text-knowledge-source)); the created source is stored as a **`CORPUS`** knowledge source.

#### Example (Web Agent with Inline Knowledge)

```json
{
  "assistantName": "Maya",
  "role_template_identifier": "customer-support-general",
  "capabilities": ["appointment_management"],
  "knowledgeSourceIds": ["knowledge_help_center"],
  "textKnowledgeSource": {
    "name": "Return Policy",
    "content": "Customers may return unused items within 30 days of purchase with a receipt for a full refund."
  },
  "language": "en",
  "websiteUrl": "https://www.example.com",
  "communicationType": "unified"
}
```

The created knowledge source is linked to the generated instruction configuration, so it is queryable by the agent as soon as setup completes.

### DynamicWebAgentSetupResult

Result schema for web agent setup, extending the base result.

#### Additional Fields

| Field | Type | Description |
|-------|------|-------------|
| integrationSnippets | array | Code snippets for deploying the web assistant |

#### Example

```json
{
  "id": "setup_result_web_001",
  "processingState": {
    "status": "completed",
    "progressPercentage": 100
  },
  "success": true,
  "agentConfigurationId": "agent_maya_web",
  "instructionConfigurationId": "instr_support_maya",
  "integrationSnippets": [
    "<script src=\"https://cdn.example.com/widget.js\" data-agent=\"agent_maya_web\"></script>",
    "<div id=\"chat-widget\"></div>"
  ],
  "createdAt": 1699900000000,
  "updatedAt": 1699900004000
}
```

### UpdateDynamicWebAgent

Schema for updating existing web agent configurations. All fields are optional except id.

#### Example

```json
{
  "id": "agent_maya_web",
  "assistantName": "Maya 2.0",
  "capabilities": ["appointment_management", "reservation_management"],
  "communicationType": "voice"
}
```

---

## Model Configuration

### DynamicModelConfiguration

Base schema for configuring AI model providers.

#### Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| providerType | enum | Yes | AI model provider (OPENAI, ANTHROPIC, etc.) |
| providerModelId | string | Yes | Specific model ID from provider |

#### Example

```json
{
  "providerType": "OPENAI",
  "providerModelId": "gpt-4o"
}
```

### DynamicSTTModelConfiguration

Speech-to-text model configuration extending base model config.

#### Additional Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| languageId | string | No | en | Language ID for speech recognition |

#### Example

```json
{
  "providerType": "DEEPGRAM",
  "providerModelId": "nova-2",
  "languageId": "en"
}
```

### DynamicTTSModelConfiguration

Text-to-speech model configuration extending base model config.

#### Additional Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| languageId | string | No | en | Language ID for speech synthesis |
| voiceId | string | No | - | Voice ID for speech output |

#### Example

```json
{
  "providerType": "ELEVENLABS",
  "providerModelId": "eleven_multilingual_v2",
  "languageId": "en",
  "voiceId": "rachel"
}
```

---

## Processing State

### DynamicAgentProcessingState

Tracks the progress of long-running agent setup operations.

#### Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| status | enum | Yes | Current status (pending, in_progress, completed, failed) |
| progressPercentage | number | Yes | Progress percentage (0-100) |
| message | string | No | Additional details about current state |

#### Status Values

| Status | Description |
|--------|-------------|
| pending | Setup not yet started |
| in_progress | Setup is currently running |
| completed | Setup finished successfully |
| failed | Setup encountered an error |

#### Example (Pending)

```json
{
  "status": "pending",
  "progressPercentage": 0,
  "message": "Waiting to start setup"
}
```

#### Example (In Progress)

```json
{
  "status": "in_progress",
  "progressPercentage": 65,
  "message": "Configuring voice settings..."
}
```

#### Example (Completed)

```json
{
  "status": "completed",
  "progressPercentage": 100,
  "message": "Agent setup completed successfully"
}
```

#### Example (Failed)

```json
{
  "status": "failed",
  "progressPercentage": 45,
  "message": "Failed to process knowledge source: Invalid document format"
}
```

---

## Relationships

```
+---------------------------------------------------------------------+
|              DYNAMIC AGENT SETUP RELATIONSHIPS                       |
+---------------------------------------------------------------------+
|                                                                      |
|   +---------------------------+                                      |
|   |  DynamicBaseAgentSetup    |                                      |
|   |                           |                                      |
|   |  - assistantName          |                                      |
|   |  - capabilities           |                                      |
|   |  - providerType           |                                      |
|   +-------------+-------------+                                      |
|                 |                                                    |
|        +--------+--------+                                           |
|        |                 |                                           |
|        v                 v                                           |
|   +-----------+     +-----------+                                    |
|   |  Phone    |     |   Web     |                                    |
|   |  Agent    |     |   Agent   |                                    |
|   |  Setup    |     |   Setup   |                                    |
|   |           |     |           |                                    |
|   | +phoneId  |     | +website  |                                    |
|   | +stt/tts  |     | +commType |                                    |
|   +-----------+     +-----------+                                    |
|        |                 |                                           |
|        v                 v                                           |
|   +-----------+     +-----------+                                    |
|   |  Phone    |     |   Web     |                                    |
|   |  Result   |     |   Result  |                                    |
|   |           |     |           |                                    |
|   | +phoneNum |     | +snippets |                                    |
|   +-----------+     +-----------+                                    |
|        |                 |                                           |
|        +--------+--------+                                           |
|                 |                                                    |
|                 v                                                    |
|   +---------------------------+                                      |
|   |  DynamicAgentSetupResult  |                                      |
|   |                           |                                      |
|   |  - processingState        |                                      |
|   |  - agentConfigurationId   |                                      |
|   |  - instructionConfigId    |                                      |
|   +---------------------------+                                      |
|                 |                                                    |
|                 | creates                                            |
|                 v                                                    |
|   +---------------------------+                                      |
|   |    Standard Configs       |                                      |
|   |                           |                                      |
|   |  - AgentConfiguration     |                                      |
|   |  - InstructionConfig      |                                      |
|   |  - DeploymentConfig       |                                      |
|   +---------------------------+                                      |
|                                                                      |
+---------------------------------------------------------------------+
```

### Key Relationships

| From | To | Relationship | Description |
|------|----|--------------|-------------|
| DynamicPhoneAgentSetup | DynamicBaseAgentSetup | extends | Inherits base fields |
| DynamicWebAgentSetup | DynamicBaseAgentSetup | extends | Inherits base fields |
| DynamicAgentSetupResult | AgentConfiguration | creates | Setup creates agent config |
| DynamicAgentSetupResult | InstructionConfiguration | creates | Setup creates instruction config |
| DynamicPhoneAgentSetup | PhoneConfiguration | references | Uses phone config for deployment |

---

## Best Practices

### General Setup

1. **Use descriptive names** - Keep assistantName short but meaningful (max 30 chars).

2. **Start with templates** - Use role_template_identifier to get pre-configured behaviors.

3. **Associate knowledge** - Link relevant knowledgeSourceIds for domain-specific responses.

4. **Match provider and model** - Ensure providerModelId matches the providerType.

### Phone Setup

5. **Pair STT and TTS** - Always provide both or neither; they must work together.

6. **Match languages** - Ensure STT and TTS languageId values are compatible.

7. **Test before production** - Use testPhoneNumber to validate configuration.

8. **Choose appropriate voices** - Select voices that match your brand and use case.

### Web Setup

9. **Specify correct URL** - Use the exact website URL where the widget will be deployed.

10. **Consider communication type** - Choose `unified` for most cases, `text` for simple chat, `voice` for voice-only.

11. **Deploy integration snippets** - Use the returned integrationSnippets for widget setup.

12. **Seed knowledge inline** - Use `textKnowledgeSource` to create a new knowledge source during setup (linked to the instruction/agent configuration); use `knowledgeSourceIds` to reuse existing sources.

### Processing

13. **Poll for status** - Check processingState for long-running operations.

14. **Handle failures** - Implement retry logic when status is "failed".

15. **Monitor progress** - Use progressPercentage to show users setup progress.

### Updates

16. **Use partial updates** - Only include fields you want to change.

17. **Don't change phone config** - phoneConfigurationId is immutable after creation.

---

## Quick Reference

### Setup Flow

```
Create Request --> Processing (pending)
                       |
                       v
                   Processing (in_progress)
                       |
               +-------+-------+
               |               |
               v               v
         (completed)       (failed)
               |               |
               v               v
         Return IDs      Return Error
```

### Channel Comparison

| Feature | Phone | Web |
|---------|-------|-----|
| Required Field | phoneConfigurationId (optional) | websiteUrl |
| Voice Support | STT + TTS configs | Optional STT + TTS |
| Result Extra | phoneNumber | integrationSnippets |
| Update Restriction | Cannot change phoneConfigurationId | None |

### Provider Examples

| Provider | Type | Example Model ID |
|----------|------|------------------|
| OPENAI | LLM | gpt-4o, gpt-4-turbo |
| ANTHROPIC | LLM | claude-3-sonnet |
| DEEPGRAM | STT | nova-2, nova-3 |
| ELEVENLABS | TTS | eleven_multilingual_v2 |
