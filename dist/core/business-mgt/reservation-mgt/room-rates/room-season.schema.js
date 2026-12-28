"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoomSeasonSchema = void 0;
const zod_1 = require("zod");
/**
 * @fileoverview Room season schema definitions.
 * @module business-mgt/reservation-mgt/room-rates/room-season
 */
/**
 * Room season schema.
 * A named stretch of dates whose nightly room prices are a percent above or below the weekday price.
 *
 * @typedef {Object} RoomSeason
 * @property {string} name - Season name shown to the merchant
 * @property {string} firstDate - First night of the season (YYYY-MM-DD)
 * @property {string} lastDate - Last night of the season (YYYY-MM-DD); on or after firstDate
 * @property {number} percentChange - Percent added to the weekday price; negative lowers it
 * @property {boolean} repeatsYearly - Whether the season repeats on the same dates every year
 */
exports.RoomSeasonSchema = zod_1.z.object({
    name: zod_1.z.string().trim().min(1).max(100).describe("Season name shown to the merchant"),
    firstDate: zod_1.z.iso.date().describe("First night of the season, as a local YYYY-MM-DD date"),
    lastDate: zod_1.z.iso.date().describe("Last night of the season, as a local YYYY-MM-DD date; on or after firstDate"),
    percentChange: zod_1.z.number().min(-100).max(1000).describe("Percent added to the weekday price; a negative number lowers it"),
    repeatsYearly: zod_1.z.boolean().describe("Whether the season repeats on the same dates every year"),
}).refine((season) => season.lastDate >= season.firstDate, {
    path: ["lastDate"],
    message: "lastDate must be on or after firstDate",
}).describe("A season offered again when the merchant sets up room prices");
