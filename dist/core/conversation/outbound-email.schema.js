"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateEmailRequestSchema = exports.CreateEmailRequestSchema = exports.EmailRequestSchema = exports.EmailAttachmentSchema = exports.EmailRecipientSchema = exports.EmailRecordType = void 0;
const zod_1 = require("zod");
const base_schema_1 = require("../base.schema");
const type_definitions_1 = require("../type-definitions");
const update_schema_utils_1 = require("../utils/update-schema.utils");
/**
 * @fileoverview Outbound email request schema definitions.
 * @module conversation/outbound-email
 *
 * Email requests represent outbound email communications sent through the platform.
 * Supports scheduling, templates, attachments, and delivery status tracking with retry logic.
 */
// ============================================================================
// EMAIL RECORD TYPE
// ============================================================================
/**
 * Business purpose of an email.
 *
 * Email requests created through the API are always `merchant_request`; the other values
 * identify emails the platform sends or receives on the organization's behalf.
 *
 * @enum {string}
 */
var EmailRecordType;
(function (EmailRecordType) {
    /** Notification sent to the merchant by the platform */
    EmailRecordType["MERCHANT_NOTIFICATION"] = "merchant_notification";
    /** Notification sent to one of the merchant's customers by the platform */
    EmailRecordType["CUSTOMER_NOTIFICATION"] = "customer_notification";
    /** Email requested by the merchant (API or console) */
    EmailRecordType["MERCHANT_REQUEST"] = "merchant_request";
    /** Email received by the organization */
    EmailRecordType["INBOUND"] = "inbound";
})(EmailRecordType || (exports.EmailRecordType = EmailRecordType = {}));
// ============================================================================
// EMAIL RECIPIENT SCHEMA
// ============================================================================
/**
 * Email recipient schema (embedded in EmailRequestSchema).
 *
 * Strict: unknown keys are rejected.
 *
 * @see EmailRequestSchema - Uses this for recipient arrays
 */
exports.EmailRecipientSchema = zod_1.z.object({
    email: zod_1.z.email("Must be a valid email address").describe("Email address of the recipient in standard format (e.g., 'user@example.com'). Must be a valid, deliverable email address."),
    name: zod_1.z.string().trim().min(1).optional().describe("Optional display name for the recipient shown in email clients (e.g., 'John Smith'). Trimmed; must not be blank when provided. When provided, email displays as 'John Smith <user@example.com>'."),
}).strict();
// ============================================================================
// EMAIL ATTACHMENT SCHEMA
// ============================================================================
/**
 * Email attachment schema (embedded in EmailRequestSchema).
 *
 * @see EmailRequestSchema - Uses this for file attachments
 */
exports.EmailAttachmentSchema = zod_1.z.object({
    filename: zod_1.z.string().min(1, "Filename is required").describe("Name of the attachment file as displayed to the recipient (e.g., 'invoice.pdf', 'report.xlsx'). Include appropriate file extension."),
    content: zod_1.z.string().min(1, "Content is required").describe("Base64-encoded file content. Encode binary files to base64 string for safe transmission in JSON payloads."),
    contentType: zod_1.z.string().min(1, "Content type is required").describe("MIME type of the attachment indicating file format (e.g., 'application/pdf', 'image/png', 'text/csv'). Ensures correct handling by email clients."),
});
// ============================================================================
// EMAIL REQUEST SCHEMA
// ============================================================================
/**
 * Email request schema.
 *
 * @typedef {Object} EmailRequest
 * @property {EmailRecordType} emailRecordType - Business purpose of the email (read-only, default: merchant_request)
 * @property {string} [emailConfigurationId] - Email configuration for sender settings. May be provided or system falls back to default platform email
 * @property {string} [configuredEmailAddress] - Configured sender email address. May be provided or system falls back to default platform email
 * @property {string} [templateId] - Pre-defined template ID for structured content
 * @property {EmailRecipient[]} to - Primary recipients (required, at least one)
 * @property {EmailRecipient[] | null} [cc] - Carbon copy recipients
 * @property {EmailRecipient[] | null} [bcc] - Blind carbon copy recipients
 * @property {string | null} [replyTo] - Reply-to email address
 * @property {string} subject - Email subject line
 * @property {string} bodyHtml - HTML content of the email body
 * @property {string} [bodyText] - Plain text alternative content
 * @property {Object} [variables] - Template variable substitutions
 * @property {EmailAttachment[] | null} [attachments] - File attachments
 * @property {number} [scheduledAt] - Unix timestamp for scheduled delivery
 * @property {string | null} [serviceConversationConfigId] - Linked conversation record
 * @property {EmailStatus} status - Current delivery status (default: pending)
 * @property {number} [maxRetries] - Maximum retry attempts (0-5)
 * @property {number} retryCount - Retry attempts made so far (system-managed, default: 0)
 * @property {number} [retryDelayMinutes] - Delay between retries in minutes
 * @property {Object} [metadata] - Additional custom metadata
 */
