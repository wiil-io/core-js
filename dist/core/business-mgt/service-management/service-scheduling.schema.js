"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServiceSchedulingConfigurationSchema = exports.SingleEventSchedulingSchema = exports.RecurringTimetableSchedulingSchema = exports.FlexibleAppointmentSchedulingSchema = exports.ServiceScheduleExceptionSchema = exports.SingleServiceEventScheduleEntrySchema = exports.RecurringServiceScheduleEntrySchema = void 0;
const zod_1 = __importDefault(require("zod"));
const business_service_config_schema_1 = require("./business-service-config.schema");
/**
 * @fileoverview Service scheduling configuration schema definitions.
 * @module business-mgt/service-scheduling
 *
 * Location-owned timetable and one-off event definitions for services whose
 * `schedulingMode` publishes occurrences instead of generating flexible appointment slots.
 * Dates and times are in the location's local timezone.
 */
// ============================================================================
// HELPER SCHEMAS
// ============================================================================
/** Local calendar date (YYYY-MM-DD). */
const ScheduleLocalDateSchema = zod_1.default
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must use YYYY-MM-DD format");
/** Local time of day in 24-hour HH:mm format. */
const ScheduleLocalTimeSchema = zod_1.default
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Time must use 24-hour HH:mm format");
/** Provider assignment shared by schedule entries and exceptions. */
const ServiceScheduleAssignmentSchema = zod_1.default.object({
    providerId: zod_1.default.string().nullable().optional().describe("ServicePerson assigned to this schedule entry"),
    serviceProviderId: zod_1.default.string().nullable().optional().describe("Service-provider assignment bound to this schedule entry"),
});
/** Fields shared by recurring and single-event schedule entries. */
const ServiceScheduleEntryBaseSchema = ServiceScheduleAssignmentSchema.safeExtend({
    id: zod_1.default.string().min(1).describe("Stable schedule entry identifier"),
    startTime: ScheduleLocalTimeSchema.describe("Occurrence start time in the location's local timezone"),
    durationMinutes: zod_1.default.number().int().positive().max(480).nullable().optional()
        .describe("Entry-specific duration; null uses the location or service duration"),
    capacity: zod_1.default.number().int().positive().nullable().optional()
        .describe("Entry-specific booking capacity; null uses the service capacity"),
});
/** A service-provider assignment needs the ServicePerson it belongs to. */
function requireProviderForAssignment(entry, ctx) {
    if (entry.serviceProviderId && !entry.providerId) {
        ctx.addIssue({
            code: "custom",
            path: ["providerId"],
            message: "providerId is required when serviceProviderId is set",
        });
    }
}
// ============================================================================
// SCHEDULE ENTRIES
// ============================================================================
/**
 * Recurring timetable entry.
 * @typedef {Object} RecurringServiceScheduleEntry
 * @property {string} id - Stable schedule entry identifier
 * @property {string} startTime - Local start time (HH:mm)
 * @property {number|null} [durationMinutes] - Entry-specific duration (max 480); null uses the location or service duration
 * @property {number|null} [capacity] - Entry-specific capacity; null uses the service capacity
 * @property {string|null} [providerId] - ServicePerson assigned to this entry
 * @property {string|null} [serviceProviderId] - Service-provider assignment bound to this entry (requires providerId)
 * @property {number[]} daysOfWeek - Recurring weekdays (0 = Sunday, 6 = Saturday), unique, at least one
 * @property {string|null} [effectiveFrom] - First local date (YYYY-MM-DD) on which the entry may occur
 * @property {string|null} [effectiveUntil] - Last local date (YYYY-MM-DD) on which the entry may occur
 */
