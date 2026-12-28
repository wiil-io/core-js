"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoomNightlyPriceCalendarSchema = exports.RoomTypeNightlyPricesSchema = exports.RoomNightlyPriceSchema = exports.RoomNightlyPriceSource = exports.SaveRoomNightlyPricesSchema = exports.RoomNightlyPriceInputSchema = exports.RoomNightRangeQuerySchema = exports.MAX_ROOM_NIGHT_RANGE = void 0;
const zod_1 = require("zod");
const room_price_management_schema_1 = require("./room-price-management.schema");
const room_rate_plan_schema_1 = require("./room-rate-plan.schema");
/**
 * @fileoverview Nightly room price schema definitions.
 * @module business-mgt/reservation-mgt/room-rates/room-nightly-price
 *
 * The prices and rules, by date, that quotes, availability, and bookings follow.
 */
/** Most nights one nightly price request covers: 12 months, leap year included. */
exports.MAX_ROOM_NIGHT_RANGE = 366;
const MILLISECONDS_PER_DAY = 86_400_000;
/** A range ends on or after it starts and covers at most MAX_ROOM_NIGHT_RANGE nights. */
function refineNightRange(range, ctx) {
    if (range.to < range.from) {
        ctx.addIssue({ code: "custom", path: ["to"], message: "to must be on or after from" });
        return;
    }
    const nights = (Date.parse(range.to) - Date.parse(range.from)) / MILLISECONDS_PER_DAY + 1;
    if (nights > exports.MAX_ROOM_NIGHT_RANGE) {
        ctx.addIssue({ code: "custom", path: ["to"], message: `A range covers at most ${exports.MAX_ROOM_NIGHT_RANGE} nights` });
    }
}
const NightRangeShape = {
    from: zod_1.z.iso.date().describe("First night, as a local YYYY-MM-DD date"),
    to: zod_1.z.iso.date().describe("Last night, inclusive, as a local YYYY-MM-DD date"),
};
// ============================================================================
// REQUEST SCHEMAS
// ============================================================================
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
exports.RoomNightRangeQuerySchema = zod_1.z.object({
    locationId: zod_1.z.string().min(1).describe("Business location ID"),
    ...NightRangeShape,
    resourceId: zod_1.z.string().min(1).optional().describe("One room type; omitted reads every room type at the location"),
}).superRefine(refineNightRange).describe("A range of nights for one or all room types at a location");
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
exports.RoomNightlyPriceInputSchema = zod_1.z.object({
    date: zod_1.z.iso.date().describe("The night, as a local YYYY-MM-DD date"),
    price: zod_1.z.number().nonnegative().describe("Price of the night for the standard number of guests, before tax"),
    closed: zod_1.z.boolean().default(false).describe("Whether the room type is closed for sale on this night"),
    minimumStay: zod_1.z.number().int().positive().max(365).default(1).describe("Shortest stay in nights for a guest arriving on this night"),
}).describe("The price and rules of one night");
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
exports.SaveRoomNightlyPricesSchema = zod_1.z.object({
    ...NightRangeShape,
    nights: zod_1.z.array(exports.RoomNightlyPriceInputSchema).max(exports.MAX_ROOM_NIGHT_RANGE).describe("Nights to save; a night of the range left out returns to the weekday price with no rules"),
}).superRefine((request, ctx) => {
    refineNightRange(request, ctx);
    const dates = new Set();
    request.nights.forEach((night, index) => {
        if (night.date < request.from || night.date > request.to) {
            ctx.addIssue({ code: "custom", path: ["nights", index, "date"], message: "date must be inside the range" });
        }
        if (dates.has(night.date)) {
            ctx.addIssue({ code: "custom", path: ["nights", index, "date"], message: "date must be unique" });
        }
        dates.add(night.date);
    });
}).describe("Replaces one room type's prices and rules for a range of nights");
// ============================================================================
// RESPONSE SCHEMAS
// ============================================================================
/**
 * Where a night's price comes from.
 *
 * @enum {string}
 */
var RoomNightlyPriceSource;
(function (RoomNightlyPriceSource) {
    /** The merchant saved a price for this night */
    RoomNightlyPriceSource["SAVED"] = "saved";
    /** No saved price; the room's weekday price applies */
    RoomNightlyPriceSource["WEEKDAY"] = "weekday";
    /** The external system that manages prices set this night's price */
    RoomNightlyPriceSource["EXTERNAL"] = "external";
})(RoomNightlyPriceSource || (exports.RoomNightlyPriceSource = RoomNightlyPriceSource = {}));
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
exports.RoomNightlyPriceSchema = zod_1.z.object({
    date: zod_1.z.iso.date().describe("The night, as a local YYYY-MM-DD date"),
    price: zod_1.z.number().nonnegative().nullable().describe("Price for the standard number of guests, before tax; null when the room has no price"),
    source: zod_1.z.enum(RoomNightlyPriceSource).nullable().describe("Where the price comes from; null when the room has no price"),
    closed: zod_1.z.boolean().describe("Whether the room type is closed for sale on this night"),
    minimumStay: zod_1.z.number().int().positive().describe("Shortest stay in nights for a guest arriving on this night"),
}).describe("The price and rules in effect for one night");
/**
 * Room type nightly prices schema.
 *
 * @typedef {Object} RoomTypeNightlyPrices
 * @property {string} resourceId - Room type ID
 * @property {RoomNightlyPrice[]} nights - Every night of the range, in date order
 */
exports.RoomTypeNightlyPricesSchema = zod_1.z.object({
    resourceId: zod_1.z.string().describe("Room type ID"),
    nights: zod_1.z.array(exports.RoomNightlyPriceSchema).describe("Every night of the range, in date order"),
}).describe("One room type's nightly prices and rules");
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
exports.RoomNightlyPriceCalendarSchema = zod_1.z.object({
    locationId: zod_1.z.string().describe("Business location ID"),
    ...NightRangeShape,
    currency: room_rate_plan_schema_1.RoomRateCurrencySchema.describe("Currency of every price"),
    externallyManaged: zod_1.z.boolean().describe("Whether an external system manages the prices; they are then read-only in WIIL"),
    management: room_price_management_schema_1.RoomPriceManagementViewSchema,
    rooms: zod_1.z.array(exports.RoomTypeNightlyPricesSchema).describe("Room types at the location"),
}).describe("Nightly room prices and rules for a location");
