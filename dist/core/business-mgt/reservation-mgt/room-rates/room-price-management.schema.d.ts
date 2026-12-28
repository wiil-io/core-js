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
export declare enum RoomPriceManager {
    /** Prices are managed in WIIL */
    WIIL = "WIIL",
    /** Prices are managed by the external system that masters the location's room catalog */
    EXTERNAL = "EXTERNAL"
}
/**
 * How a location's rooms and prices are managed.
 *
 * @enum {string}
 */
export declare enum RoomManagementModel {
    /** WIIL manages rooms and prices */
    WIIL = "WIIL",
    /** The external system manages rooms and prices */
    EXTERNAL = "EXTERNAL",
    /** The external system manages rooms; WIIL manages prices */
    HYBRID = "HYBRID"
}
/**
 * Sellable room rate schema.
 * An imported rate the merchant can choose to sell while an external system manages prices.
 *
 * @typedef {Object} SellableRoomRate
 * @property {string} ratePlanId - Imported rate plan ID
 * @property {string} name - Rate name in the external system
 */
export declare const SellableRoomRateSchema: z.ZodObject<{
    ratePlanId: z.ZodString;
    name: z.ZodString;
}, z.core.$strip>;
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
export declare const RoomPriceManagementViewSchema: z.ZodObject<{
    model: z.ZodEnum<typeof RoomManagementModel>;
    pricesManagedBy: z.ZodEnum<typeof RoomPriceManager>;
    provider: z.ZodNullable<z.ZodEnum<typeof BusinessIntegrationProvider>>;
    supportedManagers: z.ZodArray<z.ZodEnum<typeof RoomPriceManager>>;
    externalRatePlanId: z.ZodNullable<z.ZodString>;
    sellableRates: z.ZodArray<z.ZodObject<{
        ratePlanId: z.ZodString;
        name: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type SellableRoomRate = z.infer<typeof SellableRoomRateSchema>;
export type RoomPriceManagementView = z.infer<typeof RoomPriceManagementViewSchema>;
