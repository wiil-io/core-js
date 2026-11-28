import { z } from "zod";
import { BaseModelSchema } from "../base.schema";
import { CallRequestStatus } from "../type-definitions";
import { withoutUpdateDefaults } from "../utils/update-schema.utils";

/**
 * @fileoverview Outbound SMS request schema definitions.
 * @module conversation/outbound-sms
 *
 * SMS requests represent outbound text message communications sent through the platform.
 * Supports scheduling, templates, request lifecycle tracking, and retry logic for failed deliveries.
 */

// ============================================================================
// SMS REQUEST SCHEMA
// ============================================================================

/**
 * SMS request schema.
 *
 * @remarks
 * `status` tracks the request lifecycle with the same values as outbound call requests
 * (`CallRequestStatus`): pending, scheduled, in_progress, completed, failed, cancelled.
 *
 * @typedef {Object} SmsRequest
 * @property {string | null} [phoneConfigurationId] - Phone configuration for sender number
 * @property {string} to - Recipient phone number in E.164 format
 * @property {string | null} [from] - Sender phone number in E.164 format
 * @property {string} body - Text content of the SMS message
 * @property {string | null} [templateId] - Pre-defined template ID for structured content
 * @property {Object | null} [variables] - Template variable substitutions
 * @property {number} [scheduledAt] - Unix timestamp for scheduled delivery
 * @property {CallRequestStatus} status - Current request lifecycle status (default: pending)
 * @property {string | null} [serviceConversationConfigId] - Linked conversation record
 * @property {number} [maxRetries] - Maximum retry attempts (0-5)
 * @property {number} retryCount - Retry attempts made so far (system-managed, default: 0)
 * @property {number} [retryDelayMinutes] - Delay between retries in minutes
 * @property {Object | null} [metadata] - Additional custom metadata
 */
export const SmsRequestSchema = BaseModelSchema.safeExtend({
    phoneConfigurationId: z.string().nullable().optional().describe("Phone configuration ID for sender number settings and carrier routing (references PhoneConfiguration). When omitted, uses organization default SMS-enabled number."),
    to: z.string().min(1, "Recipient phone number is required").describe("Recipient phone number in E.164 international format (e.g., '+12125551234'). Must be a valid mobile number capable of receiving SMS messages."),
    from: z.string().nullable().optional().describe("Sender phone number in E.164 format or short code (e.g., '12345') displayed to the recipient. Must be a verified SMS-enabled number or short code owned by the organization. Uses default from phoneConfigurationId if omitted."),

    // Content
    body: z.string().min(1, "Message body is required").describe("Text content of the SMS message. Standard SMS supports 160 characters (GSM-7), unicode messages 70 characters per segment. Longer messages automatically split into multiple segments."),
    templateId: z.string().nullable().optional().describe("Pre-defined SMS template ID for structured content with variable placeholders (references SmsTemplate). Template content merged with variables field for personalization."),
    variables: z.record(z.string(), z.any()).nullable().optional().describe("Template variable substitutions as key-value pairs. Keys correspond to {{placeholder}} syntax in body field (e.g., {firstName: 'John', appointmentTime: '3:00 PM'})."),

    // Scheduling
    scheduledAt: z.number().optional().describe("Unix timestamp in milliseconds for scheduled SMS delivery. Message queued until this time, then sent automatically. Omit for immediate delivery."),
    serviceConversationConfigId: z.string().nullable().optional().describe("Linked conversation record ID for SMS thread tracking and conversation history aggregation (references ServiceConversationConfig). Enables SMS conversation threading."),

    // Status
    status: z.enum(CallRequestStatus).default(CallRequestStatus.PENDING).describe("Current lifecycle status of the SMS request (pending, scheduled, in_progress, completed, failed, cancelled)."),

    // Retry configuration
    maxRetries: z.number().int().min(0).max(5).optional().describe("Maximum number of retry attempts if SMS delivery fails (0-5). Set to 0 to disable retries."),
    retryCount: z.number().int().min(0).max(5).default(0).describe("Number of retry attempts made so far for this SMS request. System-managed; not accepted on create or update."),
    retryDelayMinutes: z.number().int().positive().optional().describe("Delay in minutes between retry attempts for failed deliveries."),

    // Extensibility
    metadata: z.record(z.string(), z.any()).nullable().optional().describe("Additional custom metadata as key-value pairs for campaign tracking, CRM integration, or application-specific data. Not processed by the platform."),
});

// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================

/**
 * Schema for creating a new SMS request.
 * Omits auto-generated fields and the system-managed retry counter.
 */
export const CreateSmsRequestSchema = SmsRequestSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    retryCount: true,
});

/**
 * Schema for updating an existing SMS request.
 * All fields optional except id (required).
 */
export const UpdateSmsRequestSchema = withoutUpdateDefaults(CreateSmsRequestSchema.partial().safeExtend({
    id: z.string().describe("Unique identifier of the SmsRequest to update"),
}));

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type SmsRequest = z.infer<typeof SmsRequestSchema>;
export type CreateSmsRequest = z.input<typeof CreateSmsRequestSchema>;
export type UpdateSmsRequest = z.input<typeof UpdateSmsRequestSchema>;

// ============================================================================
// QUERY OPTIONS
// ============================================================================

/**
 * SMS request filter options.
 * @interface SmsRequestFilters
 */
export interface SmsRequestFilters {
    /** Text search across phone numbers and body */
    search?: string;
    /** Filter by phone configuration ID */
    phoneConfigurationId?: string;
    /** Filter by recipient phone number */
    to?: string;
    /** Filter by sender phone number */
    from?: string;
    /** Filter by template ID */
    templateId?: string;
    /** Filter by request lifecycle status */
    status?: CallRequestStatus;
    /** Filter by linked conversation ID */
    serviceConversationConfigId?: string;
    /** Filter by scheduled date range */
    scheduledAtRange?: { from?: number; to?: number };
}
