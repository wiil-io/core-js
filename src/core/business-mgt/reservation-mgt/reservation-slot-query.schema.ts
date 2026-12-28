import { z } from "zod";
import { ResourceType } from "../../type-definitions";
import { DiscountRuleSchema } from "../discount-rule.schema";
import { RoomRatePerNightSchema, RoomStayPriceChoiceSchema } from "./reservation-room.schema";

/**
 * @fileoverview Reservation slot query request and response schemas.
 * @module business-mgt/reservation-mgt/slot-query
 */

// ============================================================================
// SCALAR SCHEMAS
// ============================================================================

/**
 * Reservation local date schema.
 * Validates business-local dates in YYYY-MM-DD format.
 *
 * @typedef {string} ReservationLocalDate
 */
export const ReservationLocalDateSchema = z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "localDate must be YYYY-MM-DD");

/**
 * Reservation time-of-day value schema.
 * Validates human-readable 12-hour local times such as "9:30 AM".
 *
 * @typedef {string} ReservationTimeOfDayValue
 */
export const ReservationTimeOfDayValueSchema = z
    .string()
    .regex(/^(0?[1-9]|1[0-2]):[0-5]\d\s?(AM|PM)$/i, "startTimeOfDay must be h:mm AM/PM");

const ReservationSlotQueryRequestBaseSchema = z.object({
    locationId: z.string().nullable().optional().describe("Optional business location ID used to scope slot generation."),
    resourceId: z.string().nullable().optional().describe("Optional resource or category ID used to scope slot generation."),
    localDate: ReservationLocalDateSchema.describe("Business-local date to generate slots for."),
    maxResults: z.number().int().positive().max(1000).default(20).describe("Maximum number of slots returned by the query."),
});

// ============================================================================
// REQUEST SCHEMAS
// ============================================================================

/**
 * Table reservation slot query request schema.
 * Requests candidate table reservation slots for a business-local date.
 *
 * @typedef {Object} TableReservationSlotQueryRequest
 * @property {ResourceType} resourceType - Table resource type discriminator
 * @property {string} [locationId] - Business location used to scope slot generation
 * @property {string} [resourceId] - Resource or category used to scope slot generation
 * @property {string} localDate - Business-local date to generate slots for
 * @property {number} maxResults - Maximum number of slots returned
 * @property {number} partySize - Number of guests in the party
 * @property {string} [floorPlanId] - Floor plan used to scope table slots
 * @property {string} [floorPlanSectionId] - Preferred floor plan section
 */
export const TableReservationSlotQueryRequestSchema = ReservationSlotQueryRequestBaseSchema.extend({
    resourceType: z.literal(ResourceType.TABLE),
    partySize: z.number().int().positive().describe("Number of guests in the table reservation party."),
    floorPlanId: z.string().nullable().optional().describe("Optional floor plan ID used to scope table slot generation."),
    floorPlanSectionId: z.string().nullable().optional().describe("Optional floor plan section ID used as a table preference."),
});

/**
 * Room reservation slot query request schema.
 * Requests candidate room stay slots for a business-local check-in date. To price a change of a booked stay
 * before saving it, name the stay in `excludeReservationId`; `nightlyRate` and `discountRuleId` are accepted
 * only with it.
 *
 * @typedef {Object} RoomReservationSlotQueryRequest
 * @property {ResourceType} resourceType - Room resource type discriminator
 * @property {string} [locationId] - Business location used to scope slot generation
 * @property {string} [resourceId] - Resource or category used to scope slot generation
 * @property {string} localDate - Business-local check-in date
 * @property {number} maxResults - Maximum number of slots returned
 * @property {number} nights - Requested stay length in nights
 * @property {number} [occupancy] - Requested room occupancy
 * @property {string|null} [excludeReservationId] - Room reservation being changed
 * @property {number} [nightlyRate] - Rate each night of the changed stay costs, before discount and tax
 * @property {string|null} [discountRuleId] - Discount rule for the changed stay; null for no discount
 */
export const RoomReservationSlotQueryRequestSchema = ReservationSlotQueryRequestBaseSchema.extend({
    resourceType: z.literal(ResourceType.ROOM),
    nights: z.number().int().positive().default(1).describe("Requested stay length in nights."),
    occupancy: z.number().int().positive().nullable().optional().describe("Requested room occupancy."),
    excludeReservationId: z.string().nullable().optional().describe("The room reservation being changed: it and its room are left out of the count, its own check-in date is accepted once passed, and its room type's price is what saving the change charges."),
    ...RoomStayPriceChoiceSchema.shape,
}).refine((query) => query.excludeReservationId != null || (query.nightlyRate === undefined && query.discountRuleId === undefined), {
    path: ["excludeReservationId"],
    message: "nightlyRate and discountRuleId price a change of a booked stay, so excludeReservationId is required",
});

