"use strict";
/**
 * @fileoverview Conversation type definitions and enumerations.
 *
 * Provides enumerations for conversation lifecycle management, event tracking,
 * communication channels, and outbound messaging status tracking across
 * telephony, email, and SMS channels.
 *
 * @module type-definitions/conversation
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.OutboundTemplateChannel = exports.SmsStatus = exports.EmailStatus = exports.ScheduleType = exports.CallRequestStatus = void 0;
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
var CallRequestStatus;
(function (CallRequestStatus) {
    /** Call request created, awaiting processing or scheduled time */
    CallRequestStatus["PENDING"] = "pending";
    /** Call scheduled for future execution within calling hours */
    CallRequestStatus["SCHEDULED"] = "scheduled";
    /** Call currently active with AI agent engaged */
    CallRequestStatus["IN_PROGRESS"] = "in_progress";
    /** Call successfully completed with conversation recorded */
    CallRequestStatus["COMPLETED"] = "completed";
    /** Call failed due to technical error, no answer, or busy signal */
    CallRequestStatus["FAILED"] = "failed";
    /** Call cancelled before execution by user or system */
    CallRequestStatus["CANCELLED"] = "cancelled";
})(CallRequestStatus || (exports.CallRequestStatus = CallRequestStatus = {}));
/**
 * Schedule type for outbound call timing configuration.
 *
 * Determines when and how outbound calls are executed relative
 * to the call request creation time.
 *
 * @see BusinessCallRequestSchema - Uses this for call scheduling
 */
var ScheduleType;
(function (ScheduleType) {
    /** Execute call as soon as possible within calling hours */
    ScheduleType["IMMEDIATE"] = "immediate";
    /** Execute call at specific scheduledAt timestamp */
    ScheduleType["SCHEDULED"] = "scheduled";
    /** Execute call on recurring schedule based on callingHours */
    ScheduleType["RECURRING"] = "recurring";
})(ScheduleType || (exports.ScheduleType = ScheduleType = {}));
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
var EmailStatus;
(function (EmailStatus) {
    /** Email request created, awaiting processing */
    EmailStatus["PENDING"] = "pending";
    /** Email scheduled for a future send time */
    EmailStatus["SCHEDULED"] = "scheduled";
    /** Email currently being processed for sending */
    EmailStatus["IN_PROGRESS"] = "in_progress";
    /** Email queued with the mail provider */
    EmailStatus["QUEUED"] = "queued";
    /** Email successfully submitted to mail provider */
    EmailStatus["SENT"] = "sent";
    /** Inbound email received */
    EmailStatus["RECEIVED"] = "received";
    /** Email confirmed delivered to recipient inbox */
    EmailStatus["DELIVERED"] = "delivered";
    /** Recipient opened the email */
    EmailStatus["OPENED"] = "opened";
    /** Recipient clicked a link in the email */
    EmailStatus["CLICKED"] = "clicked";
    /** Email bounced (hard or soft bounce from recipient server) */
    EmailStatus["BOUNCED"] = "bounced";
    /** Email failed to send due to technical error */
    EmailStatus["FAILED"] = "failed";
    /** Recipient marked email as spam (complaint received) */
    EmailStatus["COMPLAINED"] = "complained";
    /** Email cancelled before sending */
    EmailStatus["CANCELLED"] = "cancelled";
})(EmailStatus || (exports.EmailStatus = EmailStatus = {}));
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
var SmsStatus;
(function (SmsStatus) {
    /** SMS request created, awaiting sending */
    SmsStatus["QUEUED"] = "queued";
    /** SMS successfully submitted to carrier */
    SmsStatus["SENT"] = "sent";
    /** SMS confirmed delivered to recipient device */
    SmsStatus["DELIVERED"] = "delivered";
    /** SMS failed to send due to technical error */
    SmsStatus["FAILED"] = "failed";
    /** SMS could not be delivered (invalid number, blocked, etc.) */
    SmsStatus["UNDELIVERED"] = "undelivered";
})(SmsStatus || (exports.SmsStatus = SmsStatus = {}));
/**
 * Outbound template channel types.
 *
 * Identifies the communication channel for outbound message templates.
 *
 * @see OutboundTemplateSchema - Uses this for channel identification
 */
var OutboundTemplateChannel;
(function (OutboundTemplateChannel) {
    /** Email template */
    OutboundTemplateChannel["EMAIL"] = "EMAIL";
    /** SMS text template */
    OutboundTemplateChannel["SMS"] = "SMS";
    /** WhatsApp message template */
    OutboundTemplateChannel["WHATSAPP"] = "WHATSAPP";
})(OutboundTemplateChannel || (exports.OutboundTemplateChannel = OutboundTemplateChannel = {}));
