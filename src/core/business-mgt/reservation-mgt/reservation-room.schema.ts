import { z } from "zod";
import { BaseModelSchema } from "../../base.schema";
import {
    CatalogTransactionCreationOriginSchema,
    ExternalRefSchema,
    PaymentStatus,
    ReservationStatus,
} from "../../type-definitions";
import { OrderPricingSchema } from "../order.schema";
import { withoutUpdateDefaults } from "../../utils/update-schema.utils";

/**
 * @fileoverview Room reservation schema definitions.
 * @module business-mgt/reservation-mgt/room-reservation
 */

// ============================================================================
// ROOM RESERVATION SCHEMAS
// ============================================================================

/**
 * Room rate per night schema.
 * Captures the nightly rate snapshot for a room reservation.
 *
 * @typedef {Object} RoomRatePerNight
 * @property {string} date - Business-local rate date in YYYY-MM-DD format
 * @property {number} amount - Nightly rate amount for the date
 */
export const RoomRatePerNightSchema = z.object({
    date: z.string().describe("Business-local rate date in YYYY-MM-DD format."),
    amount: z.number().nonnegative().describe("Nightly room rate amount for this date before aggregation."),
});

/**
 * Room stay price choice schema.
 * What staff set on the price of a booked stay. Never stored: the stay is priced from it.
 *
 * @typedef {Object} RoomStayPriceChoice
 * @property {number} [nightlyRate] - Rate each night of the stay costs, before discount and tax
 * @property {string|null} [discountRuleId] - Discount rule applied to the stay; null for no discount
 */
export const RoomStayPriceChoiceSchema = z.object({
    nightlyRate: z.number().nonnegative().optional().describe("Rate each night of the stay costs, before discount and tax; replaces the room's prices and extra guest fee."),
    discountRuleId: z.string().trim().min(1).nullable().optional().describe("Discount rule applied to the stay in place of the one it has; null for no discount, absent to leave it."),
}).describe("Price staff set on a booked stay");

/** A stay must end after it starts. */
function refineRoomStay(data: { checkIn: number; checkOut: number }, ctx: z.RefinementCtx): void {
    if (data.checkOut <= data.checkIn) {
        ctx.addIssue({
            code: "custom",
            path: ["checkOut"],
            message: "checkOut must be greater than checkIn",
        });
    }
}

/**
 * Room reservation schema.
 * Represents a lodging reservation with check-in/check-out dates and nightly pricing.
 *
 * @typedef {Object} RoomReservation
 * @property {CatalogTransactionCreationOrigin} [creationOrigin] - Where the reservation was created (read-only)
 * @property {boolean} paymentLinkRequested - Whether the guest is sent a payment link when the reservation is created
 * @property {string} [locationId] - Business location where the room reservation is booked
 * @property {string} [channelId] - Channel that created or owns the booking
 * @property {string} resourceId - Room resource or category being reserved
 * @property {string} primaryGuestId - Primary guest or customer who owns the stay
 * @property {number} personsNumber - Number of guests in the party
 * @property {number} checkIn - Check-in timestamp
 * @property {number} checkOut - Check-out timestamp
 * @property {number} nights - Number of nights in the stay
 * @property {ReservationStatus} status - Current room reservation status
 * @property {string} [source] - Source or channel label for the reservation
 * @property {RoomRatePerNight[]} ratePerNight - Nightly pricing breakdown
 * @property {number} totalWithTax - Total reservation amount including tax
 * @property {number} deposit - Deposit amount collected or required
 * @property {OrderPricing} [pricing] - Payable pricing captured for the reservation
 * @property {PaymentStatus} paymentStatus - Payment state for the stay (read-only)
 * @property {number|null} [amountPaid] - Amount payment processing has applied toward the stay (read-only)
 * @property {string} [notes] - Internal staff notes
 * @property {ExternalRef} [externalRef] - External platform reference
 * @property {Object} [metadata] - Additional reservation metadata
 */