/**
 * Rental reservation slot query request schema.
 * Requests candidate rental slots for one rental resource. The return time is calculated from
 * the resource's pricing: give `durationMinutes` for hourly pricing or `pricingOptionId` for
 * fixed-option pricing — exactly one of the two.
 *
 * @typedef {Object} RentalReservationSlotQueryRequest
 * @property {ResourceType} resourceType - Rental resource type discriminator
 * @property {string} [locationId] - Business location used to scope slot generation
 * @property {string} resourceId - Rental resource to generate slots for
 * @property {string} localDate - Business-local pickup date
 * @property {number} maxResults - Maximum number of slots returned
 * @property {number} [durationMinutes] - Requested duration for hourly rental pricing
 * @property {string} [pricingOptionId] - Selected option for fixed rental pricing
 */
export const RentalReservationSlotQueryRequestSchema = ReservationSlotQueryRequestBaseSchema.extend({
    resourceType: z.literal(ResourceType.RENTAL),
    resourceId: z.string().describe("Rental resource ID to generate slots for."),
    durationMinutes: z.number().int().positive().nullable().optional().describe("Requested rental duration in minutes for hourly (rentalHourly) pricing. Provide exactly one of durationMinutes or pricingOptionId."),
    pricingOptionId: z.string().nullable().optional().describe("Selected option ID for fixed-option (rentalFixed) pricing. Provide exactly one of durationMinutes or pricingOptionId."),
}).superRefine((data, ctx) => {
    const hasDuration = data.durationMinutes != null;
    const hasPricingOption = data.pricingOptionId != null;

    if (hasDuration === hasPricingOption) {
        ctx.addIssue({
            code: "custom",
            path: hasDuration ? ["pricingOptionId"] : ["durationMinutes"],
            message: "Provide exactly one of durationMinutes for hourly pricing or pricingOptionId for fixed pricing",
        });
    }
});

// ============================================================================
// CANDIDATE SLOT SCHEMAS
// ============================================================================

/**
 * Reservation candidate slot schema.
 * Shared time-of-day window model for table availability candidates.
 *
 * @typedef {Object} ReservationCandidateSlot
 * @property {string} resourceId - Resource category or type ID
 * @property {string} startTimeOfDay - Local start time
 * @property {number} startMinuteOfDay - Local start minute of day
 * @property {number} endMinuteOfDay - Local end minute of day
 * @property {number} startTimeUtcSec - Slot start timestamp in UTC seconds
 * @property {number} endTimeUtcSec - Slot end timestamp in UTC seconds
 * @property {boolean} isAvailable - Whether the slot can be booked
 * @property {number} [capacityRemaining] - Remaining capacity for the slot
 * @property {number} [priceQuote] - Quoted price before final checkout
 */
