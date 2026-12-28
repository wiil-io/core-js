"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoomReAssignmentSchema = exports.UpdateRoomReservationSchema = exports.CreateRoomReservationSchema = exports.RoomReservationSchema = exports.RoomStayPriceChoiceSchema = exports.RoomRatePerNightSchema = void 0;
const zod_1 = require("zod");
const base_schema_1 = require("../../base.schema");
const type_definitions_1 = require("../../type-definitions");
const order_schema_1 = require("../order.schema");
const update_schema_utils_1 = require("../../utils/update-schema.utils");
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
exports.RoomRatePerNightSchema = zod_1.z.object({
    date: zod_1.z.string().describe("Business-local rate date in YYYY-MM-DD format."),
    amount: zod_1.z.number().nonnegative().describe("Nightly room rate amount for this date before aggregation."),
});
/**
 * Room stay price choice schema.
 * What staff set on the price of a booked stay. Never stored: the stay is priced from it.
 *
 * @typedef {Object} RoomStayPriceChoice
 * @property {number} [nightlyRate] - Rate each night of the stay costs, before discount and tax
 * @property {string|null} [discountRuleId] - Discount rule applied to the stay; null for no discount
 */
exports.RoomStayPriceChoiceSchema = zod_1.z.object({
    nightlyRate: zod_1.z.number().nonnegative().optional().describe("Rate each night of the stay costs, before discount and tax; replaces the room's prices and extra guest fee."),
    discountRuleId: zod_1.z.string().trim().min(1).nullable().optional().describe("Discount rule applied to the stay in place of the one it has; null for no discount, absent to leave it."),
}).describe("Price staff set on a booked stay");
/** A stay must end after it starts. */
function refineRoomStay(data, ctx) {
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
exports.RoomReservationSchema = base_schema_1.BaseModelSchema.safeExtend({
    creationOrigin: type_definitions_1.CatalogTransactionCreationOriginSchema.optional().describe("Where the reservation was created. Managed by the server; read-only. Absent on reservations created before creation origin was tracked."),
    paymentLinkRequested: zod_1.z.boolean().default(false).describe("Send the guest a payment link automatically when the reservation is created. Accepted on create only."),
    locationId: zod_1.z.string().nullable().optional().describe("Business location ID where the room reservation is booked. Null applies when the reservation is not location-specific."),
    channelId: zod_1.z.string().nullable().optional().describe("Channel ID for multi-channel bookings (e.g., web, marketplace, partner)"),
    resourceId: zod_1.z.string().describe("Room type/category ID"),
    primaryGuestId: zod_1.z.string().describe("Primary guest/customer ID"),
    personsNumber: zod_1.z.number().int().positive().describe("Party size"),
    checkIn: zod_1.z.number().describe("Check-in timestamp"),
    checkOut: zod_1.z.number().describe("Check-out timestamp"),
    nights: zod_1.z.number().int().positive().describe("Number of nights"),
    status: zod_1.z.enum(type_definitions_1.ReservationStatus).default(type_definitions_1.ReservationStatus.PENDING).describe("Room reservation lifecycle status"),
    source: zod_1.z.string().nullable().optional().describe("Source/channel of the reservation"),
    ratePerNight: zod_1.z.array(exports.RoomRatePerNightSchema).default([]).describe("Per-night pricing"),
    totalWithTax: zod_1.z.number().nonnegative().describe("Total amount including tax"),
    deposit: zod_1.z.number().nonnegative().default(0).describe("Deposit amount"),
    pricing: order_schema_1.OrderPricingSchema.optional().describe("Authoritative payable pricing captured for the reservation."),
    paymentStatus: zod_1.z.enum(type_definitions_1.PaymentStatus).default(type_definitions_1.PaymentStatus.PENDING).describe("Payment state for the reservation charge. Managed by the server; not accepted on create."),
    amountPaid: zod_1.z.number().nonnegative().nullable().optional().describe("Amount payment processing has applied toward the reservation, in the currency's major unit. Managed by the server; read-only. Null or absent when nothing has been applied."),
    notes: zod_1.z.string().nullable().optional().describe("Internal notes"),
    externalRef: type_definitions_1.ExternalRefSchema.nullable().optional().describe("External system reference (when imported/synced)"),
    metadata: zod_1.z.record(zod_1.z.string(), zod_1.z.any()).nullable().optional().describe("Additional metadata for reservation-specific extensions and integrations."),
}).superRefine(refineRoomStay);
// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================
/**
 * Schema for creating a new room reservation.
 * Omits auto-generated and server-managed fields (creation origin, payment status, amount paid).
 */
exports.CreateRoomReservationSchema = exports.RoomReservationSchema.omit({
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
exports.UpdateRoomReservationSchema = (0, update_schema_utils_1.withoutUpdateDefaults)(exports.CreateRoomReservationSchema.omit({ paymentLinkRequested: true }).partial().safeExtend({
    id: zod_1.z.string().describe("Unique identifier of the room reservation to update."),
    ...exports.RoomStayPriceChoiceSchema.shape,
}));
// ============================================================================
// REASSIGNMENT SCHEMA
// ============================================================================
/**
 * Schema for reassigning a room reservation to a different room instance.
 */
exports.RoomReAssignmentSchema = zod_1.z.object({
    reservationId: zod_1.z.string().describe("Room reservation ID being reassigned."),
    fromRoomInstanceId: zod_1.z.string().nullable().optional().describe("Current room instance ID the reservation is being moved from."),
    toRoomInstanceId: zod_1.z.string().describe("Target room instance ID the reservation is being moved to."),
    reason: zod_1.z.string().nullable().optional().describe("Optional reason for the reassignment."),
}).describe("Room reassignment request");
