# Knowledge Sources and Provisioning Chains

This document covers Knowledge Source and Provisioning Configuration Chain schemas for managing domain knowledge and voice processing pipelines.

## Table of Contents

1. [Overview](#overview)
2. [KnowledgeSource](#knowledgesource)
3. [ProvisioningConfigChain](#provisioningconfigchain)
4. [STT/TTS Model Configs](#stttts-model-configs)
5. [Enums](#enums)
6. [Relationships](#relationships)
7. [Best Practices](#best-practices)

---

## Overview

### Knowledge Sources

Knowledge Sources provide domain knowledge for AI agents:

- **Documents** - PDFs, Word docs, text files
- **URLs** - Single web pages
- **Business Websites** - Full site crawls
- **Corpus** - Raw text content
- **Batch Documents** - Multiple file uploads

Through the public API, knowledge sources can be **created** from raw text ([CreateTextKnowledgeSource](#createtextknowledgesource), stored as `corpus`) or by crawling a business website ([CreateBusinessWebsiteKnowledgeSource](#createbusinesswebsiteknowledgesource), stored as `business_website`). Every source type can be listed and retrieved.

### Provisioning Chains

Provisioning Chains orchestrate voice processing for deployments with the `chained` provisioning type:

```
User Speech → [STT] → Text → [Agent] → Text → [TTS] → Agent Speech
```

Provisioning chains are **read-only** through the public API: they can be listed and retrieved, and referenced from a chain deployment by `provisioningConfigChainId`.

All enum values in this document are shown as they appear on the wire.

---

## KnowledgeSource

Provides contextual information and domain knowledge for AI agents.

### Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| name | string | Yes | - | Human-readable name |
| sourceType | KnowledgeTypes | Yes | - | Type of knowledge source |
| request_success | boolean | Yes | - | Whether the creation request succeeded |
| processingStatus | KnowledgeBaseProcessingStatus | Yes | `pending` | Current processing status |
| content | string \| null | No | - | Raw extracted content |
| prepped_content | string \| null | No | - | Processed content for AI |
| content_path | string \| null | No | - | Storage path for raw content |
| prepped_content_path | string \| null | No | - | Storage path for processed content |
| original_content_url | string \| null | No | - | Original source URL |
| stored_content_url | string \| null | No | - | Cloud storage URL for raw content |
| prepped_content_url | string \| null | No | - | Cloud storage URL for processed content |
| content_size | number | No | - | Raw content size in bytes |
| prepped_content_size | number | No | - | Processed content size in bytes |
| storage_tier | StorageTier | Yes | `firestore` | Current storage tier |
| last_accessed | number | No | - | Last access timestamp (ms) |
| access_count | number | Yes | `0` | Number of accesses |
| is_compressed | boolean | Yes | `false` | Whether content is compressed |
| compression_ratio | number | No | - | Compression ratio if compressed |
| metadata | object | No | `{}` | Additional metadata |
| original_content_type | string \| null | No | - | Original MIME type |
| content_hash | string \| null | No | - | Content hash for deduplication |
| createdAt | number \| null | Yes | current time | Creation timestamp (ms); null on legacy records |
| updatedAt | number | No | - | Last modification timestamp (ms) |

### Example (Document)

```json
{
  "id": "knowledge_product_docs",
  "name": "Product Documentation v3.0",
  "sourceType": "document",
  "request_success": true,
  "processingStatus": "completed",
  "content": "# Product Manual\n\nWelcome to our product documentation...",
  "prepped_content": "## Product Overview\nThis documentation covers the key features of Product X...",
  "content_size": 45000,
  "prepped_content_size": 52000,
  "storage_tier": "firestore",
  "access_count": 156,
  "is_compressed": false,
  "metadata": {
    "version": "3.0"
  },
  "original_content_type": "application/pdf",
  "content_hash": "sha256:abc123def456...",
  "createdAt": 1699900000000,
  "updatedAt": 1699900000000
}
```

### Example (Business Website Crawl)

```json
{
  "id": "knowledge_website_crawl",
  "name": "Company Website Knowledge Base",
  "sourceType": "business_website",
  "request_success": true,
  "processingStatus": "completed",
  "original_content_url": "https://www.example.com",
  "stored_content_url": "https://storage.example.com/knowledge/org-123/website/content.json",
  "prepped_content_url": "https://storage.example.com/knowledge/org-123/website/prepped.json",
  "content_size": 2500000,
  "prepped_content_size": 3200000,
  "storage_tier": "cloud_storage_standard",
  "access_count": 45,
  "is_compressed": true,
  "compression_ratio": 0.65,
  "metadata": {
    "pagesProcessed": 25
  },
  "createdAt": 1699900000000
}
```

### CreateTextKnowledgeSource

Creates a knowledge source directly from **raw text** content — no file upload, URL, or crawl. The text is ingested and stored as a **`corpus`** knowledge source. All storage, processing, tier, and tracking fields are assigned by the system.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| content | string | Yes | Raw text content to ingest (minimum 1000 characters) |
| name | string \| null | No | Optional name; the server may derive one from the content if omitted |
| metadata | object | No | Additional metadata (tags, categories, custom attributes) |
| merge_strategy | `merge` \| `overwrite` | No | Strategy for handling content when updating an existing knowledge source (default: `merge`) |

```json
{
  "name": "Return Policy",
  "content": "Customers may return unused items within 30 days of purchase for a full refund to the original payment method. A receipt or order confirmation is required for every return. Items must be in their original packaging with all tags, manuals and accessories included. Opened electronics may be returned within 14 days and are subject to a 10 percent restocking fee unless the item is defective. Final sale items, gift cards, personalized products and perishable goods cannot be returned. Online orders can be returned by mail using the prepaid label in the order confirmation email, or in person at any store location. Refunds are issued within 5 to 7 business days after the returned item is received and inspected. Exchanges for a different size or color are free of charge and ship as soon as the original item is scanned by the carrier. Damaged or incorrect items must be reported within 48 hours of delivery with a photo of the item and its packaging, and a replacement is sent at no cost. For questions about a return, customers can contact support by phone or chat Monday to Friday from 8am to 6pm.",
  "metadata": { "category": "policies" },
  "merge_strategy": "merge"
}
```

> Dynamic agent setup accepts the same `name` and `content` fields inline as `textKnowledgeSource`
> (see [Dynamic Agent Setup](./dynamic-setup.md#textknowledgesource-dynamic-knowledge-creation)).

### CreateBusinessWebsiteKnowledgeSource

Creates a knowledge source by **crawling a business website**. The platform follows links from `websiteUrl` up to `crawlDepth` levels and processes at most `maxPages` pages; the result is stored as a **`business_website`** knowledge source. All storage, processing, tier, and tracking fields are assigned by the system.

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| name | string | Yes | - | Human-readable name (must not be empty) |
| sourceType | `business_website` | Yes | - | Always `business_website` |
| websiteUrl | string (URL) | Yes | - | Base URL of the website to crawl; must include `http://` or `https://` |
| crawlDepth | integer | No | `2` | Maximum depth to crawl from the base URL (1-5) |
| maxPages | integer | No | `25` | Maximum number of pages to crawl and process (1-25) |
| merge_strategy | `merge` \| `overwrite` | No | `merge` | Strategy for handling content when updating an existing knowledge source |

```json
{
  "name": "Company Website",
  "sourceType": "business_website",
  "websiteUrl": "https://www.example.com",
  "crawlDepth": 2,
  "maxPages": 25,
  "merge_strategy": "merge"
}
```

---

## ProvisioningConfigChain

Orchestrates the complete voice interaction pipeline. **Read-only** through the public API.

### Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| chainName | string | Yes | - | Human-readable name |
| description | string | No | - | Chain purpose description |
| sttConfig | SttModelConfig | Yes | - | Speech-to-Text configuration |
| agentConfigurationId | string | Yes | - | Agent configuration used for the text stage |
| ttsConfig | TtsModelConfig | Yes | - | Text-to-Speech configuration |
| createdAt | number | No | auto-generated | Creation timestamp (ms) |
| updatedAt | number | No | - | Last modification timestamp (ms) |

### Example

```json
{
  "id": "chain_customer_support_en",
  "chainName": "Customer Support Voice Chain (English)",
  "description": "Voice processing chain for English customer support calls",
  "sttConfig": {
    "modelId": "WHISPER_V3",
    "defaultLanguage": "en-US"
  },
  "agentConfigurationId": "agent_support_voice",
  "ttsConfig": {
    "modelId": "ELEVEN_MULTI_V2",
    "voiceId": "rachel",
    "isCustomVoice": false,
    "defaultLanguage": "en-US",
    "voiceSettings": {
      "stability": 0.75,
      "similarity_boost": 0.5
    }
  },
  "createdAt": 1699900000000,
  "updatedAt": 1699900000000
}
```

---

## STT/TTS Model Configs

### SttModelConfig

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| modelId | string | Yes | - | STT model identifier (Wiil registry `modelId`) |
| defaultLanguage | string | Yes | `en-US` | Default language code |

### TtsModelConfig

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| modelId | string | Yes | - | TTS model identifier (Wiil registry `modelId`) |
| voiceId | string | Yes | - | Voice identifier |
| isCustomVoice | boolean | Yes | `false` | Whether `voiceId` is a business-supplied provider voice outside the platform registry (not validated against the model's supported voices) |
| defaultLanguage | string | Yes | `en-US` | Default language code |
| voiceSettings | object | No | - | Provider-specific voice tuning (e.g. `stability`, `similarity_boost`) |

---

## Enums

### KnowledgeTypes

| Value | Description |
|-------|-------------|
| `document` | Single document (PDF, Word, etc.) |
| `url` | Single web page |
| `business_website` | Full website crawl |
| `corpus` | Raw text content |
| `batch_document` | Multiple file upload |

### KnowledgeBaseProcessingStatus

| Value | Description |
|-------|-------------|
| `pending` | Awaiting processing |
| `processing` | Currently being processed |
| `completed` | Processing complete, ready to use |
| `failed` | Processing encountered errors |

### StorageTier

| Value | Description |
|-------|-------------|
| `firestore` | Fast access, stored in the database |
| `cloud_storage_standard` | Cloud storage, standard class |
| `cloud_storage_coldline` | Cloud storage, coldline class for rarely accessed content |

---

## Relationships

```
┌─────────────────────────────────────────────────────────────────────┐
│              KNOWLEDGE & PROVISIONING RELATIONSHIPS                  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   Instruction Configuration ── knowledgeSourceIds ──► Knowledge Source│
│                                                                      │
│   Deployment Configuration (provisioningType: chained)               │
│        │ provisioningConfigChainId                                   │
│        ▼                                                             │
│   ┌──────────────────────────────────────────────────────────┐      │
│   │              PROVISIONING CONFIG CHAIN                    │      │
│   │   ┌─────────┐      ┌─────────┐      ┌─────────┐          │      │
│   │   │   STT   │ ──►  │  Agent  │ ──►  │   TTS   │          │      │
│   │   └─────────┘      └─────────┘      └─────────┘          │      │
│   └──────────────────────────────────────────────────────────┘      │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Key Relationships

| From | To | Relationship | Description |
|------|----|--------------|-------------|
| InstructionConfiguration | KnowledgeSource | 1:N | Instructions reference knowledge |
| DeploymentConfiguration | ProvisioningConfigChain | N:1 | Chain deployments use chains |
| ProvisioningConfigChain | AgentConfiguration | N:1 | Chains use agents |
| ProvisioningConfigChain | WiilSupportModel | N:N | Chains reference STT/TTS models |

---

## Best Practices

1. **Name descriptively** - Use clear names that indicate content type and version.
2. **Monitor processing status** - Ensure sources reach `completed` before relying on them.
3. **Provide enough text** - Text knowledge sources need at least 1000 characters of content.
4. **Bound website crawls** - Keep `crawlDepth` low (the default `2` suits most sites) and point `websiteUrl` at the section that holds the content the agent needs; at most 25 pages are processed.
5. **Maintain metadata** - Store version info, department, and review dates.
6. **Match chain languages** - Ensure STT and TTS `defaultLanguage` values suit your callers.