export const ReservationCandidateSlotSchema = z.object({
    resourceId: z.string().describe("Resource category or type ID represented by this candidate slot."),
    startTimeOfDay: ReservationTimeOfDayValueSchema.describe("Local start time in h:mm AM/PM format."),
    startMinuteOfDay: z.number().int().min(0).max(1439).describe("Local start minute within the business day."),
    endMinuteOfDay: z.number().int().min(1).max(1440).describe("Local end minute within the business day."),
    startTimeUtcSec: z.number().describe("Slot start timestamp in UTC seconds."),
    endTimeUtcSec: z.number().describe("Slot end timestamp in UTC seconds."),
    isAvailable: z.boolean().default(true).describe("Whether this slot can currently be booked."),
    capacityRemaining: z.number().int().nonnegative().nullable().optional().describe("Optional remaining capacity for capacity-based reservation modes."),
    priceQuote: z.number().nonnegative().nullable().optional().describe("Optional quoted price for the slot before final checkout."),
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

/**
 * Room candidate slot schema.
 * Date-range model for room availability candidates measured in nights.
 *
 * @typedef {Object} RoomCandidateSlot
 * @property {string} resourceId - Room resource or category ID
 * @property {string} checkInDate - Check-in date
 * @property {string} checkOutDate - Check-out date
 * @property {number} nights - Number of nights
 * @property {number} [occupancy] - Maximum guests supported
 * @property {number} roomsAvailable - Rooms still bookable
 * @property {RoomRatePerNight[]} ratePerNight - Per-date nightly rates
 * @property {number} totalWithTax - Total including tax
 * @property {boolean} isAvailable - Whether the slot can be booked
 */
export const RoomCandidateSlotSchema = z.object({
    resourceId: z.string().describe("Room type or category ID represented by this candidate slot."),
    checkInDate: ReservationLocalDateSchema.describe("Check-in date in YYYY-MM-DD format."),
    checkOutDate: ReservationLocalDateSchema.describe("Check-out date in YYYY-MM-DD format."),
    nights: z.number().int().positive().describe("Number of nights in the candidate stay."),
    occupancy: z.number().int().positive().nullable().optional().describe("Maximum guests supported by this room type."),
    roomsAvailable: z.number().int().nonnegative().describe("Number of rooms still bookable for the requested dates."),
    ratePerNight: z.array(RoomRatePerNightSchema).default([]).describe("Per-date nightly rates used to quote this stay."),
    totalWithTax: z.number().nonnegative().describe("Pre-computed total including tax."),
    isAvailable: z.boolean().default(true).describe("Whether this room slot can currently be booked."),
}).superRefine((slot, ctx) => {
    if (slot.checkOutDate <= slot.checkInDate) {
        ctx.addIssue({
            code: "custom",
            path: ["checkOutDate"],
            message: "checkOutDate must be after checkInDate",
        });
    }
});

/**
 * Rental candidate slot schema.
 * Hybrid model supporting both intra-day time windows and multi-day date ranges.
 *
 * @typedef {Object} RentalCandidateSlot
 * @property {string} resourceId - Rental resource or category ID
 * @property {string} pickupDate - Pickup date
 * @property {string} returnDate - Return date
 * @property {string} [pickupTimeOfDay] - Pickup time for intra-day rentals
 * @property {string} [returnTimeOfDay] - Return time for intra-day rentals
 * @property {number} durationMinutes - Authoritative rental duration in minutes
 * @property {number} startTimeUtcSec - Pickup timestamp in UTC seconds
 * @property {number} endTimeUtcSec - Return timestamp in UTC seconds
 * @property {number} unitsAvailable - Units still available
 * @property {number} totalWithTax - Total including tax
 * @property {number} priceQuote - Backend-calculated price before tax
 * @property {boolean} isAvailable - Whether the slot can be booked
 */
export const RentalCandidateSlotSchema = z.object({
    resourceId: z.string().describe("Rental resource type or category ID represented by this candidate slot."),
    pickupDate: ReservationLocalDateSchema.describe("Pickup date in YYYY-MM-DD format."),
    returnDate: ReservationLocalDateSchema.describe("Return date in YYYY-MM-DD format. Same as pickupDate for intra-day rentals."),
    pickupTimeOfDay: ReservationTimeOfDayValueSchema.nullable().optional().describe("Pickup time of day for intra-day rentals."),
    returnTimeOfDay: ReservationTimeOfDayValueSchema.nullable().optional().describe("Return time of day for intra-day rentals."),
    durationMinutes: z.number().int().positive().describe("Authoritative rental duration in minutes."),
    startTimeUtcSec: z.number().describe("Pickup timestamp in UTC seconds."),
    endTimeUtcSec: z.number().describe("Return timestamp in UTC seconds."),
    unitsAvailable: z.number().int().nonnegative().describe("Number of rental units still available for the requested period."),
    totalWithTax: z.number().nonnegative().describe("Pre-computed total including tax."),
    priceQuote: z.number().nonnegative().describe("Backend-calculated quoted price before tax."),
    isAvailable: z.boolean().default(true).describe("Whether this rental slot can currently be booked."),
}).superRefine((slot, ctx) => {
    if (slot.returnDate < slot.pickupDate) {
        ctx.addIssue({
            code: "custom",
            path: ["returnDate"],
            message: "returnDate must be on or after pickupDate",
        });
    }
    if (slot.endTimeUtcSec <= slot.startTimeUtcSec) {
        ctx.addIssue({
            code: "custom",
            path: ["endTimeUtcSec"],
            message: "endTimeUtcSec must be greater than startTimeUtcSec",
        });
    }
    const hasPickupTime = slot.pickupTimeOfDay != null;
    const hasReturnTime = slot.returnTimeOfDay != null;
    if (hasPickupTime !== hasReturnTime) {
        ctx.addIssue({
            code: "custom",
            path: ["returnTimeOfDay"],
            message: "pickupTimeOfDay and returnTimeOfDay must both be present or both absent",
        });
    }
});

// ============================================================================
// RESPONSE SCHEMAS
// ============================================================================

/**
 * Table reservation slot query response schema.
 * Returns generated table slot candidates for the requested date.
 *
 * @typedef {Object} TableReservationSlotQueryResponse
 * @property {ResourceType} resourceType - Table resource type discriminator
 * @property {string} localDate - Requested business-local date
 * @property {number} generatedAt - Generation timestamp in UTC seconds
 * @property {ReservationCandidateSlot[]} slots - Candidate table slots
 */
export const TableReservationSlotQueryResponseSchema = z.object({
    resourceType: z.literal(ResourceType.TABLE),
    localDate: ReservationLocalDateSchema,
    generatedAt: z.number().describe("Generation timestamp in UTC seconds."),
    slots: z.array(ReservationCandidateSlotSchema).describe("Available candidate table slots."),
});

/**
 * Room stay discount option schema.
 * A discount rule a booked stay qualifies for.
 *
 * @typedef {Object} RoomStayDiscountOption
 * @property {string} id - Discount rule ID
 * @property {string} name - Discount display name
 * @property {DiscountType} type - Discount type (percentage, fixed)
 * @property {number} value - Discount value (percentage or fixed amount)
 * @property {string} currency - Currency code for fixed discounts
 */
export const RoomStayDiscountOptionSchema = DiscountRuleSchema.pick({
    id: true,
    name: true,
    type: true,
    value: true,
    currency: true,
}).describe("Discount rule a booked stay qualifies for");

/**
 * Room reservation slot query response schema.
 * Returns generated room slot candidates for the requested stay.
 *
 * @typedef {Object} RoomReservationSlotQueryResponse
 * @property {ResourceType} resourceType - Room resource type discriminator
 * @property {string} checkInDate - Requested check-in date
 * @property {string} checkOutDate - Requested check-out date
 * @property {number} nights - Requested number of nights
 * @property {number} generatedAt - Generation timestamp in UTC seconds
 * @property {RoomCandidateSlot[]} slots - Candidate room slots
 * @property {RoomStayDiscountOption[]} [discounts] - Discounts the changed stay qualifies for
 */
export const RoomReservationSlotQueryResponseSchema = z.object({
    resourceType: z.literal(ResourceType.ROOM),
    checkInDate: ReservationLocalDateSchema.describe("Requested check-in date."),
    checkOutDate: ReservationLocalDateSchema.describe("Requested check-out date."),
    nights: z.number().int().positive().describe("Requested number of nights."),
    generatedAt: z.number().describe("Generation timestamp in UTC seconds."),
    slots: z.array(RoomCandidateSlotSchema).describe("Available candidate room slots."),
    discounts: z.array(RoomStayDiscountOptionSchema).optional().describe("With excludeReservationId: the discounts the changed stay qualifies for in the requested room type, or in its own when none is requested."),
});

/**
 * Rental reservation slot query response schema.
 * Returns generated rental slot candidates for the requested period.
 *
 * @typedef {Object} RentalReservationSlotQueryResponse
 * @property {ResourceType} resourceType - Rental resource type discriminator
 * @property {string} pickupDate - Requested pickup date
 * @property {string} returnDate - Requested return date
 * @property {number} generatedAt - Generation timestamp in UTC seconds
 * @property {RentalCandidateSlot[]} slots - Candidate rental slots
 */
export const RentalReservationSlotQueryResponseSchema = z.object({
    resourceType: z.literal(ResourceType.RENTAL),
    pickupDate: ReservationLocalDateSchema.describe("Requested pickup date."),
    returnDate: ReservationLocalDateSchema.describe("Requested return date."),
    generatedAt: z.number().describe("Generation timestamp in UTC seconds."),
    slots: z.array(RentalCandidateSlotSchema).describe("Available candidate rental slots."),
});

/**
 * Reservation slot query response schema.
 * Discriminated union of supported slot query response types.
 *
 * @typedef {TableReservationSlotQueryResponse|RoomReservationSlotQueryResponse|RentalReservationSlotQueryResponse} ReservationSlotQueryResponse
 */
export const ReservationSlotQueryResponseSchema = z.discriminatedUnion("resourceType", [
    TableReservationSlotQueryResponseSchema,
    RoomReservationSlotQueryResponseSchema,
    RentalReservationSlotQueryResponseSchema,
]);

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type ReservationLocalDate = z.infer<typeof ReservationLocalDateSchema>;
export type ReservationTimeOfDayValue = z.infer<typeof ReservationTimeOfDayValueSchema>;

export type TableReservationSlotQueryRequest = z.infer<typeof TableReservationSlotQueryRequestSchema>;
export type RoomReservationSlotQueryRequest = z.infer<typeof RoomReservationSlotQueryRequestSchema>;
export type RentalReservationSlotQueryRequest = z.infer<typeof RentalReservationSlotQueryRequestSchema>;

export type ReservationCandidateSlot = z.infer<typeof ReservationCandidateSlotSchema>;
export type RoomStayDiscountOption = z.infer<typeof RoomStayDiscountOptionSchema>;
export type RoomCandidateSlot = z.infer<typeof RoomCandidateSlotSchema>;
export type RentalCandidateSlot = z.infer<typeof RentalCandidateSlotSchema>;
export type TableReservationSlotQueryResponse = z.infer<typeof TableReservationSlotQueryResponseSchema>;
export type RoomReservationSlotQueryResponse = z.infer<typeof RoomReservationSlotQueryResponseSchema>;
export type RentalReservationSlotQueryResponse = z.infer<typeof RentalReservationSlotQueryResponseSchema>;
export type ReservationSlotQueryResponse = z.infer<typeof ReservationSlotQueryResponseSchema>;
