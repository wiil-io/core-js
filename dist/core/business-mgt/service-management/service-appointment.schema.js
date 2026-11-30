"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateServiceAppointmentSchema = exports.CreateServiceAppointmentSchema = exports.ServiceAppointmentSchema = exports.AppointmentPricingSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const base_schema_1 = require("../../base.schema");
const type_definitions_1 = require("../../type-definitions");
const business_definitions_1 = require("../../type-definitions/business-definitions");
const order_schema_1 = require("../order.schema");
const update_schema_utils_1 = require("../../utils/update-schema.utils");
const service_check_in_schema_1 = require("./service-check-in.schema");
const service_event_venue_schema_1 = require("./service-event-venue.schema");
/**
 * @fileoverview Service Appointment schema definitions.
 * @module business-mgt/service-appointment
 *
 * Service appointments represent scheduled bookings for services.
 * Supports calendar integration, pricing breakdowns, and multi-channel bookings.
 */
// ============================================================================
// APPOINTMENT PRICING
// ============================================================================
/**
 * Appointment pricing schema.
 * The order pricing breakdown plus whether the amount is still an estimate.
 *
 * @typedef {Object} AppointmentPricing
 * @property {boolean} [isEstimate] - Server-owned estimate flag; estimates cannot be collected as payment
 * @see OrderPricing for the remaining breakdown fields
 */
exports.AppointmentPricingSchema = order_schema_1.OrderPricingSchema.safeExtend({
    isEstimate: zod_1.default.boolean().optional().describe("Server-owned estimate flag; estimates cannot be collected as payment"),
});
// ============================================================================
// SERVICE APPOINTMENT SCHEMA
// ============================================================================
/**
 * Service Appointment schema.
 * Represents a scheduled appointment for a service.
 *
 * @typedef {Object} ServiceAppointment
 * @property {CatalogTransactionCreationOrigin} [creationOrigin] - Where the appointment was created (read-only)
 * @property {boolean} paymentLinkRequested - Send the customer a payment link automatically when the appointment is created (create only)
 * @property {string} businessServiceId - ID of the service being booked
 * @property {string|null} [locationId] - Business location ID
 * @property {ServiceEventVenue} [eventVenue] - Current published venue of the booked event (read-only)
 * @property {string|null} [channelId] - Channel ID for multi-channel bookings
 * @property {string} customerId - Customer ID
 * @property {string|null} [customerMembershipId] - Customer membership selected to cover this appointment
 * @property {string} [customerName] - Customer's full name
 * @property {string} [customerEmail] - Customer's email address
 * @property {number} startTime - Appointment start time (Unix timestamp)
 * @property {number} [endTime] - Appointment end time (Unix timestamp)
 * @property {number} [duration] - Duration in minutes
 * @property {number} [totalPrice] - Total price for the service
 * @property {AppointmentPricing} [pricing] - Detailed pricing breakdown
 * @property {number} depositPaid - Deposit amount paid
 * @property {PaymentStatus} paymentStatus - Payment state of the appointment charge (read-only)
 * @property {AppointmentStatus} status - Current appointment status
 * @property {string|null} [providerId] - Assigned provider ID (ServicePerson ID)
 * @property {string|null} [serviceProviderId] - Service-provider assignment ID
 * @property {number|null} [slotIndex] - Slot index for concurrent bookings
 * @property {string|null} [scheduleEntryId] - Timetable or event entry selected for this appointment
 * @property {string|null} [occurrenceKey] - Identity of the exact scheduled occurrence
 * @property {string|null} [assignedUserAccountId] - User account managing the appointment
 * @property {string|null} [calendarId] - Calendar ID where appointment is stored
 * @property {string|null} [calendarEventId] - External calendar event ID
 * @property {CalendarProvider|null} [calendarProvider] - Calendar provider type
 * @property {string|null} [cancelReason] - Reason for cancellation
 * @property {string|null} [serviceConversationConfigId] - Configuration ID for service conversation
 * @property {ExternalRef|null} [externalRef] - External system reference
 * @property {Record<string, any>|null} [metadata] - Additional appointment metadata
 * @property {ServiceAppointmentCheckIn|null} [checkIn] - The attendee's check-in; null until checked in (read-only)
 */
