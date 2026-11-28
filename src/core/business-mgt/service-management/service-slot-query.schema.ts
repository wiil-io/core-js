import z from "zod";
import { AppointmentPricingSchema } from "./service-appointment.schema";

/**
 * @fileoverview Service Slot Query schemas for availability lookups.
 * @module business-mgt/service-slot-query
 *
 * Request/response schemas for querying available appointment slots.
 * These are transient query objects, not persisted database models.
 */

// ============================================================================
// HELPER SCHEMAS
// ============================================================================

/**
 * Local date format schema (YYYY-MM-DD).
 */
export const LocalDateSchema = z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "localDate must be YYYY-MM-DD");

/**
 * Timezone identifier schema.
 */
export const TimezoneSchema = z.string().min(1);

/**
 * Time of day value schema (h:mm AM/PM format).
 */
export const TimeOfDayValueSchema = z
    .string()
    .regex(/^(0?[1-9]|1[0-2]):[0-5]\d\s?(AM|PM)$/i, "startTimeOfDay must be h:mm AM/PM");

// ============================================================================
// REQUEST SCHEMA
// ============================================================================

/**
 * Service slot query request schema.
 * Used to request available appointment slots for a service.
 *
 * Duration, buffers, capacity, and price are resolved by the platform from the
 * service, location, and provider configuration; they are not request parameters.
 *
 * @typedef {Object} ServiceSlotQueryRequest
 * @property {string} serviceId - Service ID to query slots for
 * @property {string} localDate - Business local date (YYYY-MM-DD)
 * @property {string|null} [timezone] - Business timezone for local-date conversion
 * @property {string|null} [locationId] - Optional location filter
 * @property {string|null} [providerId] - Optional provider (ServicePerson) filter
 * @property {string|null} [serviceProviderId] - Optional service-provider assignment used for overrides
 * @property {number} maxResults - Maximum slots to return
 */
export const ServiceSlotQueryRequestSchema = z.object({
    serviceId: z.string().describe("Service ID"),
    localDate: LocalDateSchema.describe("Business local date for slot generation"),
    timezone: TimezoneSchema.nullable().optional().describe("Business timezone for local-date conversion; omitted uses the location or business timezone"),
    locationId: z.string().nullable().optional().describe("Optional location filter"),
    providerId: z.string().nullable().optional().describe("Optional ServicePerson ID used for provider schedules and time off"),
    serviceProviderId: z.string().nullable().optional().describe("Optional service-provider assignment used for price and duration overrides"),
    maxResults: z.number().int().positive().max(1000).default(10).describe("Maximum number of slots returned"),
});

// ============================================================================
// CANDIDATE SLOT SCHEMA
// ============================================================================

/**
 * Service candidate slot schema.
 * Represents an available time slot for booking.
 *
 * Minute-of-day values are relative to the requested local date; a slot that
 * runs past midnight carries a 1440-minute offset for the next day.
 *
 * @typedef {Object} ServiceCandidateSlot
 * @property {string|null} [scheduleEntryId] - Timetable or event entry represented by this slot
 * @property {string|null} [occurrenceKey] - Identity of this exact scheduled occurrence
 * @property {number|null} [capacity] - Maximum bookings for this exact occurrence
 * @property {string|null} [providerId] - Provider that can serve this slot
 * @property {string|null} [serviceProviderId] - Optional service-provider assignment ID
 * @property {string|null} [assignedUserAccountId] - User account used for external calendar operations
 * @property {string|null} [locationId] - Resolved business location
 * @property {string} startTimeOfDay - Local start time (h:mm AM/PM)
 * @property {number} startMinuteOfDay - Local start minute relative to the requested date (0-2879)
 * @property {number} endMinuteOfDay - Local end minute relative to the requested date (1-2880)
 * @property {number} startTimeUtcSec - Slot start UTC timestamp in seconds
 * @property {number} endTimeUtcSec - Slot end UTC timestamp in seconds
 * @property {number} durationMinutes - Effective appointment duration in minutes
 * @property {number|null} [priceQuote] - Effective appointment total including configured SERVICE tax, before customer-specific membership benefits
 * @property {AppointmentPricing} [pricing] - Server-calculated appointment price and SERVICE tax breakdown
 */
