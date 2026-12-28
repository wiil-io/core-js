import { z } from "zod";
import { BusinessIntegrationProvider } from "../../../type-definitions";

/**
 * @fileoverview Room price management definitions.
 * @module business-mgt/reservation-mgt/room-rates/room-price-management
 */

/**
 * Who sets room prices, closed nights, and stay rules. They always move together.
 *
 * @enum {string}
 */
export enum RoomPriceManager {
    /** Prices are managed in WIIL */
    WIIL = "WIIL",
    /** Prices are managed by the external system that masters the location's room catalog */
    EXTERNAL = "EXTERNAL",
}

/**
 * How a location's rooms and prices are managed.
 *
 * @enum {string}
 */
export enum RoomManagementModel {
    /** WIIL manages rooms and prices */
    WIIL = "WIIL",
    /** The external system manages rooms and prices */
    EXTERNAL = "EXTERNAL",
    /** The external system manages rooms; WIIL manages prices */
    HYBRID = "HYBRID",
}

/**
 * Sellable room rate schema.
 * An imported rate the merchant can choose to sell while an external system manages prices.
 *
 * @typedef {Object} SellableRoomRate
 * @property {string} ratePlanId - Imported rate plan ID
 * @property {string} name - Rate name in the external system
 */
export const SellableRoomRateSchema = z.object({
    ratePlanId: z.string().describe("Imported rate plan ID"),
    name: z.string().describe("Rate name in the external system"),
}).describe("An imported rate the merchant can choose to sell");

/**
 * Room price management view schema.
 * Who manages room prices at a location. Read-only; change it through the room reservation settings.
 *
 * @typedef {Object} RoomPriceManagementView
 * @property {RoomManagementModel} model - How the location's rooms and prices are managed
 * @property {RoomPriceManager} pricesManagedBy - Who manages prices, closed nights, and stay rules
 * @property {BusinessIntegrationProvider|null} provider - External system that masters the room catalog
 * @property {RoomPriceManager[]} supportedManagers - Who may manage prices with the current catalog master
 * @property {string|null} externalRatePlanId - Imported rate in use
 * @property {SellableRoomRate[]} sellableRates - Imported rates the merchant can choose from
 */
export const RoomPriceManagementViewSchema = z.object({
    model: z.enum(RoomManagementModel).describe("How the location's rooms and prices are managed"),
    pricesManagedBy: z.enum(RoomPriceManager).describe("Who manages prices, closed nights, and stay rules"),
    provider: z.enum(BusinessIntegrationProvider).nullable().describe("External system that masters the room catalog; null when WIIL does"),
    supportedManagers: z.array(z.enum(RoomPriceManager)).describe("Who may manage prices with the current room catalog master"),
    externalRatePlanId: z.string().nullable().describe("Imported rate in use; null when none applies, and external prices are then not sold"),
    sellableRates: z.array(SellableRoomRateSchema).describe("Imported rates the merchant can choose from"),
}).describe("Who manages room prices at a location");

export type SellableRoomRate = z.infer<typeof SellableRoomRateSchema>;
export type RoomPriceManagementView = z.infer<typeof RoomPriceManagementViewSchema>;
