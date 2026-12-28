import { z } from "zod";
import { BaseModelSchema } from "../../base.schema";
import { BusinessIntegrationProvider, ReservationSettingType } from "../../type-definitions";
import { withoutUpdateDefaults } from "../../utils/update-schema.utils";
import { RoomPriceManager } from "./room-rates/room-price-management.schema";
import { RoomSeasonSchema } from "./room-rates/room-season.schema";

/**
 * @fileoverview Reservation settings schema definitions.
 * @module business-mgt/reservation-mgt/reservation-settings
 */

// ============================================================================
// CUSTOMER ACTIVITY POLICY
// ============================================================================

/**
 * Customer reservation creation limit.
 * Caps how many new reservations one customer may create within a rolling window.
 */
const ReservationCreationLimitSchema = z.object({
    maxCount: z.number().int().positive().describe("Maximum new reservations admitted during the rolling window; retries do not count again."),
    windowMinutes: z.number().int().positive().describe("Rolling lookback in minutes, independent of calendar dates and business timezone."),
}).strict().describe("Rolling-window limit on new reservations per customer");

/**
 * Customer reservation activity policy.
 * A supplied policy is a complete replacement: both fields are required, with no defaults.
 * Cancellation releases outstanding allowance but does not erase creation history.
 */
const ReservationCustomerActivityPolicySchema = z.object({
    creationLimits: z.array(ReservationCreationLimitSchema)
        .describe("All rolling creation limits apply; an empty array configures no creation limit. Only one limit per windowMinutes value.")
        .superRefine((limits, ctx) => {
            const windows = new Set<number>();
            limits.forEach((limit, index) => {
                if (windows.has(limit.windowMinutes)) {
                    ctx.addIssue({
                        code: "custom",
                        path: [index, "windowMinutes"],
                        message: "Only one creation limit may be configured for each rolling window",
                    });
                }
                windows.add(limit.windowMinutes);
            });
        }),
    maxOutstanding: z.number().int().positive().nullable().describe("Maximum simultaneous outstanding reservations per customer; null configures no outstanding limit."),
}).strict().describe("Per-customer reservation creation and outstanding limits");

/** The policy applied when a settings record does not configure one. */
const defaultCustomerActivityPolicy = () => ({
    creationLimits: [{ maxCount: 2, windowMinutes: 60 }, { maxCount: 3, windowMinutes: 1440 }],
    maxOutstanding: 2,
});

// ============================================================================
// RENTAL LATE FEE POLICY
// ============================================================================

/**
 * Rental late fee policy schema.
 * One fixed fee assessed when a rental is returned after its scheduled end plus the grace period.
 * A supplied policy replaces the whole policy; an absent or disabled policy assesses no fee.
 *
 * @typedef {Object} RentalLateFeePolicy
 * @property {boolean} enabled - Whether late returns are charged a fee
 * @property {number} graceMinutes - Minutes after the scheduled return before the fee applies
 * @property {number} amount - Fixed fee amount; must be positive when the policy is enabled
 */
export const RentalLateFeePolicySchema = z.object({
    enabled: z.boolean().default(false).describe("Whether a rental returned late is charged the late fee."),
    graceMinutes: z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER).default(0).describe("Minutes after the scheduled return before the late fee applies."),
    amount: z.number().finite().nonnegative().default(0).describe("One fixed fee in the organization's transaction currency; not a recurring hourly charge. Must be positive when the policy is enabled."),
}).refine(value => !value.enabled || value.amount > 0, {
    path: ["amount"],
    message: "An enabled rental late fee requires a positive amount",
}).describe("Fixed late fee charged for rentals returned after the grace period");

// ============================================================================
// CATALOG EXTERNAL MASTER
// ============================================================================

/**
 * Integration that masters the table, room, and rental catalogs.
 * Read-only: assigned through the dedicated catalog external master request, never through settings writes.
 */
const ReservationCatalogExternalMasterSchema = z.object({
    provider: z.enum(BusinessIntegrationProvider).describe("Integration provider that masters the catalog."),
    integrationConfigId: z.string().min(1).describe("Business integration configuration of the master."),
    assignedAt: z.number().int().positive().describe("When the master was assigned."),
}).describe("Connected integration that masters the reservation catalogs");

// ============================================================================
// SETTINGS DETAIL SCHEMAS
// ============================================================================

