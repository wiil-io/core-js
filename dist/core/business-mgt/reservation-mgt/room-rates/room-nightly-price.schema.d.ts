import { z } from "zod";
/**
 * @fileoverview Nightly room price schema definitions.
 * @module business-mgt/reservation-mgt/room-rates/room-nightly-price
 *
 * The prices and rules, by date, that quotes, availability, and bookings follow.
 */
/** Most nights one nightly price request covers: 12 months, leap year included. */
export declare const MAX_ROOM_NIGHT_RANGE = 366;
/**
 * Room night range query schema.
 * A range of nights for one or all room types at a location.
 *
 * @typedef {Object} RoomNightRangeQuery
 * @property {string} locationId - Business location ID
 * @property {string} from - First night (YYYY-MM-DD)
 * @property {string} to - Last night, inclusive (YYYY-MM-DD)
 * @property {string} [resourceId] - One room type; omitted reads every room type at the location
 */
export declare const RoomNightRangeQuerySchema: z.ZodObject<{
    resourceId: z.ZodOptional<z.ZodString>;
    from: z.ZodISODate;
    to: z.ZodISODate;
    locationId: z.ZodString;
}, z.core.$strip>;
/**
 * Room nightly price input schema.
 * The price and rules to save for one night.
 *
 * @typedef {Object} RoomNightlyPriceInput
 * @property {string} date - The night (YYYY-MM-DD)
 * @property {number} price - Price for the standard number of guests, before tax
 * @property {boolean} closed - Whether the room type is closed for sale on this night
 * @property {number} minimumStay - Shortest stay in nights for a guest arriving on this night
 */
export declare const RoomNightlyPriceInputSchema: z.ZodObject<{
    date: z.ZodISODate;
    price: z.ZodNumber;
    closed: z.ZodDefault<z.ZodBoolean>;
    minimumStay: z.ZodDefault<z.ZodNumber>;
}, z.core.$strip>;
/**
 * Save room nightly prices schema.
 * Replaces one room type's prices and rules for a range of nights. A night of the range left out
 * of `nights` returns to the weekday price with no rules.
 *
 * @typedef {Object} SaveRoomNightlyPrices
 * @property {string} from - First night of the range (YYYY-MM-DD)
 * @property {string} to - Last night of the range, inclusive (YYYY-MM-DD)
 * @property {RoomNightlyPriceInput[]} nights - Nights to save, each date once and inside the range
 */
export declare const SaveRoomNightlyPricesSchema: z.ZodObject<{
    nights: z.ZodArray<z.ZodObject<{
        date: z.ZodISODate;
        price: z.ZodNumber;
        closed: z.ZodDefault<z.ZodBoolean>;
        minimumStay: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>;
    from: z.ZodISODate;
    to: z.ZodISODate;
}, z.core.$strip>;
/**
 * Where a night's price comes from.
 *
 * @enum {string}
 */
export declare enum RoomNightlyPriceSource {
    /** The merchant saved a price for this night */
    SAVED = "saved",
    /** No saved price; the room's weekday price applies */
    WEEKDAY = "weekday",
    /** The external system that manages prices set this night's price */
    EXTERNAL = "external"
}
/**
 * Room nightly price schema.
 * The price and rules in effect for one night.
 *
 * @typedef {Object} RoomNightlyPrice
 * @property {string} date - The night (YYYY-MM-DD)
 * @property {number|null} price - Price for the standard number of guests, before tax
 * @property {RoomNightlyPriceSource|null} source - Where the price comes from
 * @property {boolean} closed - Whether the room type is closed for sale on this night
 * @property {number} minimumStay - Shortest stay in nights for a guest arriving on this night
 */
export declare const RoomNightlyPriceSchema: z.ZodObject<{
    date: z.ZodISODate;
    price: z.ZodNullable<z.ZodNumber>;
    source: z.ZodNullable<z.ZodEnum<typeof RoomNightlyPriceSource>>;
    closed: z.ZodBoolean;
    minimumStay: z.ZodNumber;
}, z.core.$strip>;
/**
 * Room type nightly prices schema.
 *
 * @typedef {Object} RoomTypeNightlyPrices
 * @property {string} resourceId - Room type ID
 * @property {RoomNightlyPrice[]} nights - Every night of the range, in date order
 */
export declare const RoomTypeNightlyPricesSchema: z.ZodObject<{
    resourceId: z.ZodString;
    nights: z.ZodArray<z.ZodObject<{
        date: z.ZodISODate;
        price: z.ZodNullable<z.ZodNumber>;
        source: z.ZodNullable<z.ZodEnum<typeof RoomNightlyPriceSource>>;
        closed: z.ZodBoolean;
        minimumStay: z.ZodNumber;
    }, z.core.$strip>>;
}, z.core.$strip>;
/**
 * Room nightly price calendar schema.
 * Nightly room prices and rules for a location.
 *
 * @typedef {Object} RoomNightlyPriceCalendar
 * @property {string} locationId - Business location ID
 * @property {string} from - First night (YYYY-MM-DD)
 * @property {string} to - Last night, inclusive (YYYY-MM-DD)
 * @property {string} currency - Currency of every price
 * @property {boolean} externallyManaged - Whether an external system manages the prices, making them read-only
 * @property {RoomPriceManagementView} management - Who manages room prices at the location
 * @property {RoomTypeNightlyPrices[]} rooms - Room types at the location
 */
export declare const RoomNightlyPriceCalendarSchema: z.ZodObject<{
    currency: z.ZodString;
    externallyManaged: z.ZodBoolean;
    management: z.ZodObject<{
        model: z.ZodEnum<typeof import("./room-price-management.schema").RoomManagementModel>;
        pricesManagedBy: z.ZodEnum<typeof import("./room-price-management.schema").RoomPriceManager>;
        provider: z.ZodNullable<z.ZodEnum<typeof import("../../..").BusinessIntegrationProvider>>;
        supportedManagers: z.ZodArray<z.ZodEnum<typeof import("./room-price-management.schema").RoomPriceManager>>;
        externalRatePlanId: z.ZodNullable<z.ZodString>;
        sellableRates: z.ZodArray<z.ZodObject<{
            ratePlanId: z.ZodString;
            name: z.ZodString;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    rooms: z.ZodArray<z.ZodObject<{
        resourceId: z.ZodString;
        nights: z.ZodArray<z.ZodObject<{
            date: z.ZodISODate;
            price: z.ZodNullable<z.ZodNumber>;
            source: z.ZodNullable<z.ZodEnum<typeof RoomNightlyPriceSource>>;
            closed: z.ZodBoolean;
            minimumStay: z.ZodNumber;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    from: z.ZodISODate;
    to: z.ZodISODate;
    locationId: z.ZodString;
}, z.core.$strip>;
export type RoomNightRangeQuery = z.infer<typeof RoomNightRangeQuerySchema>;
export type RoomNightlyPriceInput = z.input<typeof RoomNightlyPriceInputSchema>;
export type SaveRoomNightlyPrices = z.input<typeof SaveRoomNightlyPricesSchema>;
export type RoomNightlyPrice = z.infer<typeof RoomNightlyPriceSchema>;
export type RoomTypeNightlyPrices = z.infer<typeof RoomTypeNightlyPricesSchema>;
export type RoomNightlyPriceCalendar = z.infer<typeof RoomNightlyPriceCalendarSchema>;
