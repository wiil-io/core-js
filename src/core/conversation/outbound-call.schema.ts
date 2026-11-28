import { z } from "zod";
import { CallRequestStatus, ScheduleType } from "../type-definitions";
import { BaseModelSchema } from "../base.schema";
import { withoutUpdateDefaults } from "../utils/update-schema.utils";

/**
 * @fileoverview Outbound call request schema definitions.
 * @module conversation/outbound-call
 *
 * Outbound call requests represent scheduled or immediate AI-powered voice calls
 * to customers. Supports scheduling, retry logic, calling hours compliance, and
 * integration with agent configurations for AI behavior.
 */

// ============================================================================
// CALLING HOURS SCHEMA
// ============================================================================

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
export const CallingHoursSchema = z.object({
    startTime: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/).describe("Start time for permitted calling window in HH:MM 24-hour format (e.g., '09:00' for 9 AM). Calls before this time are queued until the window opens."),
    endTime: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/).describe("End time for permitted calling window in HH:MM 24-hour format (e.g., '17:00' for 5 PM). Calls after this time are queued until the next available window."),
    daysOfWeek: z.array(z.number().int().min(0).max(6)).default([1, 2, 3, 4, 5]).describe("Array of permitted days of week for calling (0=Sunday through 6=Saturday). Defaults to weekdays [1,2,3,4,5]. Use [0,1,2,3,4,5,6] for all days."),
});

export type CallingHours = z.infer<typeof CallingHoursSchema>;

// ============================================================================
// BUSINESS CALL REQUEST SCHEMA
// ============================================================================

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
export const BusinessCallRequestSchema = BaseModelSchema.safeExtend({
    phoneConfigurationId: z.string().nullable().optional().describe("Phone configuration ID for caller ID display and telephony routing settings (references PhoneConfiguration). One of phoneConfigurationId, from, or agentConfigurationId is required on create."),
    to: z.string().min(1, "Destination phone number is required").describe("Destination phone number in E.164 international format (e.g., '+12125551234'). Must be a valid, dialable phone number for outbound calling."),
    from: z.string().nullable().optional().describe("Caller ID phone number in E.164 format displayed to the recipient. Must be a verified number owned by the organization. One of phoneConfigurationId, from, or agentConfigurationId is required on create."),
    agentConfigurationId: z.string().nullable().optional().describe("Agent configuration ID defining AI behavior, persona, and capabilities for this call (references AgentConfiguration). When neither phoneConfigurationId nor from is given, the agent configuration's associated phone configuration places the call."),
    instructionConfigurationId: z.string().nullable().optional().describe("Optional instruction configuration ID to override agent defaults with call-specific behavioral guidelines and prompts (references InstructionConfiguration)."),
    maxDuration: z.number().optional().describe("Maximum call duration in seconds to prevent runaway calls. Call automatically terminates with graceful goodbye when limit is reached."),
    scheduleType: z.enum(ScheduleType).describe("Call timing strategy: 'immediate' executes ASAP within calling hours, 'scheduled' executes at scheduledAt timestamp, 'recurring' executes on callingHours schedule."),
    serviceConversationConfigId: z.string().nullable().optional().describe("Linked conversation record ID for tracking call outcomes, messages, and analytics (references ServiceConversationConfig). Created automatically when call connects."),

    // Time constraints
    timeZone: z.string().optional().describe("IANA timezone identifier for interpreting scheduledAt and callingHours (e.g., 'America/New_York', 'Europe/London'). Defaults to UTC if not specified."),
    scheduledAt: z.number().optional().describe("Unix timestamp in milliseconds for scheduled call execution. Required when scheduleType is 'scheduled'. Call executes at this time if within callingHours."),
    callingHours: CallingHoursSchema.nullable().optional().describe("Permitted calling window configuration restricting when calls can be placed. Ensures TCPA compliance and respects customer preferences. Calls outside window are queued."),

    // Retry configuration
    maxRetries: z.number().int().min(0).max(5).optional().describe("Maximum number of retry attempts if call fails due to no answer, busy signal, or technical error (0-5). Set to 0 to disable retries."),
    retryCount: z.number().int().min(0).max(5).default(0).describe("Number of retry attempts made so far for this call request. System-managed; not accepted on create or update."),
    retryDelayMinutes: z.number().int().positive().optional().describe("Delay in minutes between retry attempts. Provides spacing to increase likelihood of reaching the recipient on subsequent attempts."),

    // Status tracking
    status: z.enum(CallRequestStatus).default(CallRequestStatus.PENDING).describe("Current status of the call request lifecycle (pending, scheduled, in_progress, completed, failed, cancelled)."),

    // Extensibility
    metadata: z.record(z.string(), z.any()).optional().describe("Additional custom metadata as key-value pairs for campaign tracking, CRM integration, or application-specific data. Not processed by the platform."),
});

// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================

/**
 * Call request fields a client may supply: omits auto-generated fields and the
 * system-managed retry counter.
 */
const CallRequestInputSchema = BusinessCallRequestSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    retryCount: true,
});

/**
 * Schema for creating a new call request.
 *
 * Omits auto-generated fields and the system-managed retry counter, and requires at
 * least one caller source: `phoneConfigurationId`, `from`, or `agentConfigurationId`.
 */
export const CreateCallRequestSchema = CallRequestInputSchema.superRefine((data, ctx) => {
    if (!data.phoneConfigurationId && !data.from && !data.agentConfigurationId) {
        ctx.addIssue({
            code: "custom",
            path: ["phoneConfigurationId"],
            message: "One of phoneConfigurationId, from, or agentConfigurationId is required",
        });
    }
});

/**
 * Schema for updating an existing call request.
 * All fields optional except id (required).
 */
export const UpdateCallRequestSchema = withoutUpdateDefaults(CallRequestInputSchema.partial().safeExtend({
    id: z.string().describe("Unique identifier of the CallRequest to update"),
}));

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type BusinessCallRequest = z.infer<typeof BusinessCallRequestSchema>;
export type CreateCallRequest = z.input<typeof CreateCallRequestSchema>;
export type UpdateCallRequest = z.input<typeof UpdateCallRequestSchema>;

// ============================================================================
// QUERY OPTIONS
// ============================================================================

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