exports.ServiceAppointmentSchema = base_schema_1.BaseModelSchema.safeExtend({
    creationOrigin: business_definitions_1.CatalogTransactionCreationOriginSchema.optional(),
    paymentLinkRequested: zod_1.default.boolean().default(false).describe("Send the customer a payment link automatically when the transaction is created"),
    businessServiceId: zod_1.default.string().describe("ID of the service being booked"),
    locationId: zod_1.default.string().nullable().optional().describe("Business location ID"),
    eventVenue: service_event_venue_schema_1.ServiceEventVenueSchema.optional().describe("Read-only current published venue, resolved by the server; never accepted on appointment creation or updates"),
    channelId: zod_1.default.string().nullable().optional().describe("Channel ID for multi-channel bookings (e.g., web, marketplace, partner)"),
    customerId: zod_1.default.string().describe("Customer ID if registered"),
    customerMembershipId: zod_1.default.uuid().nullable().optional().describe("Customer membership selected to cover this appointment"),
    customerName: zod_1.default.string().optional().describe("Customer's full name"),
    customerEmail: zod_1.default.email().optional().describe("Customer's email address"),
    startTime: zod_1.default.number().describe("Appointment start time as Unix timestamp"),
    endTime: zod_1.default.number().optional().describe("Appointment end time as Unix timestamp"),
    duration: zod_1.default.number().int().positive().default(30).optional().describe("Duration in minutes"),
    totalPrice: zod_1.default.number().nonnegative().default(0).optional().describe("Total price for the service"),
    pricing: exports.AppointmentPricingSchema.optional().describe("Detailed pricing breakdown for the appointment"),
    depositPaid: zod_1.default.number().nonnegative().default(0).describe("Deposit amount paid"),
    paymentStatus: zod_1.default.enum(type_definitions_1.PaymentStatus).default(type_definitions_1.PaymentStatus.PENDING).describe("Payment state for the appointment charge. Managed by the platform; read-only."),
    status: zod_1.default.enum(type_definitions_1.AppointmentStatus).default(type_definitions_1.AppointmentStatus.PENDING).describe("Current appointment status"),
    providerId: zod_1.default.string().nullable().optional().describe("Assigned ServicePerson ID, or the organization ID for the private scheduling scope of a flexible solo-business appointment"),
    serviceProviderId: zod_1.default.string().nullable().optional().describe("Service-provider assignment ID used for pricing/duration overrides"),
    slotIndex: zod_1.default.number().int().nonnegative().nullable().optional().describe("Slot index for concurrent bookings (0-based, null = single booking)"),
    scheduleEntryId: zod_1.default.string().nullable().optional().describe("Stable timetable or event entry selected for this appointment"),
    occurrenceKey: zod_1.default.string().nullable().optional().describe("Deterministic identity of the exact scheduled occurrence"),
    // Calendar Integration
    assignedUserAccountId: zod_1.default.string().nullable().optional().describe("User account managing the appointment"),
    calendarId: zod_1.default.string().nullable().optional().describe("Calendar ID where appointment is stored"),
    calendarEventId: zod_1.default.string().nullable().optional().describe("External calendar event ID"),
    calendarProvider: zod_1.default.enum(type_definitions_1.CalendarProvider).nullable().optional().describe("Calendar provider type"),
    cancelReason: zod_1.default.string().nullable().optional().describe("Reason for cancellation, if applicable"),
    serviceConversationConfigId: zod_1.default.string().nullable().optional().describe("Configuration ID for service conversation"),
    externalRef: type_definitions_1.ExternalRefSchema.nullable().optional().describe("External system reference (when imported/synced from Calendly, Acuity, etc.)"),
    metadata: zod_1.default.record(zod_1.default.string(), zod_1.default.any()).nullable().optional().describe("Additional metadata for appointment-specific extensions and integrations"),
    checkIn: service_check_in_schema_1.ServiceAppointmentCheckInSchema.nullable().optional().describe("The attendee's check-in; null until checked in. Set only through check-in; read-only."),
});
// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================
/**
 * Schema for creating a new service appointment.
 * Omits auto-generated fields, the platform-managed creation origin, event venue,
 * payment status and check-in, and cancelReason (set during cancellation).
 */
exports.CreateServiceAppointmentSchema = exports.ServiceAppointmentSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    creationOrigin: true,
    eventVenue: true,
    paymentStatus: true,
    cancelReason: true,
    checkIn: true,
});
/**
 * Schema for updating an existing service appointment.
 * All fields optional except id (required). Includes cancelReason for cancellation updates.
 * paymentLinkRequested applies only when the appointment is created.
 */
exports.UpdateServiceAppointmentSchema = (0, update_schema_utils_1.withoutUpdateDefaults)(exports.CreateServiceAppointmentSchema.omit({ paymentLinkRequested: true }).partial().safeExtend({
    id: zod_1.default.string().describe("Unique identifier of the ServiceAppointment to update"),
    cancelReason: zod_1.default.string().nullable().optional().describe("Reason for cancellation, if applicable"),
}));
