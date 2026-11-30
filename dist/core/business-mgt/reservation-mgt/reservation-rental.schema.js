"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RentalReAssignmentSchema = exports.UpdateRentalReservationSchema = exports.CreateRentalReservationSchema = exports.RentalReservationSchema = exports.IDRefSchema = exports.WaiverRefSchema = exports.ChecklistCompletionSchema = exports.RentalReservationPaymentSchema = exports.RentalPricingSnapshotSchema = exports.RentalFixedPricingSnapshotSchema = exports.RentalHourlyPricingSnapshotSchema = exports.RentalReservationStatus = void 0;
const zod_1 = require("zod");
const base_schema_1 = require("../../base.schema");
const type_definitions_1 = require("../../type-definitions");
const order_schema_1 = require("../order.schema");
const update_schema_utils_1 = require("../../utils/update-schema.utils");
/**
 * @fileoverview Rental reservation schema definitions.
 * @module business-mgt/reservation-mgt/rental-reservation
 */
// ============================================================================
// ENUMS
// ============================================================================
/**
 * Rental reservation lifecycle status.
 *
 * @enum {string}
 */
var RentalReservationStatus;
(function (RentalReservationStatus) {
    RentalReservationStatus["UPCOMING"] = "upcoming";
    RentalReservationStatus["PICKUP_SOON"] = "pickup_soon";
    RentalReservationStatus["OUT"] = "out";
    RentalReservationStatus["RETURNED"] = "returned";
    RentalReservationStatus["OVERDUE"] = "overdue";
    RentalReservationStatus["CANCELLED"] = "cancelled";
})(RentalReservationStatus || (exports.RentalReservationStatus = RentalReservationStatus = {}));
// ============================================================================
// PRICING SNAPSHOT SCHEMAS
// ============================================================================
/**
 * Hourly rental pricing snapshot schema.
 * Captures an hourly-priced rental calculation at booking time.
 *
 * @typedef {Object} RentalHourlyPricingSnapshot
 * @property {string} kind - Snapshot discriminator ("hourly")
 * @property {number} durationMinutes - Authoritative rental duration in minutes
 * @property {number} pricePerHour - Hourly price at booking time
 * @property {number} quantityHours - Billable duration in hours
 * @property {number} rentalCharge - Calculated rental charge
 */
exports.RentalHourlyPricingSnapshotSchema = zod_1.z.object({
    kind: zod_1.z.literal("hourly").describe("Hourly rental pricing snapshot."),
    durationMinutes: zod_1.z.number().int().positive().describe("Authoritative rental duration in minutes. Must equal (endAt - startAt) / 60."),
    pricePerHour: zod_1.z.number().nonnegative().describe("Hourly price at booking time."),
    quantityHours: zod_1.z.number().positive().describe("Billable duration expressed in hours."),
    rentalCharge: zod_1.z.number().nonnegative().describe("Calculated rental charge at booking time."),
}).describe("Hourly rental pricing captured at booking time");
/**
 * Fixed-option rental pricing snapshot schema.
 * Captures the fixed-price option selected at booking time.
 *
 * @typedef {Object} RentalFixedPricingSnapshot
 * @property {string} kind - Snapshot discriminator ("fixed")
 * @property {string} optionId - Selected fixed-price option ID
 * @property {string} optionName - Selected option name at booking time
 * @property {number} durationMinutes - Authoritative rental duration in minutes
 * @property {number} rentalCharge - Fixed rental charge
 */
exports.RentalFixedPricingSnapshotSchema = zod_1.z.object({
    kind: zod_1.z.literal("fixed").describe("Fixed-option rental pricing snapshot."),
    optionId: zod_1.z.string().describe("Selected fixed-price option ID; must equal the reservation's pricingOptionId."),
    optionName: zod_1.z.string().describe("Selected fixed-price option name at booking time."),
    durationMinutes: zod_1.z.number().int().positive().describe("Authoritative rental duration in minutes. Must equal (endAt - startAt) / 60."),
    rentalCharge: zod_1.z.number().nonnegative().describe("Fixed rental charge at booking time."),
}).describe("Fixed-option rental pricing captured at booking time");
/**
 * Rental pricing snapshot schema.
 * Discriminated union of the hourly and fixed-option booking-time pricing calculations.
 *
 * @typedef {RentalHourlyPricingSnapshot|RentalFixedPricingSnapshot} RentalPricingSnapshot
 */
