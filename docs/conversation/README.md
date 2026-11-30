[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../README.md) / conversation

# conversation

## Fileoverview

Central export point for conversation schemas.

## Enumerations

| Enumeration | Description |
| ------ | ------ |
| [EmailRecordType](enumerations/EmailRecordType.md) | Business purpose of an email. |

## Interfaces

| Interface | Description |
| ------ | ------ |
| [CallRequestFilters](interfaces/CallRequestFilters.md) | Call request filter options. CallRequestFilters |
| [EmailRequestFilters](interfaces/EmailRequestFilters.md) | Email request filter options. EmailRequestFilters |
| [SmsRequestFilters](interfaces/SmsRequestFilters.md) | SMS request filter options. SmsRequestFilters |
| [OutboundTemplateFilters](interfaces/OutboundTemplateFilters.md) | Outbound template filter options. OutboundTemplateFilters |

## Type Aliases

| Type Alias | Description |
| ------ | ------ |
| [CallingHours](type-aliases/CallingHours.md) | Calling hours configuration for outbound calls. |
| [BusinessCallRequest](type-aliases/BusinessCallRequest.md) | Business call request schema. |
| [CreateCallRequest](type-aliases/CreateCallRequest.md) | Schema for creating a new call request. |
| [UpdateCallRequest](type-aliases/UpdateCallRequest.md) | Schema for updating an existing call request. All fields optional except id (required). |
| [EmailRecipient](type-aliases/EmailRecipient.md) | Email recipient schema (embedded in EmailRequestSchema). |
| [EmailAttachment](type-aliases/EmailAttachment.md) | Email attachment schema (embedded in EmailRequestSchema). |
| [EmailRequest](type-aliases/EmailRequest.md) | Email request schema. |
| [CreateEmailRequest](type-aliases/CreateEmailRequest.md) | Schema for creating a new email request. Omits auto-generated fields and the system-managed `emailRecordType` and retry counter. |
| [UpdateEmailRequest](type-aliases/UpdateEmailRequest.md) | Schema for updating an existing email request. All fields optional except id (required). |
| [SmsRequest](type-aliases/SmsRequest.md) | SMS request schema. |
| [CreateSmsRequest](type-aliases/CreateSmsRequest.md) | Schema for creating a new SMS request. Omits auto-generated fields and the system-managed retry counter. |
| [UpdateSmsRequest](type-aliases/UpdateSmsRequest.md) | Schema for updating an existing SMS request. All fields optional except id (required). |
| [TemplateVariable](type-aliases/TemplateVariable.md) | Template variable schema. Defines a variable placeholder within a message template. |
| [OutboundTemplateBase](type-aliases/OutboundTemplateBase.md) | Outbound template base schema. Common fields shared across all template types. |
| [EmailTemplate](type-aliases/EmailTemplate.md) | Email template schema. Template for email messages with subject and body. |
| [SmsTemplate](type-aliases/SmsTemplate.md) | SMS template schema. Template for SMS text messages. |
| [WhatsappTemplate](type-aliases/WhatsappTemplate.md) | WhatsApp template schema. Template for WhatsApp messages. |
| [OutboundTemplate](type-aliases/OutboundTemplate.md) | Union schema for all template types. |
| [CreateEmailTemplate](type-aliases/CreateEmailTemplate.md) | Schema for creating a new email template. |
| [CreateSmsTemplate](type-aliases/CreateSmsTemplate.md) | Schema for creating a new SMS template. |
| [CreateWhatsappTemplate](type-aliases/CreateWhatsappTemplate.md) | Schema for creating a new WhatsApp template. |
| [UpdateEmailTemplate](type-aliases/UpdateEmailTemplate.md) | Schema for updating an existing email template. |
| [UpdateSmsTemplate](type-aliases/UpdateSmsTemplate.md) | Schema for updating an existing SMS template. |
| [UpdateWhatsappTemplate](type-aliases/UpdateWhatsappTemplate.md) | Schema for updating an existing WhatsApp template. |

## Variables

| Variable | Description |
| ------ | ------ |
| [CallingHoursSchema](variables/CallingHoursSchema.md) | Calling hours configuration for outbound calls. |
| [BusinessCallRequestSchema](variables/BusinessCallRequestSchema.md) | Business call request schema. |
| [CreateCallRequestSchema](variables/CreateCallRequestSchema.md) | Schema for creating a new call request. |
| [UpdateCallRequestSchema](variables/UpdateCallRequestSchema.md) | Schema for updating an existing call request. All fields optional except id (required). |
| [EmailRecipientSchema](variables/EmailRecipientSchema.md) | Email recipient schema (embedded in EmailRequestSchema). |
| [EmailAttachmentSchema](variables/EmailAttachmentSchema.md) | Email attachment schema (embedded in EmailRequestSchema). |
| [EmailRequestSchema](variables/EmailRequestSchema.md) | Email request schema. |
| [CreateEmailRequestSchema](variables/CreateEmailRequestSchema.md) | Schema for creating a new email request. Omits auto-generated fields and the system-managed `emailRecordType` and retry counter. |
| [UpdateEmailRequestSchema](variables/UpdateEmailRequestSchema.md) | Schema for updating an existing email request. All fields optional except id (required). |
| [SmsRequestSchema](variables/SmsRequestSchema.md) | SMS request schema. |
| [CreateSmsRequestSchema](variables/CreateSmsRequestSchema.md) | Schema for creating a new SMS request. Omits auto-generated fields and the system-managed retry counter. |
| [UpdateSmsRequestSchema](variables/UpdateSmsRequestSchema.md) | Schema for updating an existing SMS request. All fields optional except id (required). |
| [TemplateVariableSchema](variables/TemplateVariableSchema.md) | Template variable schema. Defines a variable placeholder within a message template. |
| [OutboundTemplateBaseSchema](variables/OutboundTemplateBaseSchema.md) | Outbound template base schema. Common fields shared across all template types. |
| [EmailTemplateSchema](variables/EmailTemplateSchema.md) | Email template schema. Template for email messages with subject and body. |
| [SmsTemplateSchema](variables/SmsTemplateSchema.md) | SMS template schema. Template for SMS text messages. |
| [WhatsappTemplateSchema](variables/WhatsappTemplateSchema.md) | WhatsApp template schema. Template for WhatsApp messages. |
| [OutboundTemplateSchema](variables/OutboundTemplateSchema.md) | Union schema for all template types. |
| [CreateEmailTemplateSchema](variables/CreateEmailTemplateSchema.md) | Schema for creating a new email template. |
| [CreateSmsTemplateSchema](variables/CreateSmsTemplateSchema.md) | Schema for creating a new SMS template. |
| [CreateWhatsappTemplateSchema](variables/CreateWhatsappTemplateSchema.md) | Schema for creating a new WhatsApp template. |
| [UpdateEmailTemplateSchema](variables/UpdateEmailTemplateSchema.md) | Schema for updating an existing email template. |
| [UpdateSmsTemplateSchema](variables/UpdateSmsTemplateSchema.md) | Schema for updating an existing SMS template. |
| [UpdateWhatsappTemplateSchema](variables/UpdateWhatsappTemplateSchema.md) | Schema for updating an existing WhatsApp template. |
