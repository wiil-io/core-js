import { z } from "zod";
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
export declare const RoomSeasonSchema: z.ZodObject<{
    name: z.ZodString;
    firstDate: z.ZodISODate;
    lastDate: z.ZodISODate;
    percentChange: z.ZodNumber;
    repeatsYearly: z.ZodBoolean;
}, z.core.$strip>;
export type RoomSeason = z.infer<typeof RoomSeasonSchema>;