exports.RentalPricingSnapshotSchema = zod_1.z.discriminatedUnion("kind", [
    exports.RentalHourlyPricingSnapshotSchema,
    exports.RentalFixedPricingSnapshotSchema,
]);
// ============================================================================
// RENTAL RESERVATION SUPPORTING SCHEMAS
// ============================================================================
/**
 * Rental reservation payment schema.
 * Captures rental charge and security deposit state for a rental booking.
 *
 * @typedef {Object} RentalReservationPayment
 * @property {number} rentalCharge - Rental charge amount
 * @property {number} securityDeposit - Security deposit amount
 * @property {DepositStatus} depositStatus - Security deposit status
 */
exports.RentalReservationPaymentSchema = zod_1.z.object({
    rentalCharge: zod_1.z.number().nonnegative().describe("Rental charge amount"),
    securityDeposit: zod_1.z.number().nonnegative().describe("Security deposit amount"),
    depositStatus: zod_1.z.enum(type_definitions_1.DepositStatus).describe("Security deposit status"),
});
/**
 * Checklist completion schema.
 * Tracks completion of checklist items defined on Resource.checklistTemplate.
 *
 * @typedef {Object} ChecklistCompletion
 * @property {string} itemId - Checklist template item ID
 * @property {boolean} completed - Whether the item is completed
 * @property {number} [completedAt] - Completion timestamp
 * @property {string} [completedBy] - User ID that completed the item
 */
exports.ChecklistCompletionSchema = zod_1.z.object({
    itemId: zod_1.z.string().describe("Reference to ChecklistTemplateItem.id on the Resource"),
    completed: zod_1.z.boolean().default(false).describe("Whether checklist item is completed"),
    completedAt: zod_1.z.number().nullable().optional().describe("Completion timestamp"),
    completedBy: zod_1.z.string().nullable().optional().describe("User ID who completed this item"),
});
/**
 * Waiver reference schema.
 * Captures waiver document status for rental reservations that require signed waivers.
 *
 * @typedef {Object} WaiverRef
 * @property {string} waiverId - Waiver document ID
 * @property {number} [signedAt] - Waiver signature timestamp
 * @property {string} status - Waiver status
 */
exports.WaiverRefSchema = zod_1.z.object({
    waiverId: zod_1.z.string().describe("Waiver document ID"),
    signedAt: zod_1.z.number().nullable().optional().describe("Waiver signature timestamp"),
    status: zod_1.z.enum(["required", "signed", "waived"]).default("required").describe("Waiver status"),
});
/**
 * Identity verification reference schema.
 * Captures the external identity verification record for a rental reservation.
 *
 * @typedef {Object} IDRef
 * @property {string} verificationId - Identity verification reference ID
 * @property {string} [provider] - Verification provider
 * @property {number} [verifiedAt] - Verification timestamp
 * @property {string} status - Identity verification status
 */
exports.IDRefSchema = zod_1.z.object({
    verificationId: zod_1.z.string().describe("Identity verification reference ID"),
    provider: zod_1.z.string().nullable().optional().describe("Verification provider"),
    verifiedAt: zod_1.z.number().nullable().optional().describe("Verification timestamp"),
    status: zod_1.z.enum(["required", "verified", "rejected"]).default("required").describe("Identity verification status"),
});
/**
 * A rental must end after it starts and be returned no earlier than it starts. The pricing
 * snapshot's duration must equal the booked period (timestamps are in seconds), an hourly snapshot
 * carries no pricing option, and a fixed snapshot's option must be the reservation's pricingOptionId.
 */
