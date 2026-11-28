import z from "zod";

/**
 * @fileoverview Service check-in schema definitions.
 * @module business-mgt/service-check-in
 *
 * Class and service check-in: an attendee's arrival at a booked class or appointment,
 * recorded on the appointment. A service configures when and how its bookings accept check-in.
 */

// ============================================================================
// ENUMS
// ============================================================================

/**
 * How an attendee was checked in.
 * @enum {string}
 */
export enum ServiceAppointmentCheckInMethod {
    /** Staff checked the attendee in, for example from the class roster */
    STAFF = "staff",
    /** The member's QR access pass was scanned at the class */
    QR_PASS = "qr_pass",
    /** The attendee, or their guardian, found their name on the location's check-in kiosk */
    KIOSK = "kiosk",
    /** The member checked in from the customer portal, at the location */
    SELF_PORTAL = "self_portal",
    /** Attendance recorded by the appointment's linked external provider */
    EXTERNAL = "external",
}

/**
 * Whether a class admits attendees who did not book first. With `open`, checking in to an
 * occurrence the attendee has no booking for creates the booking and checks it in.
 * @enum {string}
 */
export enum ServiceCheckInAttendance {
    /** A booking must exist before check-in; without one the check-in is refused */
    BOOKING_REQUIRED = "booking_required",
    /** Checking in creates the booking when there is none */
    OPEN = "open",
}

// ============================================================================
// APPOINTMENT CHECK-IN
// ============================================================================

/**
 * An appointment's check-in; null until the attendee has checked in. Set by the platform
 * through check-in only; read-only.
 * @typedef {Object} ServiceAppointmentCheckIn
 * @property {number} checkedInAt - When the attendee checked in (Unix milliseconds)
 * @property {string} checkedInBy - Staff user account, or the member's actor for a pass scan
 * @property {ServiceAppointmentCheckInMethod} method - How the attendee was checked in
 * @property {string|null} accessEventId - Membership access event of the scan that checked them in
 */
export const ServiceAppointmentCheckInSchema = z.object({
    checkedInAt: z.number().int().positive().describe("When the attendee checked in (ms)"),
    checkedInBy: z.string().min(1).describe("Staff user account, or the member's actor for a pass scan"),
    method: z.enum(ServiceAppointmentCheckInMethod).describe("How the attendee was checked in"),
    accessEventId: z.string().min(1).nullable().describe("The membership access event of the scan that checked them in"),
});

// ============================================================================
// CHECK-IN SETTINGS
// ============================================================================

/**
 * When and how a class or service accepts check-in. Absent settings use the defaults.
 * @typedef {Object} ServiceCheckInSettings
 * @property {boolean} requireConfirmedBooking - Refuse check-in on a booking that is still pending
 * @property {number} opensMinutesBefore - Check-in opens this many minutes before the start (0-1440)
 * @property {number} closesMinutesAfterEnd - Check-in closes this many minutes after the end (0-1440); 0 closes it when the class ends
 * @property {ServiceCheckInAttendance} attendance - Whether attendees must book before checking in
 */
export const ServiceCheckInSettingsSchema = z.object({
    requireConfirmedBooking: z.boolean().default(false)
        .describe("Refuse check-in on a booking that is still pending"),
    opensMinutesBefore: z.number().int().min(0).max(1440).default(60)
        .describe("Check-in opens this many minutes before the start"),
    closesMinutesAfterEnd: z.number().int().min(0).max(1440).default(0)
        .describe("Check-in closes this many minutes after the end; 0 closes it when the class ends"),
    attendance: z.enum(ServiceCheckInAttendance).default(ServiceCheckInAttendance.BOOKING_REQUIRED)
        .describe("booking_required: attendees must book first. open: checking in creates the booking"),
});

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type ServiceAppointmentCheckIn = z.infer<typeof ServiceAppointmentCheckInSchema>;
export type ServiceCheckInSettings = z.infer<typeof ServiceCheckInSettingsSchema>;