exports.RecurringServiceScheduleEntrySchema = ServiceScheduleEntryBaseSchema.safeExtend({
    daysOfWeek: zod_1.default.array(zod_1.default.number().int().min(0).max(6)).min(1)
        .refine((days) => new Set(days).size === days.length, "daysOfWeek must not contain duplicates")
        .describe("Recurring weekdays where 0 is Sunday and 6 is Saturday"),
    effectiveFrom: ScheduleLocalDateSchema.nullable().optional().describe("First local date on which this entry may occur"),
    effectiveUntil: ScheduleLocalDateSchema.nullable().optional().describe("Last local date on which this entry may occur"),
}).superRefine((entry, ctx) => {
    requireProviderForAssignment(entry, ctx);
    if (entry.effectiveFrom && entry.effectiveUntil && entry.effectiveUntil < entry.effectiveFrom) {
        ctx.addIssue({
            code: "custom",
            path: ["effectiveUntil"],
            message: "effectiveUntil must be on or after effectiveFrom",
        });
    }
});
/**
 * One-off dated event entry.
 * @typedef {Object} SingleServiceEventScheduleEntry
 * @property {string} id - Stable schedule entry identifier
 * @property {string} startTime - Local start time (HH:mm)
 * @property {number|null} [durationMinutes] - Entry-specific duration (max 480)
 * @property {number|null} [capacity] - Entry-specific capacity
 * @property {string|null} [providerId] - ServicePerson assigned to this event
 * @property {string|null} [serviceProviderId] - Service-provider assignment bound to this event (requires providerId)
 * @property {string} localDate - Exact local date (YYYY-MM-DD) of the event
 * @property {boolean} isCancelled - Whether the event has been cancelled
 */
exports.SingleServiceEventScheduleEntrySchema = ServiceScheduleEntryBaseSchema.safeExtend({
    localDate: ScheduleLocalDateSchema.describe("Exact local date of this event"),
    isCancelled: zod_1.default.boolean().default(false).describe("Whether this single event has been cancelled"),
}).superRefine(requireProviderForAssignment);
/**
 * Date-specific cancellation or override of a recurring timetable entry.
 * Omitting providerId or serviceProviderId inherits the entry's value.
 * @typedef {Object} ServiceScheduleException
 * @property {string} scheduleEntryId - Schedule entry affected by this exception
 * @property {string} localDate - Exact local date (YYYY-MM-DD) affected
 * @property {boolean} isCancelled - Whether the occurrence is cancelled
 * @property {string|null} [startTimeOverride] - Replacement local start time (HH:mm); null inherits the entry
 * @property {number|null} [durationMinutesOverride] - Replacement duration in minutes (max 480); null inherits the entry
 * @property {number|null} [capacityOverride] - Replacement capacity; null inherits the entry
 * @property {string|null} [providerId] - Replacement ServicePerson for this occurrence
 * @property {string|null} [serviceProviderId] - Replacement service-provider assignment for this occurrence
 */
exports.ServiceScheduleExceptionSchema = ServiceScheduleAssignmentSchema.safeExtend({
    scheduleEntryId: zod_1.default.string().min(1).describe("Schedule entry affected by this exception"),
    localDate: ScheduleLocalDateSchema.describe("Exact local date affected by this exception"),
    isCancelled: zod_1.default.boolean().default(false).describe("Whether the occurrence is cancelled"),
    startTimeOverride: ScheduleLocalTimeSchema.nullable().optional().describe("Replacement local start time or null to inherit the entry"),
    durationMinutesOverride: zod_1.default.number().int().positive().max(480).nullable().optional()
        .describe("Replacement duration in minutes or null to inherit the entry"),
    capacityOverride: zod_1.default.number().int().positive().nullable().optional().describe("Replacement capacity or null to inherit the entry"),
});
// ============================================================================
// SCHEDULING CONFIGURATION
// ============================================================================
/**
 * Flexible appointment scheduling: slots come from provider and business availability.
 * @typedef {Object} FlexibleAppointmentScheduling
 * @property {"FLEXIBLE_APPOINTMENT"} mode - Scheduling mode discriminator
 */
exports.FlexibleAppointmentSchedulingSchema = zod_1.default.object({
    mode: zod_1.default.literal(business_service_config_schema_1.ServiceSchedulingMode.FLEXIBLE_APPOINTMENT).describe("Generate appointment slots from provider and business availability"),
});
/**
 * Recurring timetable scheduling. Entry IDs are unique; each exception references an existing
 * entry, and at most one exception exists per entry and local date.
 * @typedef {Object} RecurringTimetableScheduling
 * @property {"RECURRING_TIMETABLE"} mode - Scheduling mode discriminator
 * @property {RecurringServiceScheduleEntry[]} entries - Complete recurring timetable entry set (at least one)
 * @property {ServiceScheduleException[]} exceptions - Date-specific cancellations and overrides
 */