function refineRentalReservation(data, ctx) {
    if (data.endAt <= data.startAt) {
        ctx.addIssue({
            code: "custom",
            path: ["endAt"],
            message: "endAt must be greater than startAt",
        });
    }
    if (data.actualReturnAt !== null && data.actualReturnAt !== undefined && data.actualReturnAt < data.startAt) {
        ctx.addIssue({
            code: "custom",
            path: ["actualReturnAt"],
            message: "actualReturnAt must be greater than or equal to startAt",
        });
    }
    if (!data.pricingSnapshot)
        return;
    if (data.pricingSnapshot.durationMinutes !== (data.endAt - data.startAt) / 60) {
        ctx.addIssue({
            code: "custom",
            path: ["pricingSnapshot", "durationMinutes"],
            message: "pricingSnapshot.durationMinutes must match the duration between startAt and endAt",
        });
    }
    if (data.pricingSnapshot.kind === "hourly" && data.pricingOptionId != null) {
        ctx.addIssue({
            code: "custom",
            path: ["pricingOptionId"],
            message: "pricingOptionId must be omitted for hourly pricing",
        });
    }
    if (data.pricingSnapshot.kind === "fixed") {
        if (data.pricingOptionId == null) {
            ctx.addIssue({
                code: "custom",
                path: ["pricingOptionId"],
                message: "pricingOptionId is required for fixed pricing",
            });
        }
        else if (data.pricingOptionId !== data.pricingSnapshot.optionId) {
            ctx.addIssue({
                code: "custom",
                path: ["pricingOptionId"],
                message: "pricingOptionId must match pricingSnapshot.optionId",
            });
        }
    }
}
/**
 * Rental reservation schema.
 * Represents a time-bounded rental booking with pricing, payment, waiver, and inspection state.
 *
 * @typedef {Object} RentalReservation
 * @property {CatalogTransactionCreationOrigin} [creationOrigin] - Where the reservation was created (read-only)
 * @property {boolean} paymentLinkRequested - Whether the customer is sent a payment link when the reservation is created
 * @property {string} [locationId] - Business location where the rental reservation is booked
 * @property {string} [channelId] - Channel that created or owns the booking
 * @property {string} customerId - Customer who owns the rental reservation
 * @property {string} resourceId - Rental resource being reserved
 * @property {number} startAt - Rental start timestamp (seconds)
 * @property {number} endAt - Rental end timestamp (seconds)
 * @property {number} [actualReturnAt] - Actual return timestamp
 * @property {string} [pricingOptionId] - Selected fixed-price option ID (fixed pricing only)
 * @property {RentalPricingSnapshot} [pricingSnapshot] - Pricing calculation captured at booking time
 * @property {RentalReservationStatus} status - Current rental reservation status
 * @property {RentalReservationPayment} payment - Rental payment and deposit details
 * @property {OrderPricing} [pricing] - Payable pricing captured for the rental
 * @property {PaymentStatus} paymentStatus - Payment state for the rental charge (read-only)
 * @property {number|null} [amountPaid] - Amount payment processing has applied toward the rental (read-only)
 * @property {ChecklistCompletion[]} checklistCompletions - Completed checklist items
 * @property {WaiverRef} [waiver] - Waiver reference and status
 * @property {IDRef} [idVerification] - Identity verification reference and status
 * @property {string} [notes] - Internal staff notes
 * @property {ExternalRef} [externalRef] - External platform reference
 * @property {Object} [metadata] - Additional reservation metadata
 */
