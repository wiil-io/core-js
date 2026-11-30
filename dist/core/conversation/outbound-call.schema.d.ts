import { z } from "zod";
import { CallRequestStatus, ScheduleType } from "../type-definitions";
/**
 * @fileoverview Outbound call request schema definitions.
 * @module conversation/outbound-call
 *
 * Outbound call requests represent scheduled or immediate AI-powered voice calls
 * to customers. Supports scheduling, retry logic, calling hours compliance, and
 * integration with agent configurations for AI behavior.
 */
/**
 * Calling hours configuration for outbound calls.
 *
 * This schema represents the **Time Window** configuration:
 *
 * ```
 * Call Request
 *      â”‚
 *      â–¼ restricted by
 * Calling Hours â† THIS SCHEMA
 *      â”‚
 *      â–¼ queued until
 * Next Available Window
 * ```
 *
 * Ensures compliance with TCPA regulations and respects customer preferences.
 *
 * @see BusinessCallRequestSchema - Uses this for time-restricted campaigns
 */
export declare const CallingHoursSchema: z.ZodObject<{
    startTime: z.ZodString;
    endTime: z.ZodString;
    daysOfWeek: z.ZodDefault<z.ZodArray<z.ZodNumber>>;
}, z.core.$strip>;
export type CallingHours = z.infer<typeof CallingHoursSchema>;
/**
 * Business call request schema.
 *
 * @remarks
 * A call needs a caller source. When creating a call request, provide at least one of
 * `phoneConfigurationId`, `from`, or `agentConfigurationId` (an agent configuration with an
 * associated phone configuration). `CreateCallRequestSchema` enforces this rule.
 *
 * @typedef {Object} BusinessCallRequest
 * @property {string | null} [phoneConfigurationId] - Phone configuration for caller ID
 * @property {string} to - Destination phone number in E.164 format
 * @property {string | null} [from] - Caller ID phone number in E.164 format
 * @property {string | null} [agentConfigurationId] - Agent configuration for AI behavior
 * @property {string | null} [instructionConfigurationId] - Instruction override for call
 * @property {number} [maxDuration] - Maximum call duration in seconds
 * @property {ScheduleType} scheduleType - Call timing strategy
 * @property {string | null} [serviceConversationConfigId] - Linked conversation record
 * @property {string} [timeZone] - IANA timezone identifier
 * @property {number} [scheduledAt] - Unix timestamp for scheduled execution
 * @property {CallingHours | null} [callingHours] - Permitted calling window configuration
 * @property {number} [maxRetries] - Maximum retry attempts (0-5)
 * @property {number} retryCount - Retry attempts made so far (system-managed, default: 0)
 * @property {number} [retryDelayMinutes] - Delay between retries in minutes
 * @property {CallRequestStatus} status - Current call request status (default: pending)
 * @property {Object} [metadata] - Additional custom metadata
 */
export declare const BusinessCallRequestSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    phoneConfigurationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    to: z.ZodString;
    from: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    agentConfigurationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    instructionConfigurationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    maxDuration: z.ZodOptional<z.ZodNumber>;
    scheduleType: z.ZodEnum<typeof ScheduleType>;
    serviceConversationConfigId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    timeZone: z.ZodOptional<z.ZodString>;
    scheduledAt: z.ZodOptional<z.ZodNumber>;
    callingHours: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        startTime: z.ZodString;
        endTime: z.ZodString;
        daysOfWeek: z.ZodDefault<z.ZodArray<z.ZodNumber>>;
    }, z.core.$strip>>>;
    maxRetries: z.ZodOptional<z.ZodNumber>;
    retryCount: z.ZodDefault<z.ZodNumber>;
    retryDelayMinutes: z.ZodOptional<z.ZodNumber>;
    status: z.ZodDefault<z.ZodEnum<typeof CallRequestStatus>>;
    metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
}, z.core.$strip>;
/**
 * Schema for creating a new call request.
 *
 * Omits auto-generated fields and the system-managed retry counter, and requires at
 * least one caller source: `phoneConfigurationId`, `from`, or `agentConfigurationId`.
 */
export declare const CreateCallRequestSchema: z.ZodObject<{
    status: z.ZodDefault<z.ZodEnum<typeof CallRequestStatus>>;
    metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    serviceConversationConfigId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    from: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    to: z.ZodString;
    phoneConfigurationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    agentConfigurationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    instructionConfigurationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    maxDuration: z.ZodOptional<z.ZodNumber>;
    scheduleType: z.ZodEnum<typeof ScheduleType>;
    timeZone: z.ZodOptional<z.ZodString>;
    scheduledAt: z.ZodOptional<z.ZodNumber>;
    callingHours: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        startTime: z.ZodString;
        endTime: z.ZodString;
        daysOfWeek: z.ZodDefault<z.ZodArray<z.ZodNumber>>;
    }, z.core.$strip>>>;
    maxRetries: z.ZodOptional<z.ZodNumber>;
    retryDelayMinutes: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
/**
 * Schema for updating an existing call request.
 * All fields optional except id (required).
 */
export declare const UpdateCallRequestSchema: z.ZodObject<import("../utils/update-schema.utils").WithoutUpdateDefaults<{
    status: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof CallRequestStatus>>>;
    metadata: z.ZodOptional<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    serviceConversationConfigId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    from: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    to: z.ZodOptional<z.ZodString>;
    phoneConfigurationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    agentConfigurationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    instructionConfigurationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    maxDuration: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    scheduleType: z.ZodOptional<z.ZodEnum<typeof ScheduleType>>;
    timeZone: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    scheduledAt: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    callingHours: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodObject<{
        startTime: z.ZodString;
        endTime: z.ZodString;
        daysOfWeek: z.ZodDefault<z.ZodArray<z.ZodNumber>>;
    }, z.core.$strip>>>>;
    maxRetries: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    retryDelayMinutes: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    id: z.ZodString;
}>, z.core.$strip>;
export type BusinessCallRequest = z.infer<typeof BusinessCallRequestSchema>;
export type CreateCallRequest = z.input<typeof CreateCallRequestSchema>;
export type UpdateCallRequest = z.input<typeof UpdateCallRequestSchema>;
/**
 * Call request filter options.
 * @interface CallRequestFilters
 */
export interface CallRequestFilters {
    /** Text search across phone numbers */
    search?: string;
    /** Filter by phone configuration ID */
    phoneConfigurationId?: string;
    /** Filter by destination phone number */
    to?: string;
    /** Filter by caller ID phone number */
    from?: string;
    /** Filter by call status */
    status?: CallRequestStatus;
    /** Filter by schedule type */
    scheduleType?: ScheduleType;
    /** Filter by agent configuration ID */
    agentConfigurationId?: string;
    /** Filter by instruction configuration ID */
    instructionConfigurationId?: string;
    /** Filter by linked conversation ID */
    serviceConversationConfigId?: string;
    /** Filter by date range (scheduledAt) */
    dateRange?: {
        start?: Date;
        end?: Date;
    };
}