exports.RecurringTimetableSchedulingSchema = zod_1.default.object({
    mode: zod_1.default.literal(business_service_config_schema_1.ServiceSchedulingMode.RECURRING_TIMETABLE).describe("Publish repeating weekly service occurrences"),
    entries: zod_1.default.array(exports.RecurringServiceScheduleEntrySchema).min(1).describe("Complete recurring timetable entry set"),
    exceptions: zod_1.default.array(exports.ServiceScheduleExceptionSchema).default([]).describe("Date-specific cancellations and overrides"),
}).superRefine((schedule, ctx) => {
    const entryIds = new Set();
    schedule.entries.forEach((entry, index) => {
        if (entryIds.has(entry.id)) {
            ctx.addIssue({ code: "custom", path: ["entries", index, "id"], message: "Schedule entry IDs must be unique" });
        }
        entryIds.add(entry.id);
    });
    const exceptionKeys = new Set();
    schedule.exceptions.forEach((exception, index) => {
        const referencedEntry = schedule.entries.find((entry) => entry.id === exception.scheduleEntryId);
        if (!referencedEntry) {
            ctx.addIssue({
                code: "custom",
                path: ["exceptions", index, "scheduleEntryId"],
                message: "Exception must reference an existing schedule entry",
            });
        }
        const effectiveProviderId = Object.prototype.hasOwnProperty.call(exception, "providerId")
            ? exception.providerId
            : referencedEntry?.providerId;
        const effectiveServiceProviderId = Object.prototype.hasOwnProperty.call(exception, "serviceProviderId")
            ? exception.serviceProviderId
            : referencedEntry?.serviceProviderId;
        if (effectiveServiceProviderId && !effectiveProviderId) {
            ctx.addIssue({
                code: "custom",
                path: ["exceptions", index, "providerId"],
                message: "An effective providerId is required when serviceProviderId is set",
            });
        }
        const key = `${exception.scheduleEntryId}:${exception.localDate}`;
        if (exceptionKeys.has(key)) {
            ctx.addIssue({
                code: "custom",
                path: ["exceptions", index],
                message: "Only one exception is allowed per schedule entry and local date",
            });
        }
        exceptionKeys.add(key);
    });
});
/**
 * Single-event scheduling. Event IDs are unique.
 * @typedef {Object} SingleEventScheduling
 * @property {"SINGLE_EVENT"} mode - Scheduling mode discriminator
 * @property {SingleServiceEventScheduleEntry[]} events - Complete one-off event set (at least one)
 */
exports.SingleEventSchedulingSchema = zod_1.default.object({
    mode: zod_1.default.literal(business_service_config_schema_1.ServiceSchedulingMode.SINGLE_EVENT).describe("Publish explicitly dated one-off service occurrences"),
    events: zod_1.default.array(exports.SingleServiceEventScheduleEntrySchema).min(1).describe("Complete one-off event set"),
}).superRefine((schedule, ctx) => {
    const eventIds = new Set();
    schedule.events.forEach((event, index) => {
        if (eventIds.has(event.id)) {
            ctx.addIssue({ code: "custom", path: ["events", index, "id"], message: "Event IDs must be unique" });
        }
        eventIds.add(event.id);
    });
});
/**
 * Service scheduling configuration, discriminated by `mode`.
 * @typedef {FlexibleAppointmentScheduling|RecurringTimetableScheduling|SingleEventScheduling} ServiceSchedulingConfiguration
 */
exports.ServiceSchedulingConfigurationSchema = zod_1.default.discriminatedUnion("mode", [
    exports.FlexibleAppointmentSchedulingSchema,
    exports.RecurringTimetableSchedulingSchema,
    exports.SingleEventSchedulingSchema,
]);
