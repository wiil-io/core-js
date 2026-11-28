import { z } from "zod";
import { BaseModelSchema } from "../../base.schema";
import {
    CatalogTransactionCreationOriginSchema,
    DepositStatus,
    ExternalRefSchema,
    PaymentStatus,
} from "../../type-definitions";
import { OrderPricingSchema } from "../order.schema";
import { withoutUpdateDefaults } from "../../utils/update-schema.utils";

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
export enum RentalReservationStatus {
    UPCOMING = "upcoming",
    PICKUP_SOON = "pickup_soon",
    OUT = "out",
    RETURNED = "returned",
    OVERDUE = "overdue",
    CANCELLED = "cancelled",
}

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
export const RentalHourlyPricingSnapshotSchema = z.object({
    kind: z.literal("hourly").describe("Hourly rental pricing snapshot."),
    durationMinutes: z.number().int().positive().describe("Authoritative rental duration in minutes. Must equal (endAt - startAt) / 60."),
    pricePerHour: z.number().nonnegative().describe("Hourly price at booking time."),
    quantityHours: z.number().positive().describe("Billable duration expressed in hours."),
    rentalCharge: z.number().nonnegative().describe("Calculated rental charge at booking time."),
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
export const RentalFixedPricingSnapshotSchema = z.object({
    kind: z.literal("fixed").describe("Fixed-option rental pricing snapshot."),
    optionId: z.string().describe("Selected fixed-price option ID; must equal the reservation's pricingOptionId."),
    optionName: z.string().describe("Selected fixed-price option name at booking time."),
    durationMinutes: z.number().int().positive().describe("Authoritative rental duration in minutes. Must equal (endAt - startAt) / 60."),
    rentalCharge: z.number().nonnegative().describe("Fixed rental charge at booking time."),
}).describe("Fixed-option rental pricing captured at booking time");

/**
 * Rental pricing snapshot schema.
 * Discriminated union of the hourly and fixed-option booking-time pricing calculations.
 *
 * @typedef {RentalHourlyPricingSnapshot|RentalFixedPricingSnapshot} RentalPricingSnapshot
 */
export const RentalPricingSnapshotSchema = z.discriminatedUnion("kind", [
    RentalHourlyPricingSnapshotSchema,
    RentalFixedPricingSnapshotSchema,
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
export const RentalReservationPaymentSchema = z.object({
    rentalCharge: z.number().nonnegative().describe("Rental charge amount"),
    securityDeposit: z.number().nonnegative().describe("Security deposit amount"),
    depositStatus: z.enum(DepositStatus).describe("Security deposit status"),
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
export const ChecklistCompletionSchema = z.object({
    itemId: z.string().describe("Reference to ChecklistTemplateItem.id on the Resource"),
    completed: z.boolean().default(false).describe("Whether checklist item is completed"),
    completedAt: z.number().nullable().optional().describe("Completion timestamp"),
    completedBy: z.string().nullable().optional().describe("User ID who completed this item"),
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
export const WaiverRefSchema = z.object({
    waiverId: z.string().describe("Waiver document ID"),
    signedAt: z.number().nullable().optional().describe("Waiver signature timestamp"),
    status: z.enum(["required", "signed", "waived"]).default("required").describe("Waiver status"),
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
export const IDRefSchema = z.object({
    verificationId: z.string().describe("Identity verification reference ID"),
    provider: z.string().nullable().optional().describe("Verification provider"),
    verifiedAt: z.number().nullable().optional().describe("Verification timestamp"),
    status: z.enum(["required", "verified", "rejected"]).default("required").describe("Identity verification status"),
});

// ============================================================================
// RENTAL RESERVATION SCHEMA
// ============================================================================

type RentalTimingFields = {
    startAt: number;
    endAt: number;
    actualReturnAt?: number | null;
    pricingOptionId?: string | null;
    pricingSnapshot?: z.infer<typeof RentalPricingSnapshotSchema> | null;
};

/**
 * A rental must end after it starts and be returned no earlier than it starts. The pricing
 * snapshot's duration must equal the booked period (timestamps are in seconds), an hourly snapshot
 * carries no pricing option, and a fixed snapshot's option must be the reservation's pricingOptionId.
 */
function refineRentalReservation(data: RentalTimingFields, ctx: z.RefinementCtx): void {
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

    if (!data.pricingSnapshot) return;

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
        } else if (data.pricingOptionId !== data.pricingSnapshot.optionId) {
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
export const RentalReservationSchema = BaseModelSchema.safeExtend({
    creationOrigin: CatalogTransactionCreationOriginSchema.optional().describe("Where the reservation was created. Managed by the server; read-only. Absent on reservations created before creation origin was tracked."),
    paymentLinkRequested: z.boolean().default(false).describe("Send the customer a payment link automatically when the reservation is created. Accepted on create only."),
    locationId: z.string().nullable().optional().describe("Business location ID where the rental reservation is booked. Null applies when the reservation is not location-specific."),
    channelId: z.string().nullable().optional().describe("Channel ID for multi-channel bookings (e.g., web, marketplace, partner)"),
    customerId: z.string().describe("Customer ID"),
    resourceId: z.string().describe("Rental resource ID"),
    startAt: z.number().describe("Rental start timestamp in seconds"),
    endAt: z.number().describe("Rental end timestamp in seconds"),
    actualReturnAt: z.number().nullable().optional().describe("Actual return timestamp"),
    pricingOptionId: z.string().nullable().optional().describe("Selected fixed-price option ID from the resource's rentalFixed pricing; omit for hourly pricing."),
    pricingSnapshot: RentalPricingSnapshotSchema.nullable().optional().describe("Pricing calculation captured at booking time; absent only on legacy reservations."),
    status: z.enum(RentalReservationStatus).default(RentalReservationStatus.UPCOMING).describe("Rental reservation lifecycle status"),
    payment: RentalReservationPaymentSchema.describe("Rental payment and deposit details"),
    pricing: OrderPricingSchema.optional().describe("Authoritative payable pricing captured for the rental."),
    paymentStatus: z.enum(PaymentStatus).default(PaymentStatus.PENDING).describe("Payment state for the rental charge. Managed by the server; not accepted on create."),
    amountPaid: z.number().nonnegative().nullable().optional().describe("Amount payment processing has applied toward the rental, in the currency's major unit. Managed by the server; read-only. Null or absent when nothing has been applied."),
    checklistCompletions: z.array(ChecklistCompletionSchema).default([]).describe("Completed checklist items (references Resource.checklistTemplate)"),
    waiver: WaiverRefSchema.nullable().optional().describe("Waiver reference"),
    idVerification: IDRefSchema.nullable().optional().describe("Identity verification reference"),
    notes: z.string().nullable().optional().describe("Internal notes"),
    externalRef: ExternalRefSchema.nullable().optional().describe("External system reference (when imported/synced)"),
    metadata: z.record(z.string(), z.any()).nullable().optional().describe("Additional metadata for reservation-specific extensions and integrations."),
}).superRefine(refineRentalReservation);

// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================

/**
 * Object shape for creating a rental reservation, before cross-field validation.
 * The pricing snapshot is required for every new rental.
 */
const CreateRentalReservationObjectSchema = RentalReservationSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    creationOrigin: true,
    paymentStatus: true,
    amountPaid: true,
}).safeExtend({
    pricingSnapshot: RentalPricingSnapshotSchema.describe("Pricing calculation captured at booking time. durationMinutes must equal (endAt - startAt) / 60."),
});

/**
 * Schema for creating a new rental reservation.
 * Omits auto-generated and server-managed fields (creation origin, payment status, amount paid)
 * and requires a pricing snapshot.
 */
export const CreateRentalReservationSchema = CreateRentalReservationObjectSchema.superRefine(refineRentalReservation);

/**
 * Schema for updating an existing rental reservation.
 * All fields optional except id; omitted fields are left unchanged.
 * A payment link is requested only when the reservation is created, so paymentLinkRequested is not accepted.
 */
export const UpdateRentalReservationSchema = withoutUpdateDefaults(CreateRentalReservationObjectSchema.omit({ paymentLinkRequested: true }).partial().safeExtend({
    id: z.string().describe("Unique identifier of the rental reservation to update."),
}));

// ============================================================================
// REASSIGNMENT SCHEMA
// ============================================================================

/**
 * Schema for reassigning a rental reservation to a different rental instance.
 */
export const RentalReAssignmentSchema = z.object({
    reservationId: z.string().describe("Rental reservation ID being reassigned."),
    toRentalInstanceId: z.string().describe("Target rental instance ID the reservation is being moved to."),
    fromRentalInstanceId: z.string().nullable().optional().describe("Current rental instance ID the reservation is being moved from."),
    reason: z.string().nullable().optional().describe("Optional reason for the reassignment."),
}).describe("Rental reassignment request");

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type RentalReservationPayment = z.infer<typeof RentalReservationPaymentSchema>;
export type RentalHourlyPricingSnapshot = z.infer<typeof RentalHourlyPricingSnapshotSchema>;
export type RentalFixedPricingSnapshot = z.infer<typeof RentalFixedPricingSnapshotSchema>;
export type RentalPricingSnapshot = z.infer<typeof RentalPricingSnapshotSchema>;
export type ChecklistCompletion = z.infer<typeof ChecklistCompletionSchema>;
export type WaiverRef = z.infer<typeof WaiverRefSchema>;
export type IDRef = z.infer<typeof IDRefSchema>;
export type RentalReservation = z.infer<typeof RentalReservationSchema>;
export type CreateRentalReservation = z.input<typeof CreateRentalReservationSchema>;
export type UpdateRentalReservation = z.input<typeof UpdateRentalReservationSchema>;
export type RentalReAssignment = z.infer<typeof RentalReAssignmentSchema>;

// ============================================================================
// QUERY OPTIONS
// ============================================================================

/**
 * Rental reservation filter options.
 * @interface RentalReservationFilters
 */
export interface RentalReservationFilters {
    /** Text search across rental reservation fields */
    search?: string;
    /** Filter by business location ID */
    locationId?: string;
    /** Filter by booking channel ID */
    channelId?: string;
    /** Filter by customer ID */
    customerId?: string;
    /** Filter by rental resource ID */
    resourceId?: string;
    /** Filter by selected fixed-price option IDs */
    pricingOptionId?: string[];
    /** Filter by rental reservation statuses */
    status?: RentalReservationStatus[];
    /** Filter by security deposit statuses */
    depositStatus?: DepositStatus[];
    /** Filter by rental start timestamp range */
    dateRange?: { start?: number; end?: number };
    /** Filter by scheduled return (endAt) timestamp range, inclusive; not actualReturnAt */
    endDateRange?: { start?: number; end?: number };
    /** true: actualReturnAt is recorded; false: actualReturnAt is absent. Omit for both. */
    returned?: boolean;
    /** Filter by external source platform */
    externalSource?: string;
}