/**
 * Table reservation settings schema.
 * Configures customer limits, catalog visibility, slot duration, turnover, party limits,
 * booking window, table holds, and waitlist for table reservations.
 *
 * @typedef {Object} TableReservationSettings
 * @property {Object} customerActivityPolicy - Per-customer reservation limits
 * @property {boolean} disableWebCatalog - Whether the public web catalog is disabled
 * @property {ReservationSettingType} settingType - Table reservation mode
 * @property {number} defaultDurationMinutes - Default table reservation duration
 * @property {number} turnoverMinutes - Buffer between reservations
 * @property {number} slotIntervalMinutes - Slot interval for availability generation
 * @property {number} [maxPartySize] - Maximum party size allowed
 * @property {number} advanceBookingDays - Number of days ahead that guests can book
 * @property {number} tableHoldMinutes - Minutes before a booking that its table shows as held
 * @property {boolean} waitlistEnabled - Whether parties can join the waitlist
 */
export const TableReservationSettingsSchema = z.object({
    customerActivityPolicy: ReservationCustomerActivityPolicySchema.default(defaultCustomerActivityPolicy).describe("Customer table reservation limits; omitted uses the organization creation defaults."),
    disableWebCatalog: z.boolean().default(false).describe("Disable the public table reservation web catalog."),
    settingType: z.enum(ReservationSettingType).default(ReservationSettingType.CAPACITY).describe("Reservation mode: capacity-based or resource-specific"),
    defaultDurationMinutes: z.number().int().positive().default(90).describe("Default table reservation duration"),
    turnoverMinutes: z.number().int().nonnegative().default(15).describe("Buffer between reservations"),
    slotIntervalMinutes: z.number().int().positive().default(15).describe("Time intervals for available reservation slots"),
    maxPartySize: z.number().int().positive().nullable().optional().describe("Maximum party size allowed"),
    advanceBookingDays: z.number().int().positive().default(30).describe("How far ahead guests can book"),
    tableHoldMinutes: z.number().int().nonnegative().default(45).describe("A booked table shows as held this many minutes before the booking starts."),
    waitlistEnabled: z.boolean().default(false).describe("Whether parties can join the waitlist."),
}).describe("Table reservation behavior for an organization or location");

/**
 * Room reservation settings schema.
 * Configures customer limits, catalog visibility, stay length, check-in/check-out defaults,
 * booking window, seasons, and who manages prices for room reservations.
 *
 * @typedef {Object} RoomReservationSettings
 * @property {Object} customerActivityPolicy - Per-customer reservation limits
 * @property {boolean} disableWebCatalog - Whether the public web catalog is disabled
 * @property {string} checkInTime - Default check-in time in HH:mm format
 * @property {string} checkOutTime - Default check-out time in HH:mm format
 * @property {number} minStayNights - Minimum nights per booking
 * @property {number} [maxStayNights] - Maximum nights per booking
 * @property {number} advanceBookingDays - Number of days ahead that guests can book
 * @property {RoomSeason[]} [seasons] - Seasons offered when setting up room prices
 * @property {RoomPriceManager|null} [pricesManagedBy] - Who manages room prices, closed nights, and stay rules
 * @property {string|null} [externalRatePlanId] - Imported rate plan sold while an external system manages prices
 */
export const RoomReservationSettingsSchema = z.object({
    customerActivityPolicy: ReservationCustomerActivityPolicySchema.default(defaultCustomerActivityPolicy).describe("Customer room reservation limits; omitted uses the organization creation defaults."),
    disableWebCatalog: z.boolean().default(false).describe("Disable the public room reservation web catalog."),
    checkInTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/).default("15:00").describe("Default check-in time (HH:mm)"),
    checkOutTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/).default("11:00").describe("Default check-out time (HH:mm)"),
    minStayNights: z.number().int().positive().default(1).describe("Minimum nights per booking"),
    maxStayNights: z.number().int().positive().nullable().optional().describe("Maximum nights per booking"),
    advanceBookingDays: z.number().int().positive().default(90).describe("How far ahead guests can book"),
    seasons: z.array(RoomSeasonSchema).max(50).optional().describe("Seasons offered when setting up room prices; supplied replaces the complete list."),
    pricesManagedBy: z.enum(RoomPriceManager).nullable().optional().describe("Who manages room prices, closed nights, and stay rules. Null or absent on a location inherits the organization's choice; on the organization it follows the room catalog's external master."),
    externalRatePlanId: z.string().min(1).nullable().optional().describe("Imported rate plan sold while the external system manages prices, and the rate a booking is sent on."),
}).describe("Room reservation behavior for an organization or location");