exports.RentalReservationSchema = base_schema_1.BaseModelSchema.safeExtend({
    creationOrigin: type_definitions_1.CatalogTransactionCreationOriginSchema.optional().describe("Where the reservation was created. Managed by the server; read-only. Absent on reservations created before creation origin was tracked."),
    paymentLinkRequested: zod_1.z.boolean().default(false).describe("Send the customer a payment link automatically when the reservation is created. Accepted on create only."),
    locationId: zod_1.z.string().nullable().optional().describe("Business location ID where the rental reservation is booked. Null applies when the reservation is not location-specific."),
    channelId: zod_1.z.string().nullable().optional().describe("Channel ID for multi-channel bookings (e.g., web, marketplace, partner)"),
    customerId: zod_1.z.string().describe("Customer ID"),
    resourceId: zod_1.z.string().describe("Rental resource ID"),
    startAt: zod_1.z.number().describe("Rental start timestamp in seconds"),
    endAt: zod_1.z.number().describe("Rental end timestamp in seconds"),
    actualReturnAt: zod_1.z.number().nullable().optional().describe("Actual return timestamp"),
    pricingOptionId: zod_1.z.string().nullable().optional().describe("Selected fixed-price option ID from the resource's rentalFixed pricing; omit for hourly pricing."),
    pricingSnapshot: exports.RentalPricingSnapshotSchema.nullable().optional().describe("Pricing calculation captured at booking time; absent only on legacy reservations."),
    status: zod_1.z.enum(RentalReservationStatus).default(RentalReservationStatus.UPCOMING).describe("Rental reservation lifecycle status"),
    payment: exports.RentalReservationPaymentSchema.describe("Rental payment and deposit details"),
    pricing: order_schema_1.OrderPricingSchema.optional().describe("Authoritative payable pricing captured for the rental."),
    paymentStatus: zod_1.z.enum(type_definitions_1.PaymentStatus).default(type_definitions_1.PaymentStatus.PENDING).describe("Payment state for the rental charge. Managed by the server; not accepted on create."),
    amountPaid: zod_1.z.number().nonnegative().nullable().optional().describe("Amount payment processing has applied toward the rental, in the currency's major unit. Managed by the server; read-only. Null or absent when nothing has been applied."),
    checklistCompletions: zod_1.z.array(exports.ChecklistCompletionSchema).default([]).describe("Completed checklist items (references Resource.checklistTemplate)"),
    waiver: exports.WaiverRefSchema.nullable().optional().describe("Waiver reference"),
    idVerification: exports.IDRefSchema.nullable().optional().describe("Identity verification reference"),
    notes: zod_1.z.string().nullable().optional().describe("Internal notes"),
    externalRef: type_definitions_1.ExternalRefSchema.nullable().optional().describe("External system reference (when imported/synced)"),
    metadata: zod_1.z.record(zod_1.z.string(), zod_1.z.any()).nullable().optional().describe("Additional metadata for reservation-specific extensions and integrations."),
}).superRefine(refineRentalReservation);
// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================
/**
 * Object shape for creating a rental reservation, before cross-field validation.
 * The pricing snapshot is required for every new rental.
 */
const CreateRentalReservationObjectSchema = exports.RentalReservationSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    creationOrigin: true,
    paymentStatus: true,
    amountPaid: true,
}).safeExtend({
    pricingSnapshot: exports.RentalPricingSnapshotSchema.describe("Pricing calculation captured at booking time. durationMinutes must equal (endAt - startAt) / 60."),
});
/**
 * Schema for creating a new rental reservation.
 * Omits auto-generated and server-managed fields (creation origin, payment status, amount paid)
 * and requires a pricing snapshot.
 */
exports.CreateRentalReservationSchema = CreateRentalReservationObjectSchema.superRefine(refineRentalReservation);
/**
 * Schema for updating an existing rental reservation.
 * All fields optional except id; omitted fields are left unchanged.
 * A payment link is requested only when the reservation is created, so paymentLinkRequested is not accepted.
 */
exports.UpdateRentalReservationSchema = (0, update_schema_utils_1.withoutUpdateDefaults)(CreateRentalReservationObjectSchema.omit({ paymentLinkRequested: true }).partial().safeExtend({
    id: zod_1.z.string().describe("Unique identifier of the rental reservation to update."),
}));
// ============================================================================
// REASSIGNMENT SCHEMA
// ============================================================================
/**
 * Schema for reassigning a rental reservation to a different rental instance.
 */
exports.RentalReAssignmentSchema = zod_1.z.object({
    reservationId: zod_1.z.string().describe("Rental reservation ID being reassigned."),
    toRentalInstanceId: zod_1.z.string().describe("Target rental instance ID the reservation is being moved to."),
    fromRentalInstanceId: zod_1.z.string().nullable().optional().describe("Current rental instance ID the reservation is being moved from."),
    reason: zod_1.z.string().nullable().optional().describe("Optional reason for the reassignment."),
}).describe("Rental reassignment request");