export const ServiceCandidateSlotSchema = z.object({
    scheduleEntryId: z.string().nullable().optional().describe("Stable timetable or event entry represented by this slot"),
    occurrenceKey: z.string().nullable().optional().describe("Deterministic identity of this exact scheduled occurrence"),
    capacity: z.number().int().positive().nullable().optional().describe("Maximum bookings for this exact occurrence"),
    providerId: z.string().nullable().optional().describe("ServicePerson ID bound to this slot, or the organization ID used as the private scheduling scope for a flexible solo-business appointment"),
    serviceProviderId: z.string().nullable().optional().describe("Optional service-provider assignment ID"),
    assignedUserAccountId: z.string().nullable().optional().describe("Optional platform user account used for external calendar operations"),
    locationId: z.string().nullable().optional().describe("Resolved business location when the caller supplied location scope"),
    startTimeOfDay: TimeOfDayValueSchema.describe("Local start time in h:mm AM/PM format"),
    startMinuteOfDay: z.number().int().min(0).max(2879).describe("Local start minute relative to the requested date; overnight next-day values include a 1440-minute offset"),
    endMinuteOfDay: z.number().int().min(1).max(2880).describe("Local end minute relative to the requested date; overnight next-day values include a 1440-minute offset"),
    startTimeUtcSec: z.number().describe("Slot start UTC timestamp in seconds"),
    endTimeUtcSec: z.number().describe("Slot end UTC timestamp in seconds"),
    durationMinutes: z.number().int().positive().describe("Effective appointment duration in minutes"),
    priceQuote: z.number().nonnegative().nullable().optional().describe("Effective appointment total including configured SERVICE tax, before customer-specific membership benefits"),
    pricing: AppointmentPricingSchema.optional().describe("Server-calculated appointment price and SERVICE tax breakdown; non-fixed prices remain estimates"),
}).superRefine((slot, ctx) => {
    if (slot.endMinuteOfDay <= slot.startMinuteOfDay) {
        ctx.addIssue({
            code: "custom",
            path: ["endMinuteOfDay"],
            message: "endMinuteOfDay must be greater than startMinuteOfDay",
        });
    }

    if (slot.endTimeUtcSec <= slot.startTimeUtcSec) {
        ctx.addIssue({
            code: "custom",
            path: ["endTimeUtcSec"],
            message: "endTimeUtcSec must be greater than startTimeUtcSec",
        });
    }
});

// ============================================================================
// RESPONSE SCHEMA
// ============================================================================

/**
 * Service slot query response schema.
 * Contains available slots for the requested date.
 *
 * @typedef {Object} ServiceSlotQueryResponse
 * @property {string} localDate - The queried local date
 * @property {string} timezone - Timezone used for the response
 * @property {number} generatedAt - Generation timestamp (UTC seconds)
 * @property {string} availabilityId - Correlation ID for this availability result
 * @property {Array} slots - Available candidate slots
 */
export const ServiceSlotQueryResponseSchema = z.object({
    localDate: LocalDateSchema.describe("The queried local date"),
    timezone: TimezoneSchema.describe("Timezone identifier used for slot times"),
    generatedAt: z.number().int().positive().describe("Generation timestamp in UTC seconds"),
    availabilityId: z.string().describe("Correlation ID for this authoritative availability result"),
    slots: z.array(ServiceCandidateSlotSchema).describe("Available candidate slots for the requested local date"),
});

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type LocalDate = z.infer<typeof LocalDateSchema>;
export type Timezone = z.infer<typeof TimezoneSchema>;
export type TimeOfDayValue = z.infer<typeof TimeOfDayValueSchema>;
export type ServiceSlotQueryRequest = z.infer<typeof ServiceSlotQueryRequestSchema>;
export type ServiceCandidateSlot = z.infer<typeof ServiceCandidateSlotSchema>;
export type ServiceSlotQueryResponse = z.infer<typeof ServiceSlotQueryResponseSchema>;
