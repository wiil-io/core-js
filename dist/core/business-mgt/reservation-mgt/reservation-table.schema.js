"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TableReAssignmentSchema = exports.UpdateTableReservationSchema = exports.CreateTableReservationSchema = exports.TableReservationSchema = void 0;
const zod_1 = require("zod");
const base_schema_1 = require("../../base.schema");
const type_definitions_1 = require("../../type-definitions");
const order_schema_1 = require("../order.schema");
const update_schema_utils_1 = require("../../utils/update-schema.utils");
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
exports.TableReservationSchema = base_schema_1.BaseModelSchema.safeExtend({
    creationOrigin: type_definitions_1.CatalogTransactionCreationOriginSchema.optional().describe("Where the reservation was created. Managed by the server; read-only. Absent on reservations created before creation origin was tracked."),
    paymentLinkRequested: zod_1.z.boolean().default(false).describe("Send the customer a payment link automatically when the reservation is created. Accepted on create only."),
    locationId: zod_1.z.string().nullable().optional().describe("Business location ID where the table reservation is booked. Null applies when the reservation is not location-specific."),
    channelId: zod_1.z.string().nullable().optional().describe("Channel ID for multi-channel bookings (e.g., web, marketplace, partner)"),
    resourceId: zod_1.z.string().describe("Table type/category ID"),
    customerId: zod_1.z.string().describe("Customer ID"),
    floorPlanId: zod_1.z.string().nullable().optional().describe("Floor plan ID for table layout"),
    floorPlanSectionId: zod_1.z.string().nullable().optional().describe("Floor plan section ID for table grouping"),
    personsNumber: zod_1.z.number().int().positive().describe("Party size"),
    partyName: zod_1.z.string().trim().min(1).max(120).nullable().optional().describe("Name the host calls the party by (1-120 characters); used for waitlisted and walk-in parties."),
    time: zod_1.z.number().describe("Reservation start timestamp"),
    duration: zod_1.z.number().int().positive().describe("Expected reservation duration in minutes"),
    pricing: order_schema_1.OrderPricingSchema.optional().describe("Authoritative payable pricing captured for the reservation."),
    paymentStatus: zod_1.z.enum(type_definitions_1.PaymentStatus).default(type_definitions_1.PaymentStatus.PENDING).describe("Payment state for the reservation charge. Managed by the server; not accepted on create."),
    status: zod_1.z.enum(type_definitions_1.ReservationStatus).default(type_definitions_1.ReservationStatus.PENDING).describe("Table reservation lifecycle status"),
    source: zod_1.z.string().nullable().optional().describe("Source/channel of the reservation"),
    notes: zod_1.z.string().nullable().optional().describe("Internal notes"),
    isVip: zod_1.z.boolean().default(false).describe("Indicates whether the party is VIP"),
    specialRequests: zod_1.z.string().nullable().optional().describe("Guest special requests"),
    externalRef: type_definitions_1.ExternalRefSchema.nullable().optional().describe("External system reference (when imported/synced)"),
    metadata: zod_1.z.record(zod_1.z.string(), zod_1.z.any()).nullable().optional().describe("Additional metadata for reservation-specific extensions and integrations."),
    seatedTabId: zod_1.z.string().nullable().default(null).describe("Table tab opened when the party was seated; null until seated. Set by seating; read-only."),
});
// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================
/**
 * Schema for creating a new table reservation.
 * Omits auto-generated and server-managed fields (creation origin, payment status, seated tab).
 */
exports.CreateTableReservationSchema = exports.TableReservationSchema.omit({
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
exports.UpdateTableReservationSchema = (0, update_schema_utils_1.withoutUpdateDefaults)(exports.CreateTableReservationSchema.omit({ paymentLinkRequested: true }).partial().safeExtend({
    id: zod_1.z.string().describe("Unique identifier of the table reservation to update."),
}));
// ============================================================================
// REASSIGNMENT SCHEMA
// ============================================================================
/**
 * Schema for reassigning a table reservation to a different table instance.
 */
exports.TableReAssignmentSchema = zod_1.z.object({
    reservationId: zod_1.z.string().describe("Table reservation ID being reassigned."),
    toTableInstanceId: zod_1.z.string().describe("Target table instance ID the reservation is being moved to."),
    fromTableInstanceId: zod_1.z.string().nullable().optional().describe("Current table instance ID the reservation is being moved from."),
    reason: zod_1.z.string().nullable().optional().describe("Optional reason for the reassignment."),
}).describe("Table reassignment request");