export const RoomReservationSchema = BaseModelSchema.safeExtend({
    creationOrigin: CatalogTransactionCreationOriginSchema.optional().describe("Where the reservation was created. Managed by the server; read-only. Absent on reservations created before creation origin was tracked."),
    paymentLinkRequested: z.boolean().default(false).describe("Send the guest a payment link automatically when the reservation is created. Accepted on create only."),
    locationId: z.string().nullable().optional().describe("Business location ID where the room reservation is booked. Null applies when the reservation is not location-specific."),
    channelId: z.string().nullable().optional().describe("Channel ID for multi-channel bookings (e.g., web, marketplace, partner)"),
    resourceId: z.string().describe("Room type/category ID"),
    primaryGuestId: z.string().describe("Primary guest/customer ID"),
    personsNumber: z.number().int().positive().describe("Party size"),
    checkIn: z.number().describe("Check-in timestamp"),
    checkOut: z.number().describe("Check-out timestamp"),
    nights: z.number().int().positive().describe("Number of nights"),
    status: z.enum(ReservationStatus).default(ReservationStatus.PENDING).describe("Room reservation lifecycle status"),
    source: z.string().nullable().optional().describe("Source/channel of the reservation"),
    ratePerNight: z.array(RoomRatePerNightSchema).default([]).describe("Per-night pricing"),
    totalWithTax: z.number().nonnegative().describe("Total amount including tax"),
    deposit: z.number().nonnegative().default(0).describe("Deposit amount"),
    pricing: OrderPricingSchema.optional().describe("Authoritative payable pricing captured for the reservation."),
    paymentStatus: z.enum(PaymentStatus).default(PaymentStatus.PENDING).describe("Payment state for the reservation charge. Managed by the server; not accepted on create."),
    amountPaid: z.number().nonnegative().nullable().optional().describe("Amount payment processing has applied toward the reservation, in the currency's major unit. Managed by the server; read-only. Null or absent when nothing has been applied."),
    notes: z.string().nullable().optional().describe("Internal notes"),
    externalRef: ExternalRefSchema.nullable().optional().describe("External system reference (when imported/synced)"),
    metadata: z.record(z.string(), z.any()).nullable().optional().describe("Additional metadata for reservation-specific extensions and integrations."),
}).superRefine(refineRoomStay);

// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================

/**
 * Schema for creating a new room reservation.
 * Omits auto-generated and server-managed fields (creation origin, payment status, amount paid).
 */
export const CreateRoomReservationSchema = RoomReservationSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    creationOrigin: true,
    paymentStatus: true,
    amountPaid: true,
}).superRefine(refineRoomStay);

/**
 * Schema for updating an existing room reservation.
 * All fields optional except id; omitted fields are left unchanged.
 * A payment link is requested only when the reservation is created, so paymentLinkRequested is not accepted.
 * nightlyRate and discountRuleId set the price of the booked stay and are not returned as fields; the
 * reservation's ratePerNight and pricing carry the result. The API refuses them once the stay has a payment,
 * where an external system manages room prices, and for a discount the stay does not qualify for.
 */
export const UpdateRoomReservationSchema = withoutUpdateDefaults(CreateRoomReservationSchema.omit({ paymentLinkRequested: true }).partial().safeExtend({
    id: z.string().describe("Unique identifier of the room reservation to update."),
    ...RoomStayPriceChoiceSchema.shape,
}));

// ============================================================================
// REASSIGNMENT SCHEMA
// ============================================================================

/**
 * Schema for reassigning a room reservation to a different room instance.
 */
export const RoomReAssignmentSchema = z.object({
    reservationId: z.string().describe("Room reservation ID being reassigned."),
    fromRoomInstanceId: z.string().nullable().optional().describe("Current room instance ID the reservation is being moved from."),
    toRoomInstanceId: z.string().describe("Target room instance ID the reservation is being moved to."),
    reason: z.string().nullable().optional().describe("Optional reason for the reassignment."),
}).describe("Room reassignment request");

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type RoomRatePerNight = z.infer<typeof RoomRatePerNightSchema>;
export type RoomStayPriceChoice = z.infer<typeof RoomStayPriceChoiceSchema>;
export type RoomReservation = z.infer<typeof RoomReservationSchema>;
export type CreateRoomReservation = z.input<typeof CreateRoomReservationSchema>;
export type UpdateRoomReservation = z.input<typeof UpdateRoomReservationSchema>;
export type RoomReAssignment = z.infer<typeof RoomReAssignmentSchema>;

// ============================================================================
// QUERY OPTIONS
// ============================================================================

/**
 * Room reservation filter options.
 * @interface RoomReservationFilters
 */
export interface RoomReservationFilters {
    /** Text search across room reservation fields */
    search?: string;
    /** Filter by business location ID */
    locationId?: string;
    /** Filter by booking channel ID */
    channelId?: string;
    /** Filter by room resource ID */
    resourceId?: string;
    /** Filter by primary guest/customer ID */
    primaryGuestId?: string;
    /** Filter by reservation statuses */
    status?: ReservationStatus[];
    /** Filter by payment statuses */
    paymentStatus?: PaymentStatus[];
    /** Filter by check-in timestamp range */
    dateRange?: { start?: number; end?: number };
    /** Filter by scheduled check-out timestamp range (inclusive), independent of the check-in dateRange */
    endDateRange?: { start?: number; end?: number };
    /** Filter by external source platform */
    externalSource?: string;
}
