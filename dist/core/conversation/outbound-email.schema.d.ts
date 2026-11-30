import { z } from "zod";
import { EmailStatus } from "../type-definitions";
/**
 * @fileoverview Outbound email request schema definitions.
 * @module conversation/outbound-email
 *
 * Email requests represent outbound email communications sent through the platform.
 * Supports scheduling, templates, attachments, and delivery status tracking with retry logic.
 */
/**
 * Business purpose of an email.
 *
 * Email requests created through the API are always `merchant_request`; the other values
 * identify emails the platform sends or receives on the organization's behalf.
 *
 * @enum {string}
 */
export declare enum EmailRecordType {
    /** Notification sent to the merchant by the platform */
    MERCHANT_NOTIFICATION = "merchant_notification",
    /** Notification sent to one of the merchant's customers by the platform */
    CUSTOMER_NOTIFICATION = "customer_notification",
    /** Email requested by the merchant (API or console) */
    MERCHANT_REQUEST = "merchant_request",
    /** Email received by the organization */
    INBOUND = "inbound"
}
/**
 * Email recipient schema (embedded in EmailRequestSchema).
 *
 * Strict: unknown keys are rejected.
 *
 * @see EmailRequestSchema - Uses this for recipient arrays
 */
export declare const EmailRecipientSchema: z.ZodObject<{
    email: z.ZodEmail;
    name: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
export type EmailRecipient = z.infer<typeof EmailRecipientSchema>;
/**
 * Email attachment schema (embedded in EmailRequestSchema).
 *
 * @see EmailRequestSchema - Uses this for file attachments
 */
export declare const EmailAttachmentSchema: z.ZodObject<{
    filename: z.ZodString;
    content: z.ZodString;
    contentType: z.ZodString;
}, z.core.$strip>;
export type EmailAttachment = z.infer<typeof EmailAttachmentSchema>;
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
export declare const EmailRequestSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    emailRecordType: z.ZodDefault<z.ZodEnum<typeof EmailRecordType>>;
    emailConfigurationId: z.ZodOptional<z.ZodString>;
    configuredEmailAddress: z.ZodOptional<z.ZodString>;
    templateId: z.ZodOptional<z.ZodString>;
    to: z.ZodArray<z.ZodObject<{
        email: z.ZodEmail;
        name: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>;
    cc: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        email: z.ZodEmail;
        name: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>>>;
    bcc: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        email: z.ZodEmail;
        name: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>>>;
    replyTo: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    subject: z.ZodString;
    bodyHtml: z.ZodString;
    bodyText: z.ZodOptional<z.ZodString>;
    variables: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    attachments: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        filename: z.ZodString;
        content: z.ZodString;
        contentType: z.ZodString;
    }, z.core.$strip>>>>;
    scheduledAt: z.ZodOptional<z.ZodNumber>;
    serviceConversationConfigId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    status: z.ZodDefault<z.ZodEnum<typeof EmailStatus>>;
    maxRetries: z.ZodOptional<z.ZodNumber>;
    retryCount: z.ZodDefault<z.ZodNumber>;
    retryDelayMinutes: z.ZodOptional<z.ZodNumber>;
    metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
}, z.core.$strip>;
/**
 * Schema for creating a new email request.
 * Omits auto-generated fields and the system-managed `emailRecordType` and retry counter.
 */
export declare const CreateEmailRequestSchema: z.ZodObject<{
    status: z.ZodDefault<z.ZodEnum<typeof EmailStatus>>;
    metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    serviceConversationConfigId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    to: z.ZodArray<z.ZodObject<{
        email: z.ZodEmail;
        name: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>;
    scheduledAt: z.ZodOptional<z.ZodNumber>;
    maxRetries: z.ZodOptional<z.ZodNumber>;
    retryDelayMinutes: z.ZodOptional<z.ZodNumber>;
    emailConfigurationId: z.ZodOptional<z.ZodString>;
    configuredEmailAddress: z.ZodOptional<z.ZodString>;
    templateId: z.ZodOptional<z.ZodString>;
    cc: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        email: z.ZodEmail;
        name: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>>>;
    bcc: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        email: z.ZodEmail;
        name: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>>>;
    replyTo: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    subject: z.ZodString;
    bodyHtml: z.ZodString;
    bodyText: z.ZodOptional<z.ZodString>;
    variables: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    attachments: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        filename: z.ZodString;
        content: z.ZodString;
        contentType: z.ZodString;
    }, z.core.$strip>>>>;
}, z.core.$strip>;
/**
 * Schema for updating an existing email request.
 * All fields optional except id (required).
 */
export declare const UpdateEmailRequestSchema: z.ZodObject<import("../utils/update-schema.utils").WithoutUpdateDefaults<{
    status: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof EmailStatus>>>;
    metadata: z.ZodOptional<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    serviceConversationConfigId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    to: z.ZodOptional<z.ZodArray<z.ZodObject<{
        email: z.ZodEmail;
        name: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>>;
    scheduledAt: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    maxRetries: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    retryDelayMinutes: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    emailConfigurationId: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    configuredEmailAddress: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    templateId: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    cc: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        email: z.ZodEmail;
        name: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>>>>;
    bcc: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        email: z.ZodEmail;
        name: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>>>>;
    replyTo: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    subject: z.ZodOptional<z.ZodString>;
    bodyHtml: z.ZodOptional<z.ZodString>;
    bodyText: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    variables: z.ZodOptional<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    attachments: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        filename: z.ZodString;
        content: z.ZodString;
        contentType: z.ZodString;
    }, z.core.$strip>>>>>;
    id: z.ZodString;
}>, z.core.$strip>;
export type EmailRequest = z.infer<typeof EmailRequestSchema>;
export type CreateEmailRequest = z.input<typeof CreateEmailRequestSchema>;
export type UpdateEmailRequest = z.input<typeof UpdateEmailRequestSchema>;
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
    scheduledAtRange?: {
        from?: number;
        to?: number;
    };
}
