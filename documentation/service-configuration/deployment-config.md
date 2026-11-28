# Deployment Configuration and Channels

This document covers Deployment Configuration and Deployment Channel schemas, the central composition entities for deploying AI agents across multiple channels.

## Table of Contents

1. [Overview](#overview)
2. [DeploymentConfiguration](#deploymentconfiguration)
3. [DeploymentChannel](#deploymentchannel)
4. [Channel Types](#channel-types)
5. [Channel Requests](#channel-requests)
6. [Enums](#enums)
7. [Relationships](#relationships)
8. [Best Practices](#best-practices)

---

## Overview

Deployment Configuration is the central composition entity that brings together:

- **Agent Configuration** - Core behavior and capabilities
- **Instruction Configuration** - Behavioral guidelines
- **Deployment Channel** - Communication endpoint (1:1 relationship)
- **Provisioning Chain** - Voice processing pipeline (optional, for the `chained` provisioning type)

Each deployment exposes an agent through exactly one channel. Multi-channel deployments require separate Deployment Configurations per channel.

All enum values in this document are shown as they appear on the wire.

---

## DeploymentConfiguration

Central composition entity for deployable agent units. API responses (`DeploymentConfigurationResult`) contain every field below except the populated relations `channel`, `project`, `agent` and `instruction`.

### Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| projectId | string | Yes | - | Project for organizational grouping |
| locationId | string \| null | No | - | Business location this deployment is scoped to |
| deploymentChannelId | string | Yes | - | Associated channel (1:1) |
| deploymentName | string | No | - | Human-readable name |
| agentConfigurationId | string | Yes | - | Agent configuration reference |
| instructionConfigurationId | string | Yes | - | Instruction configuration reference |
| deploymentStatus | DeploymentStatus | Yes | - | Current operational status |
| provisioningType | DeploymentProvisioningType \| null | No | - | Processing type |
| provisioningConfigChainId | string \| null | No | - | Voice chain (for `chained`) |
| isActive | boolean | Yes | `false` | Whether accepting interactions |
| widgetFaqs | string[] \| null | No | - | IDs of widget FAQs to surface in the chat widget |
| supportDataCatalog | boolean | Yes | `false` | Whether customer chat may augment the conversation with image galleries and the cart tray (applies to new chat sessions) |
| isSystemManaged | boolean \| null | No | - | **Read-only.** Whether the deployment is managed by the platform |
| channel | DeploymentChannel \| null | No | - | Populated channel (detail views) |
| project | Project \| null | No | - | Populated project (detail views) |
| agent | AgentInfo \| null | No | - | Populated lightweight agent reference (detail views) |
| instruction | InstructionInfo \| null | No | - | Populated lightweight instruction reference (detail views) |
| createdAt | number | No | auto-generated | Creation timestamp (ms) |
| updatedAt | number | No | - | Last modification timestamp (ms) |

#### AgentInfo

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | Yes | Agent configuration ID |
| name | string | Yes | Agent name |
| modelId | string | Yes | Model ID |
| textProcessingModelId | string \| null | No | Text processing model ID |
| defaultFunctionState | LLMType | Yes | Default operational mode |
| createdAt | number \| null | No | Creation timestamp (ms) |
| instructionConfigurationId | string | Yes | Assigned instruction configuration |

#### InstructionInfo

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | Yes | Instruction configuration ID |
| instructionName | string | Yes | System-readable name |
| role | string | Yes | Role or persona |

### Example

```json
{
  "id": "deploy_abc123xyz",
  "projectId": "proj_customer_support",
  "locationId": null,
  "deploymentChannelId": "channel_web_main",
  "deploymentName": "Website Support",
  "agentConfigurationId": "agent_sarah_v2",
  "instructionConfigurationId": "instr_support_guidelines",
  "deploymentStatus": "active",
  "provisioningType": "direct",
  "provisioningConfigChainId": null,
  "isActive": true,
  "widgetFaqs": ["faq_hours", "faq_booking"],
  "supportDataCatalog": true,
  "isSystemManaged": false,
  "createdAt": 1699900000000,
  "updatedAt": 1699900000000
}
```

### CreateDeploymentConfiguration

All fields except `id`, timestamps, populated relations, `deploymentStatus`, `provisioningType` and `isSystemManaged`. New deployments start in the `pending` status with `direct` provisioning.

```json
{
  "projectId": "proj_website",
  "deploymentChannelId": "channel_web_chat",
  "deploymentName": "Website Chat Widget",
  "agentConfigurationId": "agent_james_web",
  "instructionConfigurationId": "instr_sales_v3",
  "locationId": "loc_downtown",
  "widgetFaqs": ["faq_hours"],
  "supportDataCatalog": false,
  "isActive": false
}
```

### CreateChainDeploymentConfiguration

For voice deployments that use a provisioning chain (STT → Agent → TTS). `provisioningConfigChainId` and `deploymentStatus: "pending"` are required; `provisioningType` defaults to `chained`.

```json
{
  "projectId": "proj_call_center",
  "deploymentChannelId": "channel_phone_sales",
  "deploymentName": "Sales Hotline",
  "agentConfigurationId": "agent_sales_voice",
  "instructionConfigurationId": "instr_sales_phone",
  "provisioningConfigChainId": "chain_voice_multilingual",
  "deploymentStatus": "pending",
  "provisioningType": "chained",
  "isActive": false
}
```

### UpdateDeploymentConfiguration

`id` is required; every create field is optional and no defaults are applied. `provisioningConfigChainId` can also be changed.

```json
{
  "id": "deploy_abc123xyz",
  "isActive": true,
  "supportDataCatalog": true,
  "widgetFaqs": ["faq_hours", "faq_parking"]
}
```

---

## DeploymentChannel

Defines the communication channel through which a deployment is accessible. A channel combines the common fields below with the `channelIdentifier` format and `configuration` of its `deploymentType`.

### Common Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| deploymentType | DeploymentType | Yes | - | Channel type |
| channelName | string | No | - | Human-readable name |
| channelIdentifier | string | Yes | - | Type-specific identifier (see below) |
| recordingEnabled | boolean | Yes | `true` | Whether to record interactions |
| isSystemChannel | boolean | Yes | `false` | **Read-only.** System-generated channel that cannot be deleted |
| configuration | object | Yes | - | Type-specific configuration (see below) |
| createdAt | number | No | auto-generated | Creation timestamp (ms) |
| updatedAt | number | No | - | Last modification timestamp (ms) |

---

## Channel Types

| deploymentType | channelIdentifier | configuration |
|----------------|-------------------|---------------|
| `calls` | Phone number (E.164) | PhoneChannelConfig |
| `sms` | Phone number (E.164) | PhoneChannelConfig |
| `web` | Website URL | WebChannelConfig |
| `mobile-app` | App identifier | MobileAppChannelConfig |
| `social-messaging` | Provider channel identifier | SocialMessagingChannelConfig |
| `email` | Email address | EmailChannelConfig |

### 1. Call Channel (`calls`) and SMS Channel (`sms`)

**PhoneChannelConfig:**

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| phoneConfigurationId | string | Yes | - | Reference to the PhoneConfiguration |
| hasForwardingEnabled | boolean | No | `false` | Whether calls can be forwarded to an external number |
| forwardingPhoneNumber | string \| null | No | - | E.164 number to forward calls to |

```json
{
  "id": "channel_phone_001",
  "deploymentType": "calls",
  "channelName": "Main Support Line",
  "channelIdentifier": "+12125551234",
  "recordingEnabled": true,
  "isSystemChannel": false,
  "configuration": {
    "phoneConfigurationId": "phone_config_main",
    "hasForwardingEnabled": true,
    "forwardingPhoneNumber": "+12125550000"
  }
}
```

### 2. Web Channel (`web`)

The web channel carries editable `allowedOrigins` at the channel level, beside `channelIdentifier`. Create and `PATCH /v1/deployment-channels` accept up to 20 additional explicit HTTP(S) URLs (2,048 characters each). URLs normalize to origins; paths, queries and fragments are discarded, default ports are normalized, and duplicates or the main website are removed. Credentials, wildcard hosts and unsupported schemes are rejected.

Omitting the field during an update preserves it; `[]` clears additional origins while retaining the main website. Reads return `[]` for legacy WEB channels without the field. Other channel types reject the field. Use `ServiceSchema.WebChannelAllowedOriginsSchema` for canonical validation.

SAMS matches scheme, hostname and effective port, binds browser requests to the actual `Origin` header, and rechecks chat permission on subsequent protected operations and session renewal. Existing trusted WIIL application origins remain platform exceptions. A change needs no website ZIP upload or republish; an already-running response is not forcibly interrupted.

**WebChannelConfig:**

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| communicationType | OttCommunicationType | No | `unified` | Communication method |
| customCssUrl | string (URL) \| null | No | `null` | Custom CSS file for the widget |
| widgetConfiguration | WebWidgetConfiguration | No | - | Widget appearance settings |

**WebWidgetConfiguration:**

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| position | `left` \| `right` | No | `right` | Side of the page the widget appears on |
| theme | `light` \| `dark` \| `custom` \| null | No | - | Visual theme; `custom` applies `customTheme` |
| customTheme | object (string values) | No | `{}` | Custom theme properties |

```json
{
  "id": "channel_web_001",
  "deploymentType": "web",
  "channelName": "Website Chat",
  "channelIdentifier": "https://www.example.com",
  "allowedOrigins": ["https://staging.example.com"],
  "recordingEnabled": true,
  "isSystemChannel": false,
  "configuration": {
    "communicationType": "unified",
    "customCssUrl": null,
    "widgetConfiguration": {
      "position": "right",
      "theme": "custom",
      "customTheme": {
        "primaryColor": "#007bff",
        "fontFamily": "Inter, sans-serif"
      }
    }
  }
}
```

> These channel settings are separate from the HTML `data-*` attributes of the embeddable widget script; see the [Widget Configuration Guide](./widget-configuration-guide.mdx).

### 3. Mobile App Channel (`mobile-app`)

**MobileAppChannelConfig:**

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| packageName | string | No | `""` | App bundle ID / package name |
| platform | MobilePlatform | No | `ios` | Target platform |

```json
{
  "id": "channel_mobile_001",
  "deploymentType": "mobile-app",
  "channelName": "iOS App Chat",
  "channelIdentifier": "com.example.myapp",
  "recordingEnabled": true,
  "isSystemChannel": false,
  "configuration": {
    "packageName": "com.example.myapp",
    "platform": "ios"
  }
}
```

### 4. Social Messaging Channel (`social-messaging`)

**SocialMessagingChannelConfig:**

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| socialMessagingConfigurationId | string | Yes | - | Social messaging provider configuration |
| channelType | SocialChannelType | Yes | - | Provider channel type |
| channelMode | SocialMessagingChannelMode | No | `messaging` | Interaction mode. `voice` and `unified` are supported only for `WHATSAPP` |

```json
{
  "id": "channel_whatsapp_001",
  "deploymentType": "social-messaging",
  "channelName": "WhatsApp Support",
  "channelIdentifier": "+12125559999",
  "recordingEnabled": true,
  "isSystemChannel": false,
  "configuration": {
    "socialMessagingConfigurationId": "smc_whatsapp_main",
    "channelType": "WHATSAPP",
    "channelMode": "unified"
  }
}
```

### 5. Email Channel (`email`)

**EmailChannelConfig:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| emailConfigurationId | string | Yes | Email provider configuration |

```json
{
  "id": "channel_email_001",
  "deploymentType": "email",
  "channelName": "Support Inbox",
  "channelIdentifier": "support@example.com",
  "recordingEnabled": true,
  "isSystemChannel": false,
  "configuration": {
    "emailConfigurationId": "email_config_main"
  }
}
```

---

## Channel Requests

### CreateDeploymentChannel

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| deploymentType | DeploymentType | Yes | - | Channel type |
| channelName | string | No | - | Human-readable name |
| recordingEnabled | boolean | No | `true` | Whether to record interactions |
| channelIdentifier | string | Yes | - | Identifier in the format of the channel type |
| configuration | object | Yes | - | Configuration of the channel type |
| createdAt | number | No | - | Creation timestamp (auto-generated if omitted) |
| updatedAt | number | No | - | Update timestamp (auto-generated if omitted) |

The `channelIdentifier` and `configuration` are validated against the `deploymentType`; a mismatch is reported on the offending field path (for example `configuration.phoneConfigurationId`).

```json
{
  "deploymentType": "social-messaging",
  "channelName": "Telegram Bot",
  "channelIdentifier": "@example_support_bot",
  "configuration": {
    "socialMessagingConfigurationId": "smc_telegram",
    "channelType": "TELEGRAM"
  }
}
```

### DeploymentChannelUpdateRequest

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | Yes | Channel to update |
| deploymentType | DeploymentType | No | New channel type (not recommended after creation) |
| channelName | string | No | New name |
| recordingEnabled | boolean | No | New recording setting |
| channelIdentifier | string | No | New identifier |
| configuration | object | No | New configuration |

### DeploymentChannelDeletionRequest

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | - | Channel to delete |
| deletePhoneConfig | boolean | No | `true` | Whether to also delete the associated phone configuration |

---

## Enums

### DeploymentType

| Value | Description |
|-------|-------------|
| `calls` | Voice telephony channel |
| `sms` | Text messaging channel |
| `web` | Browser chat widget |
| `mobile-app` | Native mobile app |
| `social-messaging` | WhatsApp, Telegram, Messenger, Instagram DM |
| `email` | Email channel |

### DeploymentStatus

| Value | Description |
|-------|-------------|
| `pending` | Created, awaiting activation |
| `active` | Operational, accepting interactions |
| `paused` | Temporarily paused |
| `archived` | Retired |

### DeploymentProvisioningType

| Value | Description |
|-------|-------------|
| `direct` | Agent processes interactions directly |
| `chained` | Uses a provisioning chain (STT → Agent → TTS) |

### OttCommunicationType

| Value | Description |
|-------|-------------|
| `text` | Text-only communication |
| `voice` | Voice communication |
| `unified` | Combined text and voice |

### MobilePlatform

| Value | Description |
|-------|-------------|
| `ios` | Apple iOS |
| `android` | Google Android |

### SocialChannelType

| Value | Description |
|-------|-------------|
| `TELEGRAM` | Telegram |
| `WHATSAPP` | WhatsApp |
| `FACEBOOK_MESSENGER` | Facebook Messenger |
| `INSTAGRAM_DM` | Instagram direct messages |

### SocialMessagingChannelMode

| Value | Description |
|-------|-------------|
| `messaging` | Text messaging |
| `voice` | Voice (WhatsApp only) |
| `unified` | Messaging and voice (WhatsApp only) |

---

## Relationships

```
┌─────────────────────────────────────────────────────────────────────┐
│              DEPLOYMENT CONFIGURATION RELATIONSHIPS                  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   ┌──────────────────────────────────────────────────────────┐     │
│   │              DEPLOYMENT CONFIGURATION                     │     │
│   │                                                           │     │
│   │  projectId ────────────────────────────► Project         │     │
│   │  locationId (optional) ────────────────► Location        │     │
│   │  agentConfigurationId ─────────────────► AgentConfig     │     │
│   │  instructionConfigurationId ───────────► InstructionConfig│    │
│   │  deploymentChannelId ──────────────────► DeploymentChannel│    │
│   │  provisioningConfigChainId (optional) ─► ProvisioningChain│    │
│   └──────────────────────────────────────────────────────────┘     │
│            │ 1:1                                                     │
│            ▼                                                         │
│   ┌──────────────────────────────────────────────────────────┐     │
│   │              DEPLOYMENT CHANNEL                           │     │
│   │   calls │ sms │ web │ mobile-app │ social-messaging │ email│    │
│   └──────────────────────────────────────────────────────────┘     │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Key Relationships

| From | To | Relationship | Description |
|------|----|--------------|-------------|
| DeploymentConfiguration | Project | N:1 | Deployments belong to projects |
| DeploymentConfiguration | AgentConfiguration | N:1 | Multiple deployments can share an agent |
| DeploymentConfiguration | InstructionConfiguration | N:1 | Multiple deployments can share instructions |
| DeploymentConfiguration | DeploymentChannel | 1:1 | Each deployment has exactly one channel |
| DeploymentConfiguration | ProvisioningConfigChain | N:1 | Voice deployments reference chains |
| DeploymentChannel | PhoneConfiguration | N:1 | `calls`/`sms` channels reference phone configs |

---

## Best Practices

1. **Use meaningful names** - `deploymentName` should clearly identify the deployment's purpose.
2. **Start with `isActive: false`** - Activate deployments only after testing.
3. **Match provisioning to channel** - Use the chain endpoint for voice pipelines, the standard endpoint (`direct`) otherwise.
4. **One channel per deployment** - For multi-channel, create separate deployments sharing the same agent.
5. **Enable recording appropriately** - Consider privacy regulations when enabling `recordingEnabled`.
6. **Use E.164 numbers** - `calls` and `sms` identifiers must be E.164 phone numbers.
7. **List every widget origin** - Merchant website access uses `channelIdentifier` and `allowedOrigins`; existing trusted WIIL application origins remain platform exceptions.
8. **Deactivate rather than delete** - Set `isActive: false` to take a deployment offline temporarily. `deploymentStatus` is managed by the platform.

---

## Quick Reference

### Deployment Setup Flow

```
1. Create AgentConfiguration
2. Create InstructionConfiguration
3. Create DeploymentChannel
4. Create DeploymentConfiguration (or a chain deployment for voice pipelines)
5. Set isActive: true to go live
```
