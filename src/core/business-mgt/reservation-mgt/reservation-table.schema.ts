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
 * @fileoverview Table reservation schema definitions.
 * @module business-mgt/reservation-mgt/table-reservation
 */

// ============================================================================
// TABLE RESERVATION SCHEMA
// ============================================================================

/**
 * Table reservation schema.
 * Represents a reservation for a table-based venue such as a restaurant.
 *
 * @typedef {Object} TableReservation
 * @property {CatalogTransactionCreationOrigin} [creationOrigin] - Where the reservation was created (read-only)
 * @property {boolean} paymentLinkRequested - Whether the customer is sent a payment link when the reservation is created
 * @property {string} [locationId] - Business location where the table reservation is booked
 * @property {string} [channelId] - Channel that created or owns the booking
 * @property {string} resourceId - Table resource or category being reserved
 * @property {string} customerId - Customer who owns the reservation
 * @property {string} [floorPlanId] - Floor plan used for table placement
 * @property {string} [floorPlanSectionId] - Preferred or assigned floor plan section
 * @property {number} personsNumber - Number of guests in the party
 * @property {string} [partyName] - Name the host calls the party by
 * @property {number} time - Reservation start timestamp
 * @property {number} duration - Reservation duration in minutes
 * @property {OrderPricing} [pricing] - Payable pricing captured for the reservation
 * @property {PaymentStatus} paymentStatus - Payment state for the reservation charge (read-only)
 * @property {ReservationStatus} status - Current table reservation status
 * @property {string} [source] - Source or channel label for the reservation
 * @property {string} [notes] - Internal staff notes
 * @property {boolean} isVip - Whether the reservation is marked as VIP
 * @property {string} [specialRequests] - Customer-facing special requests
 * @property {ExternalRef} [externalRef] - External platform reference
 * @property {Object} [metadata] - Additional reservation metadata
 * @property {string|null} seatedTabId - Table tab opened when the party was seated; null until seated (read-only)
 */
export const TableReservationSchema = BaseModelSchema.safeExtend({
    creationOrigin: CatalogTransactionCreationOriginSchema.optional().describe("Where the reservation was created. Managed by the server; read-only. Absent on reservations created before creation origin was tracked."),
    paymentLinkRequested: z.boolean().default(false).describe("Send the customer a payment link automatically when the reservation is created. Accepted on create only."),
    locationId: z.string().nullable().optional().describe("Business location ID where the table reservation is booked. Null applies when the reservation is not location-specific."),
    channelId: z.string().nullable().optional().describe("Channel ID for multi-channel bookings (e.g., web, marketplace, partner)"),
    resourceId: z.string().describe("Table type/category ID"),
    customerId: z.string().describe("Customer ID"),
    floorPlanId: z.string().nullable().optional().describe("Floor plan ID for table layout"),
    floorPlanSectionId: z.string().nullable().optional().describe("Floor plan section ID for table grouping"),
    personsNumber: z.number().int().positive().describe("Party size"),
    partyName: z.string().trim().min(1).max(120).nullable().optional().describe("Name the host calls the party by (1-120 characters); used for waitlisted and walk-in parties."),
    time: z.number().describe("Reservation start timestamp"),
    duration: z.number().int().positive().describe("Expected reservation duration in minutes"),
    pricing: OrderPricingSchema.optional().describe("Authoritative payable pricing captured for the reservation."),
    paymentStatus: z.enum(PaymentStatus).default(PaymentStatus.PENDING).describe("Payment state for the reservation charge. Managed by the server; not accepted on create."),
    status: z.enum(ReservationStatus).default(ReservationStatus.PENDING).describe("Table reservation lifecycle status"),
    source: z.string().nullable().optional().describe("Source/channel of the reservation"),
    notes: z.string().nullable().optional().describe("Internal notes"),
    isVip: z.boolean().default(false).describe("Indicates whether the party is VIP"),
    specialRequests: z.string().nullable().optional().describe("Guest special requests"),
    externalRef: ExternalRefSchema.nullable().optional().describe("External system reference (when imported/synced)"),
    metadata: z.record(z.string(), z.any()).nullable().optional().describe("Additional metadata for reservation-specific extensions and integrations."),
    seatedTabId: z.string().nullable().default(null).describe("Table tab opened when the party was seated; null until seated. Set by seating; read-only."),
});

// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================

/**
 * Schema for creating a new table reservation.
 * Omits auto-generated and server-managed fields (creation origin, payment status, seated tab).
 */
export const CreateTableReservationSchema = TableReservationSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    creationOrigin: true,
    paymentStatus: true,
    seatedTabId: true,
});

/**
 * Schema for updating an existing table reservation.
 * All fields optional except id; omitted fields are left unchanged.
 * A payment link is requested only when the reservation is created, so paymentLinkRequested is not accepted.
 */
export const UpdateTableReservationSchema = withoutUpdateDefaults(CreateTableReservationSchema.omit({ paymentLinkRequested: true }).partial().safeExtend({
    id: z.string().describe("Unique identifier of the table reservation to update."),
}));

// ============================================================================
// REASSIGNMENT SCHEMA
// ============================================================================

/**
 * Schema for reassigning a table reservation to a different table instance.
 */
export const TableReAssignmentSchema = z.object({
    reservationId: z.string().describe("Table reservation ID being reassigned."),
    toTableInstanceId: z.string().describe("Target table instance ID the reservation is being moved to."),
    fromTableInstanceId: z.string().nullable().optional().describe("Current table instance ID the reservation is being moved from."),
    reason: z.string().nullable().optional().describe("Optional reason for the reassignment."),
}).describe("Table reassignment request");

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type TableReservation = z.infer<typeof TableReservationSchema>;
export type CreateTableReservation = z.input<typeof CreateTableReservationSchema>;
export type UpdateTableReservation = z.input<typeof UpdateTableReservationSchema>;
export type TableReAssignment = z.infer<typeof TableReAssignmentSchema>;

// ============================================================================
// QUERY OPTIONS
// ============================================================================

/**
 * Table reservation filter options.
 * @interface TableReservationFilters
 */
export interface TableReservationFilters {
    /** Text search across table reservation fields */
    search?: string;
    /** Filter by business location ID */
    locationId?: string;
    /** Filter by booking channel ID */
    channelId?: string;
    /** Filter by customer ID */
    customerId?: string;
    /** Filter by reservation statuses */
    status?: ReservationStatus[];
    /** Filter by table resource or instance ID */
    tableId?: string;
    /** Filter by reservation start timestamp range */
    dateRange?: { start?: number; end?: number };
    /** Filter by external source platform */
    externalSource?: string;
}