/**
 * Rental reservation settings schema.
 * Configures late fees, customer limits, catalog visibility, waiver requirements, identity verification,
 * and deposits. Rental pricing is defined on each rental resource.
 *
 * @typedef {Object} RentalReservationSettings
 * @property {RentalLateFeePolicy} [lateFeePolicy] - Late fee for rentals returned after the grace period
 * @property {Object} customerActivityPolicy - Per-customer reservation limits
 * @property {boolean} disableWebCatalog - Whether the public web catalog is disabled
 * @property {boolean} requireWaiver - Whether waiver signature is required
 * @property {boolean} requireIdVerification - Whether identity verification is required
 * @property {number} [defaultDepositPercent] - Default security deposit percentage
 */
export const RentalReservationSettingsSchema = z.object({
    lateFeePolicy: RentalLateFeePolicySchema.optional().describe("Late fee for rentals returned after the grace period. Absent or disabled assesses no fee; supplied replaces the whole policy."),
    customerActivityPolicy: ReservationCustomerActivityPolicySchema.default(defaultCustomerActivityPolicy).describe("Customer rental reservation limits; omitted uses the organization creation defaults."),
    disableWebCatalog: z.boolean().default(false).describe("Disable the public rental reservation web catalog."),
    requireWaiver: z.boolean().default(false).describe("Require waiver signature"),
    requireIdVerification: z.boolean().default(false).describe("Require ID verification"),
    defaultDepositPercent: z.number().nonnegative().max(100).nullable().optional().describe("Default security deposit percentage"),
}).describe("Rental reservation behavior for an organization or location");

// ============================================================================
// SETTINGS DETAIL UPDATE SCHEMAS
// ============================================================================

const replacePolicyDescription = "Omitted preserves the current policy; supplied replaces the complete policy.";

/**
 * Partial table reservation settings update.
 * Omitted fields are left unchanged; no defaults are applied.
 */
export const UpdateTableReservationSettingsSchema = TableReservationSettingsSchema.partial().extend({
    customerActivityPolicy: ReservationCustomerActivityPolicySchema.optional().describe(replacePolicyDescription),
    disableWebCatalog: TableReservationSettingsSchema.shape.disableWebCatalog.removeDefault().optional().describe("Whether the public table reservation catalog is disabled."),
    settingType: TableReservationSettingsSchema.shape.settingType.removeDefault().optional().describe("Capacity-based or resource-specific table reservation mode."),
    defaultDurationMinutes: TableReservationSettingsSchema.shape.defaultDurationMinutes.removeDefault().optional().describe("Default table reservation duration in minutes."),
    turnoverMinutes: TableReservationSettingsSchema.shape.turnoverMinutes.removeDefault().optional().describe("Reset buffer between table reservations in minutes."),
    slotIntervalMinutes: TableReservationSettingsSchema.shape.slotIntervalMinutes.removeDefault().optional().describe("Interval between offered reservation start times in minutes."),
    advanceBookingDays: TableReservationSettingsSchema.shape.advanceBookingDays.removeDefault().optional().describe("Maximum number of days guests may book ahead."),
    tableHoldMinutes: TableReservationSettingsSchema.shape.tableHoldMinutes.removeDefault().optional().describe("Minutes before a booking that its table shows as held."),
    waitlistEnabled: TableReservationSettingsSchema.shape.waitlistEnabled.removeDefault().optional().describe("Whether parties can join the waitlist."),
}).describe("Partial table reservation settings update");

/**
 * Partial room reservation settings update.
 * Omitted fields are left unchanged; no defaults are applied.
 */
export const UpdateRoomReservationSettingsSchema = RoomReservationSettingsSchema.partial().extend({
    customerActivityPolicy: ReservationCustomerActivityPolicySchema.optional().describe(replacePolicyDescription),
    disableWebCatalog: RoomReservationSettingsSchema.shape.disableWebCatalog.removeDefault().optional().describe("Whether the public room reservation catalog is disabled."),
    checkInTime: RoomReservationSettingsSchema.shape.checkInTime.removeDefault().optional().describe("Default local check-in time in HH:mm format."),
    checkOutTime: RoomReservationSettingsSchema.shape.checkOutTime.removeDefault().optional().describe("Default local check-out time in HH:mm format."),
    minStayNights: RoomReservationSettingsSchema.shape.minStayNights.removeDefault().optional().describe("Minimum permitted stay in nights."),
    advanceBookingDays: RoomReservationSettingsSchema.shape.advanceBookingDays.removeDefault().optional().describe("Maximum number of days guests may book ahead."),
}).describe("Partial room reservation settings update");

/**
 * Partial rental reservation settings update.
 * Omitted fields are left unchanged; no defaults are applied.
 */
