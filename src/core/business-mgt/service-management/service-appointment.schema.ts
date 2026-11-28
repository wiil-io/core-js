import z from "zod";
import { BaseModelSchema } from "../../base.schema";
import { AppointmentStatus, CalendarProvider, ExternalRefSchema, PaymentStatus } from "../../type-definitions";
import { CatalogTransactionCreationOriginSchema } from "../../type-definitions/business-definitions";
import { OrderPricingSchema } from "../order.schema";
import { withoutUpdateDefaults } from "../../utils/update-schema.utils";
import { ServiceAppointmentCheckInSchema } from "./service-check-in.schema";
import { ServiceEventVenueSchema } from "./service-event-venue.schema";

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
export const AppointmentPricingSchema = OrderPricingSchema.safeExtend({
    isEstimate: z.boolean().optional().describe("Server-owned estimate flag; estimates cannot be collected as payment"),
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
export const ServiceAppointmentSchema = BaseModelSchema.safeExtend({
    creationOrigin: CatalogTransactionCreationOriginSchema.optional(),
    paymentLinkRequested: z.boolean().default(false).describe("Send the customer a payment link automatically when the transaction is created"),
    businessServiceId: z.string().describe("ID of the service being booked"),
    locationId: z.string().nullable().optional().describe("Business location ID"),
    eventVenue: ServiceEventVenueSchema.optional().describe("Read-only current published venue, resolved by the server; never accepted on appointment creation or updates"),
    channelId: z.string().nullable().optional().describe("Channel ID for multi-channel bookings (e.g., web, marketplace, partner)"),
    customerId: z.string().describe("Customer ID if registered"),
    customerMembershipId: z.uuid().nullable().optional().describe("Customer membership selected to cover this appointment"),
    customerName: z.string().optional().describe("Customer's full name"),
    customerEmail: z.email().optional().describe("Customer's email address"),
    startTime: z.number().describe("Appointment start time as Unix timestamp"),
    endTime: z.number().optional().describe("Appointment end time as Unix timestamp"),
    duration: z.number().int().positive().default(30).optional().describe("Duration in minutes"),
    totalPrice: z.number().nonnegative().default(0).optional().describe("Total price for the service"),
    pricing: AppointmentPricingSchema.optional().describe("Detailed pricing breakdown for the appointment"),
    depositPaid: z.number().nonnegative().default(0).describe("Deposit amount paid"),
    paymentStatus: z.enum(PaymentStatus).default(PaymentStatus.PENDING).describe("Payment state for the appointment charge. Managed by the platform; read-only."),
    status: z.enum(AppointmentStatus).default(AppointmentStatus.PENDING).describe("Current appointment status"),
    providerId: z.string().nullable().optional().describe("Assigned ServicePerson ID, or the organization ID for the private scheduling scope of a flexible solo-business appointment"),
    serviceProviderId: z.string().nullable().optional().describe("Service-provider assignment ID used for pricing/duration overrides"),
    slotIndex: z.number().int().nonnegative().nullable().optional().describe("Slot index for concurrent bookings (0-based, null = single booking)"),
    scheduleEntryId: z.string().nullable().optional().describe("Stable timetable or event entry selected for this appointment"),
    occurrenceKey: z.string().nullable().optional().describe("Deterministic identity of the exact scheduled occurrence"),

    // Calendar Integration
    assignedUserAccountId: z.string().nullable().optional().describe("User account managing the appointment"),
    calendarId: z.string().nullable().optional().describe("Calendar ID where appointment is stored"),
    calendarEventId: z.string().nullable().optional().describe("External calendar event ID"),
    calendarProvider: z.enum(CalendarProvider).nullable().optional().describe("Calendar provider type"),
    cancelReason: z.string().nullable().optional().describe("Reason for cancellation, if applicable"),
    serviceConversationConfigId: z.string().nullable().optional().describe("Configuration ID for service conversation"),
    externalRef: ExternalRefSchema.nullable().optional().describe("External system reference (when imported/synced from Calendly, Acuity, etc.)"),
    metadata: z.record(z.string(), z.any()).nullable().optional().describe("Additional metadata for appointment-specific extensions and integrations"),
    checkIn: ServiceAppointmentCheckInSchema.nullable().optional().describe("The attendee's check-in; null until checked in. Set only through check-in; read-only."),
});

// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================

/**
 * Schema for creating a new service appointment.
 * Omits auto-generated fields, the platform-managed creation origin, event venue,
 * payment status and check-in, and cancelReason (set during cancellation).
 */
export const CreateServiceAppointmentSchema = ServiceAppointmentSchema.omit({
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
export const UpdateServiceAppointmentSchema = withoutUpdateDefaults(CreateServiceAppointmentSchema.omit({ paymentLinkRequested: true }).partial().safeExtend({
    id: z.string().describe("Unique identifier of the ServiceAppointment to update"),
    cancelReason: z.string().nullable().optional().describe("Reason for cancellation, if applicable"),
}));

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type AppointmentPricing = z.infer<typeof AppointmentPricingSchema>;
export type ServiceAppointment = z.infer<typeof ServiceAppointmentSchema>;
export type CreateServiceAppointment = z.input<typeof CreateServiceAppointmentSchema>;
export type UpdateServiceAppointment = z.input<typeof UpdateServiceAppointmentSchema>;

// ============================================================================
// QUERY OPTIONS
// ============================================================================

/**
 * Service appointment filter options.
 * @interface ServiceAppointmentFilters
 */
export interface ServiceAppointmentFilters {
    /** Text search across customer name/email */
    search?: string;
    /** Filter by location ID */
    locationId?: string;
    /** Filter by channel ID */
    channelId?: string;
    /** Filter by appointment status(es) */
    status?: AppointmentStatus[];
    /** Filter by service ID */
    businessServiceId?: string;
    /** Filter by customer ID */
    customerId?: string;
    /** Filter by assigned user account ID */
    assignedUserAccountId?: string;
    /** Filter by calendar provider(s) */
    calendarProvider?: CalendarProvider[];
    /** Filter by external source */
    externalSource?: string;
    /** Filter by date range (Unix timestamps) */
    dateRange?: { start?: number; end?: number };
}
