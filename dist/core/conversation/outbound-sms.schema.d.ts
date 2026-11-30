import { z } from "zod";
import { CallRequestStatus } from "../type-definitions";
/**
 * @fileoverview Outbound SMS request schema definitions.
 * @module conversation/outbound-sms
 *
 * SMS requests represent outbound text message communications sent through the platform.
 * Supports scheduling, templates, request lifecycle tracking, and retry logic for failed deliveries.
 */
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
export declare const SmsRequestSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    phoneConfigurationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    to: z.ZodString;
    from: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    body: z.ZodString;
    templateId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    variables: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    scheduledAt: z.ZodOptional<z.ZodNumber>;
    serviceConversationConfigId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    status: z.ZodDefault<z.ZodEnum<typeof CallRequestStatus>>;
    maxRetries: z.ZodOptional<z.ZodNumber>;
    retryCount: z.ZodDefault<z.ZodNumber>;
    retryDelayMinutes: z.ZodOptional<z.ZodNumber>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
}, z.core.$strip>;
/**
 * Schema for creating a new SMS request.
 * Omits auto-generated fields and the system-managed retry counter.
 */
export declare const CreateSmsRequestSchema: z.ZodObject<{
    status: z.ZodDefault<z.ZodEnum<typeof CallRequestStatus>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    serviceConversationConfigId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    from: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    to: z.ZodString;
    phoneConfigurationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    scheduledAt: z.ZodOptional<z.ZodNumber>;
    maxRetries: z.ZodOptional<z.ZodNumber>;
    retryDelayMinutes: z.ZodOptional<z.ZodNumber>;
    templateId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    variables: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    body: z.ZodString;
}, z.core.$strip>;
/**
 * Schema for updating an existing SMS request.
 * All fields optional except id (required).
 */
export declare const UpdateSmsRequestSchema: z.ZodObject<import("../utils/update-schema.utils").WithoutUpdateDefaults<{
    status: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof CallRequestStatus>>>;
    metadata: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>>;
    serviceConversationConfigId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    from: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    to: z.ZodOptional<z.ZodString>;
    phoneConfigurationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    scheduledAt: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    maxRetries: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    retryDelayMinutes: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    templateId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    variables: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>>;
    body: z.ZodOptional<z.ZodString>;
    id: z.ZodString;
}>, z.core.$strip>;
export type SmsRequest = z.infer<typeof SmsRequestSchema>;
export type CreateSmsRequest = z.input<typeof CreateSmsRequestSchema>;
export type UpdateSmsRequest = z.input<typeof UpdateSmsRequestSchema>;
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
    scheduledAtRange?: {
        from?: number;
        to?: number;
    };
}
