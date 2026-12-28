import { z } from "zod";
import { BusinessIntegrationProvider, ReservationSettingType } from "../../type-definitions";
import { RoomPriceManager } from "./room-rates/room-price-management.schema";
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
export declare const RentalLateFeePolicySchema: z.ZodObject<{
    enabled: z.ZodDefault<z.ZodBoolean>;
    graceMinutes: z.ZodDefault<z.ZodNumber>;
    amount: z.ZodDefault<z.ZodNumber>;
}, z.core.$strip>;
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
export declare const TableReservationSettingsSchema: z.ZodObject<{
    customerActivityPolicy: z.ZodDefault<z.ZodObject<{
        creationLimits: z.ZodArray<z.ZodObject<{
            maxCount: z.ZodNumber;
            windowMinutes: z.ZodNumber;
        }, z.core.$strict>>;
        maxOutstanding: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>>;
    disableWebCatalog: z.ZodDefault<z.ZodBoolean>;
    settingType: z.ZodDefault<z.ZodEnum<typeof ReservationSettingType>>;
    defaultDurationMinutes: z.ZodDefault<z.ZodNumber>;
    turnoverMinutes: z.ZodDefault<z.ZodNumber>;
    slotIntervalMinutes: z.ZodDefault<z.ZodNumber>;
    maxPartySize: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    advanceBookingDays: z.ZodDefault<z.ZodNumber>;
    tableHoldMinutes: z.ZodDefault<z.ZodNumber>;
    waitlistEnabled: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>;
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
export declare const RoomReservationSettingsSchema: z.ZodObject<{
    customerActivityPolicy: z.ZodDefault<z.ZodObject<{
        creationLimits: z.ZodArray<z.ZodObject<{
            maxCount: z.ZodNumber;
            windowMinutes: z.ZodNumber;
        }, z.core.$strict>>;
        maxOutstanding: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>>;
    disableWebCatalog: z.ZodDefault<z.ZodBoolean>;
    checkInTime: z.ZodDefault<z.ZodString>;
    checkOutTime: z.ZodDefault<z.ZodString>;
    minStayNights: z.ZodDefault<z.ZodNumber>;
    maxStayNights: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    advanceBookingDays: z.ZodDefault<z.ZodNumber>;
    seasons: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        firstDate: z.ZodISODate;
        lastDate: z.ZodISODate;
        percentChange: z.ZodNumber;
        repeatsYearly: z.ZodBoolean;
    }, z.core.$strip>>>;
    pricesManagedBy: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof RoomPriceManager>>>;
    externalRatePlanId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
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
export declare const RentalReservationSettingsSchema: z.ZodObject<{
    lateFeePolicy: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodDefault<z.ZodBoolean>;
        graceMinutes: z.ZodDefault<z.ZodNumber>;
        amount: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>;
    customerActivityPolicy: z.ZodDefault<z.ZodObject<{
        creationLimits: z.ZodArray<z.ZodObject<{
            maxCount: z.ZodNumber;
            windowMinutes: z.ZodNumber;
        }, z.core.$strict>>;
        maxOutstanding: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>>;
    disableWebCatalog: z.ZodDefault<z.ZodBoolean>;
    requireWaiver: z.ZodDefault<z.ZodBoolean>;
    requireIdVerification: z.ZodDefault<z.ZodBoolean>;
    defaultDepositPercent: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, z.core.$strip>;
/**
 * Partial table reservation settings update.
 * Omitted fields are left unchanged; no defaults are applied.
 */
export declare const UpdateTableReservationSettingsSchema: z.ZodObject<{
    maxPartySize: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    customerActivityPolicy: z.ZodOptional<z.ZodObject<{
        creationLimits: z.ZodArray<z.ZodObject<{
            maxCount: z.ZodNumber;
            windowMinutes: z.ZodNumber;
        }, z.core.$strict>>;
        maxOutstanding: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>>;
    disableWebCatalog: z.ZodOptional<z.ZodBoolean>;
    settingType: z.ZodOptional<z.ZodEnum<typeof ReservationSettingType>>;
    defaultDurationMinutes: z.ZodOptional<z.ZodNumber>;
    turnoverMinutes: z.ZodOptional<z.ZodNumber>;
    slotIntervalMinutes: z.ZodOptional<z.ZodNumber>;
    advanceBookingDays: z.ZodOptional<z.ZodNumber>;
    tableHoldMinutes: z.ZodOptional<z.ZodNumber>;
    waitlistEnabled: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
/**
 * Partial room reservation settings update.
 * Omitted fields are left unchanged; no defaults are applied.
 */
export declare const UpdateRoomReservationSettingsSchema: z.ZodObject<{
    maxStayNights: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    seasons: z.ZodOptional<z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        firstDate: z.ZodISODate;
        lastDate: z.ZodISODate;
        percentChange: z.ZodNumber;
        repeatsYearly: z.ZodBoolean;
    }, z.core.$strip>>>>;
    pricesManagedBy: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof RoomPriceManager>>>>;
    externalRatePlanId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    customerActivityPolicy: z.ZodOptional<z.ZodObject<{
        creationLimits: z.ZodArray<z.ZodObject<{
            maxCount: z.ZodNumber;
            windowMinutes: z.ZodNumber;
        }, z.core.$strict>>;
        maxOutstanding: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>>;
    disableWebCatalog: z.ZodOptional<z.ZodBoolean>;
    checkInTime: z.ZodOptional<z.ZodString>;
    checkOutTime: z.ZodOptional<z.ZodString>;
    minStayNights: z.ZodOptional<z.ZodNumber>;
    advanceBookingDays: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
/**
 * Partial rental reservation settings update.
 * Omitted fields are left unchanged; no defaults are applied.
 */
export declare const UpdateRentalReservationSettingsSchema: z.ZodObject<{
    defaultDepositPercent: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    lateFeePolicy: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodDefault<z.ZodBoolean>;
        graceMinutes: z.ZodDefault<z.ZodNumber>;
        amount: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>;
    customerActivityPolicy: z.ZodOptional<z.ZodObject<{
        creationLimits: z.ZodArray<z.ZodObject<{
            maxCount: z.ZodNumber;
            windowMinutes: z.ZodNumber;
        }, z.core.$strict>>;
        maxOutstanding: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>>;
    disableWebCatalog: z.ZodOptional<z.ZodBoolean>;
    requireWaiver: z.ZodOptional<z.ZodBoolean>;
    requireIdVerification: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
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
export declare const ReservationSettingsSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    table: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        customerActivityPolicy: z.ZodDefault<z.ZodObject<{
            creationLimits: z.ZodArray<z.ZodObject<{
                maxCount: z.ZodNumber;
                windowMinutes: z.ZodNumber;
            }, z.core.$strict>>;
            maxOutstanding: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>>;
        disableWebCatalog: z.ZodDefault<z.ZodBoolean>;
        settingType: z.ZodDefault<z.ZodEnum<typeof ReservationSettingType>>;
        defaultDurationMinutes: z.ZodDefault<z.ZodNumber>;
        turnoverMinutes: z.ZodDefault<z.ZodNumber>;
        slotIntervalMinutes: z.ZodDefault<z.ZodNumber>;
        maxPartySize: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        advanceBookingDays: z.ZodDefault<z.ZodNumber>;
        tableHoldMinutes: z.ZodDefault<z.ZodNumber>;
        waitlistEnabled: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>>;
    room: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        customerActivityPolicy: z.ZodDefault<z.ZodObject<{
            creationLimits: z.ZodArray<z.ZodObject<{
                maxCount: z.ZodNumber;
                windowMinutes: z.ZodNumber;
            }, z.core.$strict>>;
            maxOutstanding: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>>;
        disableWebCatalog: z.ZodDefault<z.ZodBoolean>;
        checkInTime: z.ZodDefault<z.ZodString>;
        checkOutTime: z.ZodDefault<z.ZodString>;
        minStayNights: z.ZodDefault<z.ZodNumber>;
        maxStayNights: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        advanceBookingDays: z.ZodDefault<z.ZodNumber>;
        seasons: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            firstDate: z.ZodISODate;
            lastDate: z.ZodISODate;
            percentChange: z.ZodNumber;
            repeatsYearly: z.ZodBoolean;
        }, z.core.$strip>>>;
        pricesManagedBy: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof RoomPriceManager>>>;
        externalRatePlanId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>;
    rental: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        lateFeePolicy: z.ZodOptional<z.ZodObject<{
            enabled: z.ZodDefault<z.ZodBoolean>;
            graceMinutes: z.ZodDefault<z.ZodNumber>;
            amount: z.ZodDefault<z.ZodNumber>;
        }, z.core.$strip>>;
        customerActivityPolicy: z.ZodDefault<z.ZodObject<{
            creationLimits: z.ZodArray<z.ZodObject<{
                maxCount: z.ZodNumber;
                windowMinutes: z.ZodNumber;
            }, z.core.$strict>>;
            maxOutstanding: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>>;
        disableWebCatalog: z.ZodDefault<z.ZodBoolean>;
        requireWaiver: z.ZodDefault<z.ZodBoolean>;
        requireIdVerification: z.ZodDefault<z.ZodBoolean>;
        defaultDepositPercent: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>;
    supportTableReservations: z.ZodDefault<z.ZodBoolean>;
    supportRoomReservations: z.ZodDefault<z.ZodBoolean>;
    supportRentalReservations: z.ZodDefault<z.ZodBoolean>;
    externalMaster: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        provider: z.ZodEnum<typeof BusinessIntegrationProvider>;
        integrationConfigId: z.ZodString;
        assignedAt: z.ZodNumber;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Schema for creating reservation settings.
 * Omits auto-generated fields and the read-only catalog external master.
 */
export declare const CreateReservationSettingsSchema: z.ZodObject<{
    table: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        customerActivityPolicy: z.ZodDefault<z.ZodObject<{
            creationLimits: z.ZodArray<z.ZodObject<{
                maxCount: z.ZodNumber;
                windowMinutes: z.ZodNumber;
            }, z.core.$strict>>;
            maxOutstanding: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>>;
        disableWebCatalog: z.ZodDefault<z.ZodBoolean>;
        settingType: z.ZodDefault<z.ZodEnum<typeof ReservationSettingType>>;
        defaultDurationMinutes: z.ZodDefault<z.ZodNumber>;
        turnoverMinutes: z.ZodDefault<z.ZodNumber>;
        slotIntervalMinutes: z.ZodDefault<z.ZodNumber>;
        maxPartySize: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        advanceBookingDays: z.ZodDefault<z.ZodNumber>;
        tableHoldMinutes: z.ZodDefault<z.ZodNumber>;
        waitlistEnabled: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>>;
    room: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        customerActivityPolicy: z.ZodDefault<z.ZodObject<{
            creationLimits: z.ZodArray<z.ZodObject<{
                maxCount: z.ZodNumber;
                windowMinutes: z.ZodNumber;
            }, z.core.$strict>>;
            maxOutstanding: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>>;
        disableWebCatalog: z.ZodDefault<z.ZodBoolean>;
        checkInTime: z.ZodDefault<z.ZodString>;
        checkOutTime: z.ZodDefault<z.ZodString>;
        minStayNights: z.ZodDefault<z.ZodNumber>;
        maxStayNights: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        advanceBookingDays: z.ZodDefault<z.ZodNumber>;
        seasons: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            firstDate: z.ZodISODate;
            lastDate: z.ZodISODate;
            percentChange: z.ZodNumber;
            repeatsYearly: z.ZodBoolean;
        }, z.core.$strip>>>;
        pricesManagedBy: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof RoomPriceManager>>>;
        externalRatePlanId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>;
    rental: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        lateFeePolicy: z.ZodOptional<z.ZodObject<{
            enabled: z.ZodDefault<z.ZodBoolean>;
            graceMinutes: z.ZodDefault<z.ZodNumber>;
            amount: z.ZodDefault<z.ZodNumber>;
        }, z.core.$strip>>;
        customerActivityPolicy: z.ZodDefault<z.ZodObject<{
            creationLimits: z.ZodArray<z.ZodObject<{
                maxCount: z.ZodNumber;
                windowMinutes: z.ZodNumber;
            }, z.core.$strict>>;
            maxOutstanding: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>>;
        disableWebCatalog: z.ZodDefault<z.ZodBoolean>;
        requireWaiver: z.ZodDefault<z.ZodBoolean>;
        requireIdVerification: z.ZodDefault<z.ZodBoolean>;
        defaultDepositPercent: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    supportTableReservations: z.ZodDefault<z.ZodBoolean>;
    supportRoomReservations: z.ZodDefault<z.ZodBoolean>;
    supportRentalReservations: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>;
/**
 * Schema for updating reservation settings.
 * All fields optional except id. Supplied table, room, and rental sections are partial:
 * omitted nested fields are left unchanged and no defaults are applied.
 */
export declare const UpdateReservationSettingsSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    locationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    supportTableReservations: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    supportRoomReservations: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    supportRentalReservations: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    id: z.ZodString;
    table: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        maxPartySize: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
        customerActivityPolicy: z.ZodOptional<z.ZodObject<{
            creationLimits: z.ZodArray<z.ZodObject<{
                maxCount: z.ZodNumber;
                windowMinutes: z.ZodNumber;
            }, z.core.$strict>>;
            maxOutstanding: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>>;
        disableWebCatalog: z.ZodOptional<z.ZodBoolean>;
        settingType: z.ZodOptional<z.ZodEnum<typeof ReservationSettingType>>;
        defaultDurationMinutes: z.ZodOptional<z.ZodNumber>;
        turnoverMinutes: z.ZodOptional<z.ZodNumber>;
        slotIntervalMinutes: z.ZodOptional<z.ZodNumber>;
        advanceBookingDays: z.ZodOptional<z.ZodNumber>;
        tableHoldMinutes: z.ZodOptional<z.ZodNumber>;
        waitlistEnabled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>>;
    room: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        maxStayNights: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
        seasons: z.ZodOptional<z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            firstDate: z.ZodISODate;
            lastDate: z.ZodISODate;
            percentChange: z.ZodNumber;
            repeatsYearly: z.ZodBoolean;
        }, z.core.$strip>>>>;
        pricesManagedBy: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof RoomPriceManager>>>>;
        externalRatePlanId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
        customerActivityPolicy: z.ZodOptional<z.ZodObject<{
            creationLimits: z.ZodArray<z.ZodObject<{
                maxCount: z.ZodNumber;
                windowMinutes: z.ZodNumber;
            }, z.core.$strict>>;
            maxOutstanding: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>>;
        disableWebCatalog: z.ZodOptional<z.ZodBoolean>;
        checkInTime: z.ZodOptional<z.ZodString>;
        checkOutTime: z.ZodOptional<z.ZodString>;
        minStayNights: z.ZodOptional<z.ZodNumber>;
        advanceBookingDays: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>>;
    rental: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        defaultDepositPercent: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
        lateFeePolicy: z.ZodOptional<z.ZodObject<{
            enabled: z.ZodDefault<z.ZodBoolean>;
            graceMinutes: z.ZodDefault<z.ZodNumber>;
            amount: z.ZodDefault<z.ZodNumber>;
        }, z.core.$strip>>;
        customerActivityPolicy: z.ZodOptional<z.ZodObject<{
            creationLimits: z.ZodArray<z.ZodObject<{
                maxCount: z.ZodNumber;
                windowMinutes: z.ZodNumber;
            }, z.core.$strict>>;
            maxOutstanding: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>>;
        disableWebCatalog: z.ZodOptional<z.ZodBoolean>;
        requireWaiver: z.ZodOptional<z.ZodBoolean>;
        requireIdVerification: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>>;
}>, z.core.$strip>;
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
