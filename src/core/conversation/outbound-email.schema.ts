import { z } from "zod";
import { BaseModelSchema } from "../base.schema";
import { EmailStatus } from "../type-definitions";
import { withoutUpdateDefaults } from "../utils/update-schema.utils";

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
export enum EmailRecordType {
    /** Notification sent to the merchant by the platform */
    MERCHANT_NOTIFICATION = "merchant_notification",
    /** Notification sent to one of the merchant's customers by the platform */
    CUSTOMER_NOTIFICATION = "customer_notification",
    /** Email requested by the merchant (API or console) */
    MERCHANT_REQUEST = "merchant_request",
    /** Email received by the organization */
    INBOUND = "inbound",
}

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
export const EmailRecipientSchema = z.object({
    email: z.email("Must be a valid email address").describe("Email address of the recipient in standard format (e.g., 'user@example.com'). Must be a valid, deliverable email address."),
    name: z.string().trim().min(1).optional().describe("Optional display name for the recipient shown in email clients (e.g., 'John Smith'). Trimmed; must not be blank when provided. When provided, email displays as 'John Smith <user@example.com>'."),
}).strict();

export type EmailRecipient = z.infer<typeof EmailRecipientSchema>;

// ============================================================================
// EMAIL ATTACHMENT SCHEMA
// ============================================================================

/**
 * Email attachment schema (embedded in EmailRequestSchema).
 *
 * @see EmailRequestSchema - Uses this for file attachments
 */
export const EmailAttachmentSchema = z.object({
    filename: z.string().min(1, "Filename is required").describe("Name of the attachment file as displayed to the recipient (e.g., 'invoice.pdf', 'report.xlsx'). Include appropriate file extension."),
    content: z.string().min(1, "Content is required").describe("Base64-encoded file content. Encode binary files to base64 string for safe transmission in JSON payloads."),
    contentType: z.string().min(1, "Content type is required").describe("MIME type of the attachment indicating file format (e.g., 'application/pdf', 'image/png', 'text/csv'). Ensures correct handling by email clients."),
});

export type EmailAttachment = z.infer<typeof EmailAttachmentSchema>;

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
export const EmailRequestSchema = BaseModelSchema.safeExtend({
    emailRecordType: z.enum(EmailRecordType).default(EmailRecordType.MERCHANT_REQUEST).describe("Business purpose of the email (merchant_request, merchant_notification, customer_notification, inbound). Read-only: requests created through the API are always merchant_request."),
    emailConfigurationId: z.string().optional().describe("Email configuration ID for sender settings, API credentials, and domain authentication (references EmailConfiguration). May be provided or system falls back to default platform email."),
    configuredEmailAddress: z.string().optional().describe("Configured sender email address for this request. May be provided or system falls back to default platform email."),
    templateId: z.string().optional().describe("Pre-defined email template ID for structured content with variable placeholders (references EmailTemplate). Template content merged with variables field."),

    // Recipients
    to: z.array(EmailRecipientSchema).min(1, "At least one recipient is required").describe("Array of primary email recipients. Each recipient includes email address and optional display name. At least one recipient required."),
    cc: z.array(EmailRecipientSchema).nullable().optional().describe("Array of carbon copy recipients who receive a copy of the email with visibility to other recipients. Use for stakeholders who should be informed."),
    bcc: z.array(EmailRecipientSchema).nullable().optional().describe("Array of blind carbon copy recipients who receive a copy without visibility to other recipients. Use for compliance, archiving, or discrete notifications."),
    replyTo: z.string().nullable().optional().describe("Reply-to email address that receives responses when recipients reply to this email. Useful for directing replies to support queues or specific team members."),

    // Content
    subject: z.string().min(1, "Subject is required").describe("Email subject line displayed in recipient inbox. Keep concise and descriptive (50-60 characters recommended). Supports variable substitution with {{variable}} syntax."),
    bodyHtml: z.string().min(1, "HTML body is required").describe("HTML content of the email body supporting rich formatting, images, links, and styling. Ensure HTML is well-formed and includes plain text fallback for accessibility."),
    bodyText: z.string().optional().describe("Plain text alternative content displayed when HTML cannot be rendered. Recommended for accessibility and email client compatibility. Auto-generated from HTML if omitted."),
    variables: z.record(z.string(), z.any()).optional().describe("Template variable substitutions as key-value pairs. Keys correspond to {{placeholder}} syntax in subject, bodyHtml, and bodyText fields."),
    attachments: z.array(EmailAttachmentSchema).nullable().optional().describe("Array of file attachments to include with the email. Each attachment includes filename, base64-encoded content, and MIME type. Total size should not exceed 25MB."),

    // Scheduling
    scheduledAt: z.number().optional().describe("Unix timestamp in milliseconds for scheduled email delivery. Email queued until this time, then sent automatically. Omit for immediate delivery."),
    serviceConversationConfigId: z.string().nullable().optional().describe("Linked conversation record ID for email thread tracking and conversation history aggregation (references ServiceConversationConfig). Enables email conversation threading."),

    // Status
    status: z.enum(EmailStatus).default(EmailStatus.PENDING).describe("Current delivery status of the email request (pending, scheduled, in_progress, queued, sent, received, delivered, opened, clicked, bounced, failed, complained, cancelled)."),

    // Retry configuration
    maxRetries: z.number().int().min(0).max(5).optional().describe("Maximum number of retry attempts if email delivery fails (0-5). Set to 0 to disable retries."),
    retryCount: z.number().int().min(0).max(5).default(0).describe("Number of retry attempts made so far for this email request. System-managed; not accepted on create or update."),
    retryDelayMinutes: z.number().int().positive().optional().describe("Delay in minutes between retry attempts for failed deliveries."),

    // Extensibility
    metadata: z.record(z.string(), z.any()).optional().describe("Additional custom metadata as key-value pairs for campaign tracking, CRM integration, or application-specific data. Not processed by the platform."),
});

// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================

/**
 * Schema for creating a new email request.
 * Omits auto-generated fields and the system-managed `emailRecordType` and retry counter.
 */
export const CreateEmailRequestSchema = EmailRequestSchema.omit({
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
export const UpdateEmailRequestSchema = withoutUpdateDefaults(CreateEmailRequestSchema.partial().safeExtend({
    id: z.string().describe("Unique identifier of the EmailRequest to update"),
}));

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type EmailRequest = z.infer<typeof EmailRequestSchema>;
export type CreateEmailRequest = z.input<typeof CreateEmailRequestSchema>;
export type UpdateEmailRequest = z.input<typeof UpdateEmailRequestSchema>;

// ============================================================================
// QUERY OPTIONS
// ============================================================================

/**
 * Email request filter options.
 * @interface EmailRequestFilters
 */
export interface EmailRequestFilters {
    /** Text search across subject */
    search?: string;
    /** Filter by business purpose of the email */
    emailRecordType?: EmailRecordType;
    /** Filter by email configuration ID */
    emailConfigurationId?: string;
    /** Filter by configured email address */
    configuredEmailAddress?: string;
    /** Filter by template ID */
    templateId?: string;
    /** Filter by delivery status */
    status?: EmailStatus;
    /** Filter by linked conversation ID */
    serviceConversationConfigId?: string;
    /** Filter by scheduled date range */
    scheduledAtRange?: { from?: number; to?: number };
}