exports.EmailRequestSchema = base_schema_1.BaseModelSchema.safeExtend({
    emailRecordType: zod_1.z.enum(EmailRecordType).default(EmailRecordType.MERCHANT_REQUEST).describe("Business purpose of the email (merchant_request, merchant_notification, customer_notification, inbound). Read-only: requests created through the API are always merchant_request."),
    emailConfigurationId: zod_1.z.string().optional().describe("Email configuration ID for sender settings, API credentials, and domain authentication (references EmailConfiguration). May be provided or system falls back to default platform email."),
    configuredEmailAddress: zod_1.z.string().optional().describe("Configured sender email address for this request. May be provided or system falls back to default platform email."),
    templateId: zod_1.z.string().optional().describe("Pre-defined email template ID for structured content with variable placeholders (references EmailTemplate). Template content merged with variables field."),
    // Recipients
    to: zod_1.z.array(exports.EmailRecipientSchema).min(1, "At least one recipient is required").describe("Array of primary email recipients. Each recipient includes email address and optional display name. At least one recipient required."),
    cc: zod_1.z.array(exports.EmailRecipientSchema).nullable().optional().describe("Array of carbon copy recipients who receive a copy of the email with visibility to other recipients. Use for stakeholders who should be informed."),
    bcc: zod_1.z.array(exports.EmailRecipientSchema).nullable().optional().describe("Array of blind carbon copy recipients who receive a copy without visibility to other recipients. Use for compliance, archiving, or discrete notifications."),
    replyTo: zod_1.z.string().nullable().optional().describe("Reply-to email address that receives responses when recipients reply to this email. Useful for directing replies to support queues or specific team members."),
    // Content
    subject: zod_1.z.string().min(1, "Subject is required").describe("Email subject line displayed in recipient inbox. Keep concise and descriptive (50-60 characters recommended). Supports variable substitution with {{variable}} syntax."),
    bodyHtml: zod_1.z.string().min(1, "HTML body is required").describe("HTML content of the email body supporting rich formatting, images, links, and styling. Ensure HTML is well-formed and includes plain text fallback for accessibility."),
    bodyText: zod_1.z.string().optional().describe("Plain text alternative content displayed when HTML cannot be rendered. Recommended for accessibility and email client compatibility. Auto-generated from HTML if omitted."),
    variables: zod_1.z.record(zod_1.z.string(), zod_1.z.any()).optional().describe("Template variable substitutions as key-value pairs. Keys correspond to {{placeholder}} syntax in subject, bodyHtml, and bodyText fields."),
    attachments: zod_1.z.array(exports.EmailAttachmentSchema).nullable().optional().describe("Array of file attachments to include with the email. Each attachment includes filename, base64-encoded content, and MIME type. Total size should not exceed 25MB."),
    // Scheduling
    scheduledAt: zod_1.z.number().optional().describe("Unix timestamp in milliseconds for scheduled email delivery. Email queued until this time, then sent automatically. Omit for immediate delivery."),
    serviceConversationConfigId: zod_1.z.string().nullable().optional().describe("Linked conversation record ID for email thread tracking and conversation history aggregation (references ServiceConversationConfig). Enables email conversation threading."),
    // Status
    status: zod_1.z.enum(type_definitions_1.EmailStatus).default(type_definitions_1.EmailStatus.PENDING).describe("Current delivery status of the email request (pending, scheduled, in_progress, queued, sent, received, delivered, opened, clicked, bounced, failed, complained, cancelled)."),
    // Retry configuration
    maxRetries: zod_1.z.number().int().min(0).max(5).optional().describe("Maximum number of retry attempts if email delivery fails (0-5). Set to 0 to disable retries."),
    retryCount: zod_1.z.number().int().min(0).max(5).default(0).describe("Number of retry attempts made so far for this email request. System-managed; not accepted on create or update."),
    retryDelayMinutes: zod_1.z.number().int().positive().optional().describe("Delay in minutes between retry attempts for failed deliveries."),
    // Extensibility
    metadata: zod_1.z.record(zod_1.z.string(), zod_1.z.any()).optional().describe("Additional custom metadata as key-value pairs for campaign tracking, CRM integration, or application-specific data. Not processed by the platform."),
});
// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================
/**
 * Schema for creating a new email request.
 * Omits auto-generated fields and the system-managed `emailRecordType` and retry counter.
 */
exports.CreateEmailRequestSchema = exports.EmailRequestSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    emailRecordType: true,
    retryCount: true,
});
/**
 * Schema for updating an existing email request.
 * All fields optional except id (required).
 */
exports.UpdateEmailRequestSchema = (0, update_schema_utils_1.withoutUpdateDefaults)(exports.CreateEmailRequestSchema.partial().safeExtend({
    id: zod_1.z.string().describe("Unique identifier of the EmailRequest to update"),
}));
