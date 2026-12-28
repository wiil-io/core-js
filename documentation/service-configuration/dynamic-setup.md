# Dynamic Agent Setup

This document covers the Dynamic Agent Setup schemas for streamlined AI assistant configuration across phone and web channels.

## Table of Contents

1. [Overview](#overview)
2. [Base Setup Fields](#base-setup-fields)
3. [Phone Agent Setup](#phone-agent-setup)
4. [Web Agent Setup](#web-agent-setup)
5. [Model Configuration](#model-configuration)
6. [Setup Results and Processing State](#setup-results-and-processing-state)
7. [Best Practices](#best-practices)

---

## Overview

Dynamic Agent Setup provides a simplified interface for creating and configuring AI assistants. Instead of manually creating separate Agent Configurations, Instruction Configurations, and Deployment Configurations, the dynamic setup schemas enable:

- **Unified Creation** - A single request creates all required configurations
- **Channel-Specific Settings** - Phone and web channels have tailored options
- **Async Processing** - Track progress for long-running setup operations
- **Partial Updates** - Modify existing configurations with partial data

All enum values in this document are shown as they appear on the wire.

---

## Base Setup Fields

Shared by phone and web setup requests (`DynamicBaseAgentSetup`).

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| assistantName | string | Yes | - | Name of the assistant (max 30 characters) |
| instructionConfigurationId | string | No | - | Existing instruction configuration to use |
| role_template_identifier | AgentRoleTemplateIdentifier | No | - | Role template for the generated instructions |
| capabilities | BusinessSupportServices[] | No | `[]` | Platform services (tools) enabled for the agent |
| knowledgeSourceIds | string[] | No | - | Existing knowledge sources to associate |
| textKnowledgeSource | object \| null | No | - | New text knowledge source to create and associate (see below) |
| language | string | No | `en` | Language ID for the assistant |
| voice | string | No | - | Voice ID for voice interactions |
| isCustomVoice | boolean | No | `false` | Whether `voice` is a business-supplied provider voice outside the platform registry (not validated against, or replaced by, the model's supported voices) |
| enableAutomaticLanguageSwitch | boolean \| null | No | - | Lets the agent switch to the customer's language during a conversation |
| supportLanguages | string[] \| null | No | - | `languageId` values, from the model's `supportLanguages`, the agent should support |
| providerType | SupportedProprietor \| null | No | - | Model provider for the agent |
| providerModelId | string \| null | No | - | Provider model ID for the agent |

#### AgentRoleTemplateIdentifier

| Value |
|-------|
| `customer-support-general` |
| `technical-support-specialist` |
| `sales-representative` |
| `onboarding-specialist` |
| `billing-support-specialist` |

### textKnowledgeSource (Dynamic Knowledge Creation)

`textKnowledgeSource` lets the setup **create a brand-new knowledge source from raw text inline**. The new source is linked to the agent's instruction configuration, so the agent can use it as soon as setup completes. Use `knowledgeSourceIds` for sources that already exist.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| content | string | Yes | Raw text content (minimum 1000 characters) |
| name | string \| null | No | Optional name for the knowledge source |

The created source is stored as a **`corpus`** knowledge source (see [Create Text Knowledge Source](./knowledge-provisioning.md#createtextknowledgesource)). Unlike the standalone create endpoint, inline creation does not take `metadata`.

---

## Phone Agent Setup

### DynamicPhoneAgentSetup

Base setup fields plus:

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| phoneConfigurationId | string \| null | No | - | Phone configuration to use |
| testPhoneNumber | string \| null | No | - | Phone number for testing |
| sttConfiguration | DynamicSTTModelConfiguration \| null | No | - | Speech-to-text config |
| ttsConfiguration | DynamicTTSModelConfiguration \| null | No | - | Text-to-speech config |

**Note:** `sttConfiguration` and `ttsConfiguration` must be provided together, or neither.

#### Example (Create Phone Agent)

```json
{
  "assistantName": "Alex",
  "role_template_identifier": "sales-representative",
  "capabilities": ["appointment_management", "product_order_management"],
  "language": "en",
  "enableAutomaticLanguageSwitch": true,
  "supportLanguages": ["en-US", "es-US"],
  "phoneConfigurationId": "phone_config_main",
  "testPhoneNumber": "+15551234567",
  "sttConfiguration": {
    "providerType": "Deepgram",
    "providerModelId": "nova-3",
    "languageId": "en"
  },
  "ttsConfiguration": {
    "providerType": "ElevenLabs",
    "providerModelId": "eleven_multilingual_v2",
    "languageId": "en",
    "voiceId": "adam",
    "isCustomVoice": false,
    "voiceSettings": { "stability": 0.6 }
  }
}
```

### UpdateDynamicPhoneAgent

`id` is required; every other field is optional and no defaults are applied, including inside `sttConfiguration` and `ttsConfiguration` (an omitted `languageId` or `isCustomVoice` keeps its stored value). `phoneConfigurationId` cannot be changed after creation.

```json
{
  "id": "agent_alex_phone",
  "assistantName": "Alex Updated",
  "capabilities": ["appointment_management", "menu_order_management"],
  "ttsConfiguration": {
    "providerType": "ElevenLabs",
    "providerModelId": "eleven_turbo_v2_5",
    "voiceId": "rachel"
  }
}
```

---

## Web Agent Setup

### DynamicWebAgentSetup

Base setup fields plus:

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| websiteUrl | string | Yes | - | URL of the website |
| communicationType | OttCommunicationType | No | `unified` | Communication method: `text`, `voice` or `unified` |
| widgetConfiguration | object \| null | No | - | Custom theme for the chat widget as a string key-value map (e.g. `{ "primaryColor": "#0d9488" }`) |
| sttConfiguration | DynamicSTTModelConfiguration \| null | No | - | Speech-to-text config |
| ttsConfiguration | DynamicTTSModelConfiguration \| null | No | - | Text-to-speech config |

**Note:** `sttConfiguration` and `ttsConfiguration` must be provided together, or neither.

#### Example (Create Web Agent)

```json
{
  "assistantName": "Maya",
  "role_template_identifier": "customer-support-general",
  "capabilities": ["appointment_management"],
  "knowledgeSourceIds": ["knowledge_help_center"],
  "textKnowledgeSource": {
    "name": "Return Policy",
    "content": "Customers may return unused items within 30 days of purchase for a full refund to the original payment method. A receipt or order confirmation is required for every return. Items must be in their original packaging with all tags, manuals and accessories included. Opened electronics may be returned within 14 days and are subject to a 10 percent restocking fee unless the item is defective. Final sale items, gift cards, personalized products and perishable goods cannot be returned. Online orders can be returned by mail using the prepaid label in the order confirmation email, or in person at any store location. Refunds are issued within 5 to 7 business days after the returned item is received and inspected. Exchanges for a different size or color are free of charge and ship as soon as the original item is scanned by the carrier. Damaged or incorrect items must be reported within 48 hours of delivery with a photo of the item and its packaging, and a replacement is sent at no cost. For questions about a return, customers can contact support by phone or chat Monday to Friday from 8am to 6pm."
  },
  "language": "en",
  "websiteUrl": "https://www.example.com",
  "communicationType": "unified",
  "widgetConfiguration": {
    "primaryColor": "#0d9488",
    "fontFamily": "Inter, sans-serif"
  }
}
```

### UpdateDynamicWebAgent

`id` is required; every other field is optional and no defaults are applied, including inside `sttConfiguration` and `ttsConfiguration`.

```json
{
  "id": "agent_maya_web",
  "assistantName": "Maya 2.0",
  "capabilities": ["appointment_management", "table_reservation_management"],
  "communicationType": "voice"
}
```

---

## Model Configuration

### DynamicModelConfiguration

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| providerType | SupportedProprietor | Yes | Model provider |
| providerModelId | string | Yes | Provider model ID |

### DynamicSTTModelConfiguration

Model configuration plus:

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| languageId | string | No | `en` | Language ID for speech recognition |

```json
{
  "providerType": "Deepgram",
  "providerModelId": "nova-3",
  "languageId": "en"
}
```

### DynamicTTSModelConfiguration

Model configuration plus:

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| languageId | string | No | `en` | Language ID for speech synthesis |
| voiceId | string | No | - | Voice ID for speech output |
| isCustomVoice | boolean | No | `false` | Whether `voiceId` is a business-supplied provider voice outside the platform registry |
| voiceSettings | object | No | - | Provider-specific voice tuning (e.g. `stability`, `similarity_boost`) |

```json
{
  "providerType": "ElevenLabs",
  "providerModelId": "eleven_multilingual_v2",
  "languageId": "en",
  "voiceId": "my_cloned_voice_id",
  "isCustomVoice": true,
  "voiceSettings": { "stability": 0.75, "similarity_boost": 0.5 }
}
```

In update requests the same fields apply without defaults (`UpdateDynamicSTTModelConfiguration`, `UpdateDynamicTTSModelConfiguration`).

#### SupportedProprietor (`providerType`)

`OpenAI`, `Google`, `Anthropic`, `Groq`, `xAI`, `Deepgram`, `ElevenLabs`, `DeepSeek`, `Cartesia`, `Microsoft`, `Soniox`, `Qwen`, `Meta`, `Custom Model`

---

## Setup Results and Processing State

Setup runs asynchronously: create requests return a result with `processingState.status` `pending`, and the result can be retrieved later to follow progress.

### DynamicAgentSetupResult

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | Yes | Setup result ID |
| processingState | DynamicAgentProcessingState | Yes | Current processing state |
| success | boolean \| null | No | Whether setup succeeded (set when processing ends) |
| agentConfigurationId | string \| null | No | Created agent configuration |
| instructionConfigurationId | string \| null | No | Created instruction configuration |
| errorMessage | string | No | Error message if setup failed |
| metadata | object \| null | No | Additional setup metadata |
| createdAt | number | No | Creation timestamp (ms) |
| updatedAt | number | No | Last update timestamp (ms) |

Channel-specific results add one field. It is absent while the setup is still pending (the create call returns before setup completes), and present once setup completes:

| Result | Field | Type | Required | Description |
|--------|-------|------|----------|-------------|
| DynamicPhoneAgentSetupResult | phoneNumber | string \| null | No | Phone number of the phone configuration used by the assistant |
| DynamicWebAgentSetupResult | integrationSnippets | string[] \| null | No | Code snippets for deploying the web assistant on the website (may be empty) |

#### Example (Phone Result)

```json
{
  "id": "setup_result_phone_001",
  "processingState": {
    "status": "completed",
    "progressPercentage": 100,
    "message": "Agent setup completed successfully"
  },
  "success": true,
  "agentConfigurationId": "agent_alex_phone",
  "instructionConfigurationId": "instr_sales_alex",
  "phoneNumber": "+15551234567",
  "createdAt": 1699900000000,
  "updatedAt": 1699900005000
}
```

#### Example (Web Result)

```json
{
  "id": "setup_result_web_001",
  "processingState": {
    "status": "completed",
    "progressPercentage": 100,
    "message": "Agent setup completed successfully"
  },
  "success": true,
  "agentConfigurationId": "agent_maya_web",
  "instructionConfigurationId": "instr_support_maya",
  "integrationSnippets": [
    "<script src=\"https://cdn.example.com/widget.js\" data-agent=\"agent_maya_web\" async></script>"
  ],
  "createdAt": 1699900000000,
  "updatedAt": 1699900005000
}
```

### DynamicAgentProcessingState

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| status | `pending` \| `in_progress` \| `completed` \| `failed` | Yes | Current status |
| progressPercentage | number (0-100) | Yes | Progress percentage |
| message | string | No | Additional details |

```json
{
  "status": "in_progress",
  "progressPercentage": 65,
  "message": "Configuring voice settings..."
}
```

---

## Best Practices

1. **Keep names short** - `assistantName` is limited to 30 characters.
2. **Start with templates** - Use `role_template_identifier` for pre-configured behaviors.
3. **Pair STT and TTS** - Provide both or neither.
4. **Match languages** - Keep STT/TTS `languageId` and `supportLanguages` consistent with the model.
5. **Flag custom voices** - Set `isCustomVoice` when using a provider voice that is not in the model's registry.
6. **Poll for status** - Retrieve the setup result until `processingState.status` is `completed` or `failed`.
7. **Use partial updates** - Only include the fields you want to change.
