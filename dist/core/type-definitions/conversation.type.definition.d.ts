/**
 * @fileoverview Conversation type definitions and enumerations.
 *
 * Provides enumerations for conversation lifecycle management, event tracking,
 * communication channels, and outbound messaging status tracking across
 * telephony, email, and SMS channels.
 *
 * @module type-definitions/conversation
 */
/**
 * Call request status for outbound call lifecycle tracking.
 *
 * Tracks the progression of an outbound call request from creation
 * through execution and completion.
 *
 * @remarks
 * **Status Lifecycle:**
 * ```
 * PENDING → SCHEDULED → IN_PROGRESS → COMPLETED
 *                    ↘ FAILED
 *        ↘ CANCELLED
 * ```
 *
 * @see BusinessCallRequestSchema - Uses this for call tracking
 */
export declare enum CallRequestStatus {
    /** Call request created, awaiting processing or scheduled time */
    PENDING = "pending",
    /** Call scheduled for future execution within calling hours */
    SCHEDULED = "scheduled",
    /** Call currently active with AI agent engaged */
    IN_PROGRESS = "in_progress",
    /** Call successfully completed with conversation recorded */
    COMPLETED = "completed",
    /** Call failed due to technical error, no answer, or busy signal */
    FAILED = "failed",
    /** Call cancelled before execution by user or system */
    CANCELLED = "cancelled"
}
/**
 * Schedule type for outbound call timing configuration.
 *
 * Determines when and how outbound calls are executed relative
 * to the call request creation time.
 *
 * @see BusinessCallRequestSchema - Uses this for call scheduling
 */
export declare enum ScheduleType {
    /** Execute call as soon as possible within calling hours */
    IMMEDIATE = "immediate",
    /** Execute call at specific scheduledAt timestamp */
    SCHEDULED = "scheduled",
    /** Execute call on recurring schedule based on callingHours */
    RECURRING = "recurring"
}
/**
 * Email delivery status for tracking email lifecycle.
 *
 * Tracks the progression of an outbound email from queue through
 * delivery or failure, updated by provider webhooks.
 *
 * @remarks
 * **Status Lifecycle:**
 * ```
 * PENDING → SCHEDULED → IN_PROGRESS → QUEUED → SENT → DELIVERED → OPENED → CLICKED
 *                                                  ↘ BOUNCED
 *                                                  ↘ COMPLAINED
 *                                          ↘ FAILED
 *         ↘ CANCELLED
 * ```
 * RECEIVED marks an inbound email.
 *
 * @see EmailRequestSchema - Uses this for delivery tracking
 */
export declare enum EmailStatus {
    /** Email request created, awaiting processing */
    PENDING = "pending",
    /** Email scheduled for a future send time */
    SCHEDULED = "scheduled",
    /** Email currently being processed for sending */
    IN_PROGRESS = "in_progress",
    /** Email queued with the mail provider */
    QUEUED = "queued",
    /** Email successfully submitted to mail provider */
    SENT = "sent",
    /** Inbound email received */
    RECEIVED = "received",
    /** Email confirmed delivered to recipient inbox */
    DELIVERED = "delivered",
    /** Recipient opened the email */
    OPENED = "opened",
    /** Recipient clicked a link in the email */
    CLICKED = "clicked",
    /** Email bounced (hard or soft bounce from recipient server) */
    BOUNCED = "bounced",
    /** Email failed to send due to technical error */
    FAILED = "failed",
    /** Recipient marked email as spam (complaint received) */
    COMPLAINED = "complained",
    /** Email cancelled before sending */
    CANCELLED = "cancelled"
}
/**
 * SMS delivery status for tracking message lifecycle.
 *
 * Tracks the progression of an outbound SMS from queue through
 * delivery or failure, updated by carrier delivery reports.
 *
 * @remarks
 * **Status Lifecycle:**
 * ```
 * QUEUED → SENT → DELIVERED
 *              ↘ UNDELIVERED
 *       ↘ FAILED
 * ```
 *
 * @see SmsRequestSchema - Uses this for delivery tracking
 */
export declare enum SmsStatus {
    /** SMS request created, awaiting sending */
    QUEUED = "queued",
    /** SMS successfully submitted to carrier */
    SENT = "sent",
    /** SMS confirmed delivered to recipient device */
    DELIVERED = "delivered",
    /** SMS failed to send due to technical error */
    FAILED = "failed",
    /** SMS could not be delivered (invalid number, blocked, etc.) */
    UNDELIVERED = "undelivered"
}
/**
 * Outbound template channel types.
 *
 * Identifies the communication channel for outbound message templates.
 *
 * @see OutboundTemplateSchema - Uses this for channel identification
 */
export declare enum OutboundTemplateChannel {
    /** Email template */
    EMAIL = "EMAIL",
    /** SMS text template */
    SMS = "SMS",
    /** WhatsApp message template */
    WHATSAPP = "WHATSAPP"
}
