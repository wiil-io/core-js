# Communication Request System Overview

This document covers the outbound communication schemas: call, email, and SMS requests, plus the reusable outbound message templates they can use.

Source: `src/core/conversation/` (`outbound-call.schema.ts`, `outbound-email.schema.ts`, `outbound-sms.schema.ts`, `outbound-template.schema.ts`).

## Table of Contents

1. [Overview](#overview)
2. [BusinessCallRequest](#businesscallrequest)
3. [EmailRequest](#emailrequest)
4. [SmsRequest](#smsrequest)
5. [Outbound Templates](#outbound-templates)
6. [Query Options](#query-options)
7. [Enums](#enums)
8. [Relationships](#relationships)
9. [Best Practices](#best-practices)

---

## Overview

The Communication Request system sends outbound customer communications across multiple channels. It provides:

- **Multi-channel support** for phone calls, emails, and SMS messages
- **Scheduling** for time-delayed delivery
- **Retry logic** with configurable attempts and delays
- **Templates** for consistent, personalized messaging (email, SMS, WhatsApp)
- **Status tracking** through the request lifecycle
- **Calling hours compliance** for telephony campaigns

Communication requests can carry a `serviceConversationConfigId` that links them to the conversation the platform records for them. Conversation records are internal to the platform and are not exposed through the public API.

### Conventions

- **Required** means required when creating the resource. Fields with a default are filled in when omitted.
- **Read-only** fields appear in responses but are not accepted on create or update (unknown and read-only keys are dropped).
- Each resource has a `Create…Schema` (entity fields minus `id`, `createdAt`, `updatedAt`, and read-only fields) and an `Update…Schema` (all create fields optional, plus a required `id`). Update schemas never apply defaults: omitted fields stay unchanged.
- The organization is resolved from the API credentials and is never part of a request or response.

---

## BusinessCallRequest

Represents a scheduled or immediate AI-powered voice call to a customer.

### Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Read-only | auto-generated | Unique identifier |
| phoneConfigurationId | string \| null | Caller source* | - | Phone configuration for caller ID and routing |
| to | string | Yes | - | Destination phone number in E.164 format (non-empty) |
| from | string \| null | Caller source* | - | Caller ID phone number in E.164 format |
| agentConfigurationId | string \| null | Caller source* | - | Agent configuration for AI behavior; its associated phone configuration places the call when no other caller source is given |
| instructionConfigurationId | string \| null | No | - | Instruction override for the call |
| maxDuration | number | No | - | Maximum call duration in seconds |
| scheduleType | enum | Yes | - | Call timing strategy (see [ScheduleType](#scheduletype)) |
| serviceConversationConfigId | string \| null | No | - | Linked conversation record |
| timeZone | string | No | UTC (server-side) | IANA timezone identifier |
| scheduledAt | number | No | - | Unix timestamp (ms) for scheduled execution; needed when `scheduleType` is `scheduled` |
| callingHours | object \| null | No | - | Permitted calling window (see below) |
| maxRetries | integer | No | - | Maximum retry attempts (0-5) |
| retryCount | integer | Read-only | 0 | Retry attempts made so far (0-5) |
| retryDelayMinutes | integer | No | - | Delay between retries in minutes (positive) |
| status | enum | No | `pending` | Call request status (see [CallRequestStatus](#callrequeststatus)) |
| metadata | object | No | - | Custom key-value metadata |
| createdAt | number | Read-only | auto-generated | Creation timestamp |
| updatedAt | number | Read-only | - | Last modification timestamp |

\* **Caller source rule:** `CreateCallRequestSchema` requires at least one of `phoneConfigurationId`, `from`, or `agentConfigurationId` to be a non-empty string. Updates do not re-check this rule.

### CallingHours

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| startTime | string | Yes | - | Start time in HH:MM 24-hour format |
| endTime | string | Yes | - | End time in HH:MM 24-hour format |
| daysOfWeek | integer[] | No | `[1,2,3,4,5]` | Permitted days (0=Sunday to 6=Saturday) |

### Response Example

```json
{
  "id": "call_abc123xyz",
  "phoneConfigurationId": "phone_config_main",
  "to": "+12125551234",
  "from": "+18005559999",
  "agentConfigurationId": "agent_sales_v2",
  "instructionConfigurationId": "instr_appointment_reminder",
  "maxDuration": 300,
  "scheduleType": "scheduled",
  "serviceConversationConfigId": null,
  "timeZone": "America/New_York",
  "scheduledAt": 1699963200000,
  "callingHours": {
    "startTime": "09:00",
    "endTime": "17:00",
    "daysOfWeek": [1, 2, 3, 4, 5]
  },
  "maxRetries": 3,
  "retryCount": 0,
  "retryDelayMinutes": 30,
  "status": "scheduled",
  "metadata": {
    "campaignId": "camp_q4_outreach",
    "leadSource": "website_signup"
  },
  "createdAt": 1699900000000,
  "updatedAt": 1699900000000
}
```

### Create Example (immediate call using the agent's phone configuration)

```json
{
  "to": "+12125551234",
  "agentConfigurationId": "agent_support_v1",
  "scheduleType": "immediate",
  "maxDuration": 600,
  "maxRetries": 2,
  "retryDelayMinutes": 15
}
```

---

## EmailRequest

Represents an outbound email with support for templates, attachments, and delivery status tracking.

### Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Read-only | auto-generated | Unique identifier |
| emailRecordType | enum | Read-only | `merchant_request` | Business purpose of the email (see [EmailRecordType](#emailrecordtype)) |
| emailConfigurationId | string | No | platform default | Email configuration for sender settings |
| configuredEmailAddress | string | No | platform default | Configured sender email address |
| templateId | string | No | - | Email template ID |
| to | EmailRecipient[] | Yes | - | Primary recipients (at least one) |
| cc | EmailRecipient[] \| null | No | - | Carbon copy recipients |
| bcc | EmailRecipient[] \| null | No | - | Blind carbon copy recipients |
| replyTo | string \| null | No | - | Reply-to email address |
| subject | string | Yes | - | Subject line (non-empty; supports `{{variable}}`) |
| bodyHtml | string | Yes | - | HTML body (non-empty) |
| bodyText | string | No | - | Plain text alternative |
| variables | object | No | - | Template variable substitutions |
| attachments | EmailAttachment[] \| null | No | - | File attachments |
| scheduledAt | number | No | - | Unix timestamp (ms) for scheduled delivery |
| serviceConversationConfigId | string \| null | No | - | Linked conversation record |
| status | enum | No | `pending` | Delivery status (see [EmailStatus](#emailstatus)) |
| maxRetries | integer | No | - | Maximum retry attempts (0-5) |
| retryCount | integer | Read-only | 0 | Retry attempts made so far (0-5) |
| retryDelayMinutes | integer | No | - | Delay between retries in minutes (positive) |
| metadata | object | No | - | Custom key-value metadata |
| createdAt | number | Read-only | auto-generated | Creation timestamp |
| updatedAt | number | Read-only | - | Last modification timestamp |

### EmailRecipient

Strict object: unknown keys are rejected.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| email | string | Yes | Valid email address |
| name | string | No | Display name; trimmed and must not be blank when provided |

### EmailAttachment

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| filename | string | Yes | Attachment file name (non-empty) |
| content | string | Yes | Base64-encoded file content (non-empty) |
| contentType | string | Yes | MIME type, e.g. `application/pdf` (non-empty) |

### Response Example

```json
{
  "id": "email_abc123xyz",
  "emailRecordType": "merchant_request",
  "emailConfigurationId": "email_config_marketing",
  "configuredEmailAddress": "noreply@company.com",
  "templateId": "tmpl_welcome_series_1",
  "to": [
    { "email": "customer@example.com", "name": "John Smith" }
  ],
  "cc": [
    { "email": "sales@company.com", "name": "Sales Team" }
  ],
  "bcc": [
    { "email": "archive@company.com" }
  ],
  "replyTo": "support@company.com",
  "subject": "Welcome to {{companyName}}, {{firstName}}!",
  "bodyHtml": "<html><body><h1>Welcome, {{firstName}}!</h1><p>Thank you for joining {{companyName}}.</p></body></html>",
  "bodyText": "Welcome, {{firstName}}! Thank you for joining {{companyName}}.",
  "variables": {
    "firstName": "John",
    "companyName": "Acme Corp"
  },
  "attachments": [
    {
      "filename": "welcome_guide.pdf",
      "content": "JVBERi0xLjQKJeLjz9MKMSAwIG9iago8PAovVHlwZSAvQ2F0YWxvZwo+Pg...",
      "contentType": "application/pdf"
    }
  ],
  "scheduledAt": 1699963200000,
  "serviceConversationConfigId": null,
  "status": "delivered",
  "maxRetries": 3,
  "retryCount": 0,
  "retryDelayMinutes": 60,
  "metadata": {
    "campaignId": "camp_onboarding"
  },
  "createdAt": 1699900000000,
  "updatedAt": 1699963300000
}
```

### Create Example

```json
{
  "to": [
    { "email": "customer@example.com" }
  ],
  "subject": "Your order has shipped!",
  "bodyHtml": "<p>Your order #12345 has shipped and will arrive by Friday.</p>"
}
```

---

## SmsRequest

Represents an outbound SMS text message.

### Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Read-only | auto-generated | Unique identifier |
| phoneConfigurationId | string \| null | No | organization default | Phone configuration for the sender number |
| to | string | Yes | - | Recipient phone number in E.164 format (non-empty) |
| from | string \| null | No | from phone configuration | Sender phone number or short code |
| body | string | Yes | - | Message text (non-empty) |
| templateId | string \| null | No | - | SMS template ID |
| variables | object \| null | No | - | Template variable substitutions |
| scheduledAt | number | No | - | Unix timestamp (ms) for scheduled delivery |
| serviceConversationConfigId | string \| null | No | - | Linked conversation record |
| status | enum | No | `pending` | Request lifecycle status (see [CallRequestStatus](#callrequeststatus)) |
| maxRetries | integer | No | - | Maximum retry attempts (0-5) |
| retryCount | integer | Read-only | 0 | Retry attempts made so far (0-5) |
| retryDelayMinutes | integer | No | - | Delay between retries in minutes (positive) |
| metadata | object \| null | No | - | Custom key-value metadata |
| createdAt | number | Read-only | auto-generated | Creation timestamp |
| updatedAt | number | Read-only | - | Last modification timestamp |

SMS requests share the call request lifecycle statuses (`CallRequestStatus`). The former `SmsStatus` values (`queued`, `sent`, `delivered`, `undelivered`) are not SMS request statuses.

### Response Example

```json
{
  "id": "sms_abc123xyz",
  "phoneConfigurationId": "phone_config_sms",
  "to": "+12125551234",
  "from": "+18005559999",
  "body": "Hi John, your appointment is confirmed for 3:00 PM on November 15. Reply CONFIRM to confirm or CANCEL to cancel.",
  "templateId": "tmpl_appointment_reminder",
  "variables": {
    "firstName": "John",
    "appointmentTime": "3:00 PM",
    "appointmentDate": "November 15"
  },
  "scheduledAt": 1699876800000,
  "serviceConversationConfigId": null,
  "status": "completed",
  "maxRetries": 2,
  "retryCount": 0,
  "retryDelayMinutes": 15,
  "metadata": {
    "appointmentId": "appt_12345"
  },
  "createdAt": 1699800000000,
  "updatedAt": 1699876900000
}
```

### Create Example

```json
{
  "to": "+12125551234",
  "body": "Your verification code is 123456. This code expires in 10 minutes."
}
```

---

## Outbound Templates

Reusable message templates with `{{variable}}` placeholders. `OutboundTemplateSchema` is a union of the three channel-specific schemas, distinguished by `channel`.

### Common Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Read-only | auto-generated | Unique identifier |
| name | string | Yes | - | Template display name (non-empty) |
| code | string | Yes | - | Unique template code for programmatic access (non-empty) |
| channel | enum | Yes | - | `EMAIL`, `SMS`, or `WHATSAPP` (see [OutboundTemplateChannel](#outboundtemplatechannel)) |
| isActive | boolean | No | `true` | Whether the template is available for use |
| description | string \| null | No | - | Template description |
| variables | TemplateVariable[] | No | `[]` | Variable placeholders used by the template |
| tags | string[] | No | `[]` | Categorization tags |
| metadata | object | No | - | Custom metadata; omit to leave unset (`null` is rejected) |
| createdAt | number | Read-only | auto-generated | Creation timestamp |
| updatedAt | number | Read-only | - | Last modification timestamp |

### TemplateVariable

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| key | string | Yes | - | Variable name used in `{{key}}` placeholders |
| required | boolean | No | `false` | Whether a value must be supplied |
| description | string \| null | No | - | What the variable represents |
| defaultValue | string \| null | No | - | Value used when none is supplied |

### Channel-Specific Fields

| Schema | channel | Field | Type | Required | Description |
|--------|---------|-------|------|----------|-------------|
| EmailTemplate | `EMAIL` | subjectTemplate | string | Yes | Subject line template |
| EmailTemplate | `EMAIL` | bodyHtmlTemplate | string | Yes | HTML body template |
| EmailTemplate | `EMAIL` | bodyTextTemplate | string \| null | No | Plain text body template |
| EmailTemplate | `EMAIL` | defaultReplyTo | string \| null | No | Default reply-to address |
| SmsTemplate | `SMS` | bodyTemplate | string | Yes | SMS body template |
| WhatsappTemplate | `WHATSAPP` | bodyTemplate | string | Yes | WhatsApp body template |

Request schemas: `CreateEmailTemplateSchema`, `CreateSmsTemplateSchema`, `CreateWhatsappTemplateSchema` and the matching `Update…TemplateSchema`.

### Email Template Example

```json
{
  "id": "tmpl_welcome",
  "name": "Welcome email",
  "code": "WELCOME",
  "channel": "EMAIL",
  "isActive": true,
  "description": "Sent after sign-up",
  "variables": [
    { "key": "firstName", "required": true },
    { "key": "companyName", "required": false, "defaultValue": "our team" }
  ],
  "tags": ["onboarding"],
  "subjectTemplate": "Welcome, {{firstName}}!",
  "bodyHtmlTemplate": "<p>Hi {{firstName}}, welcome to {{companyName}}.</p>",
  "bodyTextTemplate": "Hi {{firstName}}, welcome to {{companyName}}.",
  "defaultReplyTo": "support@company.com",
  "createdAt": 1699900000000,
  "updatedAt": 1699900000000
}
```

### SMS Template Create Example

```json
{
  "name": "Appointment reminder",
  "code": "APPT_REMINDER",
  "channel": "SMS",
  "variables": [{ "key": "appointmentTime", "required": true }],
  "bodyTemplate": "Reminder: your appointment is at {{appointmentTime}}."
}
```

---

## Query Options

The filter interfaces below describe the filters a list query can carry. Lists are paginated with `page` (1-based) and `pageSize`, and return `{ data, meta }` where `meta` is `PaginationMetaSchema` (`page`, `pageSize`, `totalCount`, `totalPages`, `hasNextPage`, `hasPreviousPage`).

### CallRequestFilters

| Field | Type | Description |
|-------|------|-------------|
| search | string | Text search across phone numbers |
| phoneConfigurationId | string | Filter by phone configuration |
| to | string | Filter by destination phone number |
| from | string | Filter by caller ID phone number |
| status | CallRequestStatus | Filter by call status |
| scheduleType | ScheduleType | Filter by schedule type |
| agentConfigurationId | string | Filter by agent configuration |
| instructionConfigurationId | string | Filter by instruction configuration |
| serviceConversationConfigId | string | Filter by linked conversation |
| dateRange | object | Filter by `scheduledAt` date range (`{ start?: Date, end?: Date }`) |

### EmailRequestFilters

| Field | Type | Description |
|-------|------|-------------|
| search | string | Text search across subject |
| emailRecordType | EmailRecordType | Filter by business purpose |
| emailConfigurationId | string | Filter by email configuration |
| configuredEmailAddress | string | Filter by sender email address |
| templateId | string | Filter by template ID |
| status | EmailStatus | Filter by delivery status |
| serviceConversationConfigId | string | Filter by linked conversation |
| scheduledAtRange | object | Filter by scheduled date range (`{ from?: number, to?: number }`) |

### SmsRequestFilters

| Field | Type | Description |
|-------|------|-------------|
| search | string | Text search across phone numbers and body |
| phoneConfigurationId | string | Filter by phone configuration |
| to | string | Filter by recipient phone number |
| from | string | Filter by sender phone number |
| templateId | string | Filter by template ID |
| status | CallRequestStatus | Filter by request lifecycle status |
| serviceConversationConfigId | string | Filter by linked conversation |
| scheduledAtRange | object | Filter by scheduled date range (`{ from?: number, to?: number }`) |

### OutboundTemplateFilters

| Field | Type | Description |
|-------|------|-------------|
| search | string | Text search across name, code, and description |
| channel | OutboundTemplateChannel | Filter by channel |
| isActive | boolean | Filter by active state |
| tags | string[] | Filter by tags |

---

## Enums

### CallRequestStatus

Used by call requests and SMS requests.

| Value | Description |
|-------|-------------|
| `pending` | Created, awaiting processing |
| `scheduled` | Scheduled for future execution |
| `in_progress` | Currently being executed |
| `completed` | Completed successfully |
| `failed` | Failed (no answer, busy, delivery or technical error) |
| `cancelled` | Cancelled before execution |

### ScheduleType

| Value | Description |
|-------|-------------|
| `immediate` | Execute as soon as possible within calling hours |
| `scheduled` | Execute at the `scheduledAt` timestamp |
| `recurring` | Execute on the `callingHours` schedule |

### EmailStatus

| Value | Description |
|-------|-------------|
| `pending` | Created, awaiting processing |
| `scheduled` | Scheduled for a future send time |
| `in_progress` | Being processed for sending |
| `queued` | Queued with the mail provider |
| `sent` | Submitted to the mail provider |
| `received` | Inbound email received |
| `delivered` | Delivered to the recipient's inbox |
| `opened` | Recipient opened the email |
| `clicked` | Recipient clicked a link in the email |
| `bounced` | Bounced (hard or soft) |
| `failed` | Failed to send |
| `complained` | Recipient marked the email as spam |
| `cancelled` | Cancelled before sending |

### EmailRecordType

| Value | Description |
|-------|-------------|
| `merchant_request` | Email requested by the merchant (all API-created email requests) |
| `merchant_notification` | Notification sent to the merchant by the platform |
| `customer_notification` | Notification sent to a customer by the platform |
| `inbound` | Email received by the organization |

### OutboundTemplateChannel

| Value | Description |
|-------|-------------|
| `EMAIL` | Email template |
| `SMS` | SMS template |
| `WHATSAPP` | WhatsApp template |

---

## Relationships

```
┌───────────────────────┐        ┌──────────────────────────┐
│  PhoneConfiguration   │◀───────│   BusinessCallRequest    │
└───────────────────────┘    ┌───│  to, from, scheduleType, │
          ▲                  │   │  callingHours, status    │
          │                  │   └────────────┬─────────────┘
          │                  │                │
┌───────────────────────┐    │   ┌────────────▼─────────────┐
│  AgentConfiguration   │◀───┘   │  Conversation record     │
└───────────────────────┘        │  (internal)              │
┌───────────────────────┐        └────────────▲─────────────┘
│InstructionConfiguration│◀── call            │
└───────────────────────┘                     │
                                  ┌───────────┴───────────┐
┌───────────────────────┐         │                       │
│  EmailConfiguration   │◀── ┌────┴─────────┐     ┌───────┴──────┐
└───────────────────────┘    │ EmailRequest │     │  SmsRequest  │──▶ PhoneConfiguration
                             └────┬─────────┘     └───────┬──────┘
                                  │ templateId            │ templateId
                                  ▼                       ▼
                          ┌──────────────────────────────────────┐
                          │ OutboundTemplate (EMAIL/SMS/WHATSAPP)│
                          └──────────────────────────────────────┘
```

### Key Relationships

| From | To | Relationship | Description |
|------|----|--------------|-------------|
| BusinessCallRequest | PhoneConfiguration | N:1 | Caller ID and routing (one caller source required) |
| BusinessCallRequest | AgentConfiguration | N:1 | AI agent behavior; can supply the caller source |
| BusinessCallRequest | InstructionConfiguration | N:1 | Optional instruction override |
| BusinessCallRequest | Conversation record (internal) | N:1 | `serviceConversationConfigId` |
| EmailRequest | EmailConfiguration | N:1 | Sender settings |
| EmailRequest | OutboundTemplate (EMAIL) | N:1 | Optional template |
| EmailRequest | Conversation record (internal) | N:1 | `serviceConversationConfigId` |
| SmsRequest | PhoneConfiguration | N:1 | Sender number |
| SmsRequest | OutboundTemplate (SMS) | N:1 | Optional template |
| SmsRequest | Conversation record (internal) | N:1 | `serviceConversationConfigId` |

---

## Best Practices

### General

1. **Use templates for consistency** - Use `templateId` with `variables` for consistent, personalized messaging.
2. **Configure retries** - Set `maxRetries` and `retryDelayMinutes` for critical communications; `retryCount` is maintained by the platform.
3. **Add metadata for tracking** - Include campaign IDs, lead sources, and similar values for analytics and troubleshooting.

### Calls

4. **Provide a caller source** - Set `phoneConfigurationId`, `from`, or an `agentConfigurationId` whose agent has a phone configuration.
5. **Configure calling hours** - Set `callingHours` for campaigns to respect TCPA rules and customer preferences.
6. **Choose the schedule type** - `immediate` for urgent calls, `scheduled` with `scheduledAt` for a specific time, `recurring` for regular touchpoints.
7. **Set max duration and timezone** - Use `maxDuration` to cap call length and `timeZone` for correct scheduled execution.

### Emails

8. **Include a plain text fallback** - Provide `bodyText` for accessibility and client compatibility.
9. **Validate recipients** - Recipients must have a valid `email`; `name` must not be blank, and no other keys are allowed.
10. **Mind attachment size** - Keep total attachment size under 25MB.

### SMS

11. **Use E.164 format** - Always include the country code (`+12125551234`).
12. **Mind character limits** - Standard SMS supports 160 characters (GSM-7); longer messages split into segments.
13. **Respect opt-outs** - Handle STOP and UNSUBSCRIBE replies for compliance.

---

## Quick Reference

### Request Lifecycle

```
CALLS & SMS:  pending → scheduled → in_progress → completed / failed
              pending / scheduled → cancelled

EMAILS:       pending → scheduled → in_progress → queued → sent → delivered → opened → clicked
                                                        sent → bounced / complained
                                         any pre-send state → failed / cancelled
```

### Retry Flow

```
Request created
      │
      ▼
   Attempt 1 ──── success ──── completed / delivered
      │
      ▼ (failure)
   Wait retryDelayMinutes, retryCount + 1
      │
      ▼
   Attempt 2 ──── success ──── completed / delivered
      │
      ▼ (failure)
   ... (up to maxRetries)
      │
      ▼ (all failed)
   failed
```