export const UpdateRentalReservationSettingsSchema = RentalReservationSettingsSchema.partial().extend({
    lateFeePolicy: RentalLateFeePolicySchema.optional().describe(replacePolicyDescription),
    customerActivityPolicy: ReservationCustomerActivityPolicySchema.optional().describe(replacePolicyDescription),
    disableWebCatalog: RentalReservationSettingsSchema.shape.disableWebCatalog.removeDefault().optional().describe("Whether the public rental reservation catalog is disabled."),
    requireWaiver: RentalReservationSettingsSchema.shape.requireWaiver.removeDefault().optional().describe("Whether rental pickup requires a signed waiver."),
    requireIdVerification: RentalReservationSettingsSchema.shape.requireIdVerification.removeDefault().optional().describe("Whether rental pickup requires identity verification."),
}).describe("Partial rental reservation settings update");

// ============================================================================
// RESERVATION SETTINGS SCHEMA
// ============================================================================

/**
 * Reservation settings schema.
 * Stores organization-wide or location-level reservation configuration for table, room, and rental bookings.
 *
 * @typedef {Object} ReservationSettings
 * @property {string} [locationId] - Business location for these settings (null for organization-wide defaults)
 * @property {TableReservationSettings} [table] - Table reservation settings
 * @property {RoomReservationSettings} [room] - Room reservation settings
 * @property {RentalReservationSettings} [rental] - Rental reservation settings
 * @property {boolean} supportTableReservations - Whether table reservations are supported
 * @property {boolean} supportRoomReservations - Whether room reservations are supported
 * @property {boolean} supportRentalReservations - Whether rental reservations are supported
 * @property {Object} [externalMaster] - Integration that masters the reservation catalogs (read-only)
 */
export const ReservationSettingsSchema = BaseModelSchema.safeExtend({
    locationId: z.string().nullable().optional().describe("Business location ID for location-specific overrides. Null applies to organization-wide default reservation settings."),
    table: TableReservationSettingsSchema.nullable().optional().describe("Table reservation settings"),
    room: RoomReservationSettingsSchema.nullable().optional().describe("Room reservation settings"),
    rental: RentalReservationSettingsSchema.nullable().optional().describe("Rental reservation settings"),
    supportTableReservations: z.boolean().default(false).describe("Whether table reservations are supported at this location"),
    supportRoomReservations: z.boolean().default(false).describe("Whether room reservations are supported at this location"),
    supportRentalReservations: z.boolean().default(false).describe("Whether rental reservations are supported at this location"),
    externalMaster: ReservationCatalogExternalMasterSchema.nullable().optional().describe("Integration that masters the table, room, and rental catalogs. Read-only. Null or absent on a location inherits the organization-wide master; on the organization-wide record it means WIIL is the master."),
});

// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================

/**
 * Schema for creating reservation settings.
 * Omits auto-generated fields and the read-only catalog external master.
 */
export const CreateReservationSettingsSchema = ReservationSettingsSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    externalMaster: true,
});

/**
 * Schema for updating reservation settings.
 * All fields optional except id. Supplied table, room, and rental sections are partial:
 * omitted nested fields are left unchanged and no defaults are applied.
 */
export const UpdateReservationSettingsSchema = withoutUpdateDefaults(CreateReservationSettingsSchema.partial().extend({
    id: z.string().describe("Unique identifier of the reservation settings record to update."),
    table: UpdateTableReservationSettingsSchema.nullable().optional().describe("Partial table reservation settings update."),
    room: UpdateRoomReservationSettingsSchema.nullable().optional().describe("Partial room reservation settings update."),
    rental: UpdateRentalReservationSettingsSchema.nullable().optional().describe("Partial rental reservation settings update."),
}));

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type RentalLateFeePolicy = z.infer<typeof RentalLateFeePolicySchema>;
export type TableReservationSettings = z.infer<typeof TableReservationSettingsSchema>;
export type RoomReservationSettings = z.infer<typeof RoomReservationSettingsSchema>;
export type RentalReservationSettings = z.infer<typeof RentalReservationSettingsSchema>;
export type UpdateTableReservationSettings = z.input<typeof UpdateTableReservationSettingsSchema>;
export type UpdateRoomReservationSettings = z.input<typeof UpdateRoomReservationSettingsSchema>;
export type UpdateRentalReservationSettings = z.input<typeof UpdateRentalReservationSettingsSchema>;
export type ReservationSettings = z.infer<typeof ReservationSettingsSchema>;
export type CreateReservationSettings = z.input<typeof CreateReservationSettingsSchema>;
export type UpdateReservationSettings = z.input<typeof UpdateReservationSettingsSchema>;
