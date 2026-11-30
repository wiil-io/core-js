"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServiceCheckInSettingsSchema = exports.ServiceAppointmentCheckInSchema = exports.ServiceCheckInAttendance = exports.ServiceAppointmentCheckInMethod = void 0;
const zod_1 = __importDefault(require("zod"));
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
var ServiceAppointmentCheckInMethod;
(function (ServiceAppointmentCheckInMethod) {
    /** Staff checked the attendee in, for example from the class roster */
    ServiceAppointmentCheckInMethod["STAFF"] = "staff";
    /** The member's QR access pass was scanned at the class */
    ServiceAppointmentCheckInMethod["QR_PASS"] = "qr_pass";
    /** The attendee, or their guardian, found their name on the location's check-in kiosk */
    ServiceAppointmentCheckInMethod["KIOSK"] = "kiosk";
    /** The member checked in from the customer portal, at the location */
    ServiceAppointmentCheckInMethod["SELF_PORTAL"] = "self_portal";
    /** Attendance recorded by the appointment's linked external provider */
    ServiceAppointmentCheckInMethod["EXTERNAL"] = "external";
})(ServiceAppointmentCheckInMethod || (exports.ServiceAppointmentCheckInMethod = ServiceAppointmentCheckInMethod = {}));
/**
 * Whether a class admits attendees who did not book first. With `open`, checking in to an
 * occurrence the attendee has no booking for creates the booking and checks it in.
 * @enum {string}
 */
var ServiceCheckInAttendance;
(function (ServiceCheckInAttendance) {
    /** A booking must exist before check-in; without one the check-in is refused */
    ServiceCheckInAttendance["BOOKING_REQUIRED"] = "booking_required";
    /** Checking in creates the booking when there is none */
    ServiceCheckInAttendance["OPEN"] = "open";
})(ServiceCheckInAttendance || (exports.ServiceCheckInAttendance = ServiceCheckInAttendance = {}));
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
exports.ServiceAppointmentCheckInSchema = zod_1.default.object({
    checkedInAt: zod_1.default.number().int().positive().describe("When the attendee checked in (ms)"),
    checkedInBy: zod_1.default.string().min(1).describe("Staff user account, or the member's actor for a pass scan"),
    method: zod_1.default.enum(ServiceAppointmentCheckInMethod).describe("How the attendee was checked in"),
    accessEventId: zod_1.default.string().min(1).nullable().describe("The membership access event of the scan that checked them in"),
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
exports.ServiceCheckInSettingsSchema = zod_1.default.object({
    requireConfirmedBooking: zod_1.default.boolean().default(false)
        .describe("Refuse check-in on a booking that is still pending"),
    opensMinutesBefore: zod_1.default.number().int().min(0).max(1440).default(60)
        .describe("Check-in opens this many minutes before the start"),
    closesMinutesAfterEnd: zod_1.default.number().int().min(0).max(1440).default(0)
        .describe("Check-in closes this many minutes after the end; 0 closes it when the class ends"),
    attendance: zod_1.default.enum(ServiceCheckInAttendance).default(ServiceCheckInAttendance.BOOKING_REQUIRED)
        .describe("booking_required: attendees must book first. open: checking in creates the booking"),
});
