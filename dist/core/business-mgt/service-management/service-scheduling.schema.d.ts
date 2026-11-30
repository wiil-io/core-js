import z from "zod";
import { ServiceSchedulingMode } from "./business-service-config.schema";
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
export declare const RecurringServiceScheduleEntrySchema: z.ZodObject<{
    providerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    serviceProviderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    id: z.ZodString;
    startTime: z.ZodString;
    durationMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    capacity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    daysOfWeek: z.ZodArray<z.ZodNumber>;
    effectiveFrom: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    effectiveUntil: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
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
export declare const SingleServiceEventScheduleEntrySchema: z.ZodObject<{
    providerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    serviceProviderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    id: z.ZodString;
    startTime: z.ZodString;
    durationMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    capacity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    localDate: z.ZodString;
    isCancelled: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>;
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
export declare const ServiceScheduleExceptionSchema: z.ZodObject<{
    providerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    serviceProviderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    scheduleEntryId: z.ZodString;
    localDate: z.ZodString;
    isCancelled: z.ZodDefault<z.ZodBoolean>;
    startTimeOverride: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    durationMinutesOverride: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    capacityOverride: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, z.core.$strip>;
/**
 * Flexible appointment scheduling: slots come from provider and business availability.
 * @typedef {Object} FlexibleAppointmentScheduling
 * @property {"FLEXIBLE_APPOINTMENT"} mode - Scheduling mode discriminator
 */
export declare const FlexibleAppointmentSchedulingSchema: z.ZodObject<{
    mode: z.ZodLiteral<ServiceSchedulingMode.FLEXIBLE_APPOINTMENT>;
}, z.core.$strip>;
/**
 * Recurring timetable scheduling. Entry IDs are unique; each exception references an existing
 * entry, and at most one exception exists per entry and local date.
 * @typedef {Object} RecurringTimetableScheduling
 * @property {"RECURRING_TIMETABLE"} mode - Scheduling mode discriminator
 * @property {RecurringServiceScheduleEntry[]} entries - Complete recurring timetable entry set (at least one)
 * @property {ServiceScheduleException[]} exceptions - Date-specific cancellations and overrides
 */
export declare const RecurringTimetableSchedulingSchema: z.ZodObject<{
    mode: z.ZodLiteral<ServiceSchedulingMode.RECURRING_TIMETABLE>;
    entries: z.ZodArray<z.ZodObject<{
        providerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        serviceProviderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        id: z.ZodString;
        startTime: z.ZodString;
        durationMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        capacity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        daysOfWeek: z.ZodArray<z.ZodNumber>;
        effectiveFrom: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        effectiveUntil: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>;
    exceptions: z.ZodDefault<z.ZodArray<z.ZodObject<{
        providerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        serviceProviderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        scheduleEntryId: z.ZodString;
        localDate: z.ZodString;
        isCancelled: z.ZodDefault<z.ZodBoolean>;
        startTimeOverride: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        durationMinutesOverride: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        capacityOverride: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Single-event scheduling. Event IDs are unique.
 * @typedef {Object} SingleEventScheduling
 * @property {"SINGLE_EVENT"} mode - Scheduling mode discriminator
 * @property {SingleServiceEventScheduleEntry[]} events - Complete one-off event set (at least one)
 */
export declare const SingleEventSchedulingSchema: z.ZodObject<{
    mode: z.ZodLiteral<ServiceSchedulingMode.SINGLE_EVENT>;
    events: z.ZodArray<z.ZodObject<{
        providerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        serviceProviderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        id: z.ZodString;
        startTime: z.ZodString;
        durationMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        capacity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        localDate: z.ZodString;
        isCancelled: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
}, z.core.$strip>;
/**
 * Service scheduling configuration, discriminated by `mode`.
 * @typedef {FlexibleAppointmentScheduling|RecurringTimetableScheduling|SingleEventScheduling} ServiceSchedulingConfiguration
 */
export declare const ServiceSchedulingConfigurationSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    mode: z.ZodLiteral<ServiceSchedulingMode.FLEXIBLE_APPOINTMENT>;
}, z.core.$strip>, z.ZodObject<{
    mode: z.ZodLiteral<ServiceSchedulingMode.RECURRING_TIMETABLE>;
    entries: z.ZodArray<z.ZodObject<{
        providerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        serviceProviderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        id: z.ZodString;
        startTime: z.ZodString;
        durationMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        capacity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        daysOfWeek: z.ZodArray<z.ZodNumber>;
        effectiveFrom: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        effectiveUntil: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>;
    exceptions: z.ZodDefault<z.ZodArray<z.ZodObject<{
        providerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        serviceProviderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        scheduleEntryId: z.ZodString;
        localDate: z.ZodString;
        isCancelled: z.ZodDefault<z.ZodBoolean>;
        startTimeOverride: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        durationMinutesOverride: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        capacityOverride: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>;
}, z.core.$strip>, z.ZodObject<{
    mode: z.ZodLiteral<ServiceSchedulingMode.SINGLE_EVENT>;
    events: z.ZodArray<z.ZodObject<{
        providerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        serviceProviderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        id: z.ZodString;
        startTime: z.ZodString;
        durationMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        capacity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        localDate: z.ZodString;
        isCancelled: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
}, z.core.$strip>], "mode">;
export type RecurringServiceScheduleEntry = z.infer<typeof RecurringServiceScheduleEntrySchema>;
export type SingleServiceEventScheduleEntry = z.infer<typeof SingleServiceEventScheduleEntrySchema>;
export type ServiceScheduleException = z.infer<typeof ServiceScheduleExceptionSchema>;
export type FlexibleAppointmentScheduling = z.infer<typeof FlexibleAppointmentSchedulingSchema>;
export type RecurringTimetableScheduling = z.infer<typeof RecurringTimetableSchedulingSchema>;
export type SingleEventScheduling = z.infer<typeof SingleEventSchedulingSchema>;
export type ServiceSchedulingConfiguration = z.infer<typeof ServiceSchedulingConfigurationSchema>;
