"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoomPriceManagementViewSchema = exports.SellableRoomRateSchema = exports.RoomManagementModel = exports.RoomPriceManager = void 0;
const zod_1 = require("zod");
const type_definitions_1 = require("../../../type-definitions");
/**
 * @fileoverview Room price management definitions.
 * @module business-mgt/reservation-mgt/room-rates/room-price-management
 */
/**
 * Who sets room prices, closed nights, and stay rules. They always move together.
 *
 * @enum {string}
 */
var RoomPriceManager;
(function (RoomPriceManager) {
    /** Prices are managed in WIIL */
    RoomPriceManager["WIIL"] = "WIIL";
    /** Prices are managed by the external system that masters the location's room catalog */
    RoomPriceManager["EXTERNAL"] = "EXTERNAL";
})(RoomPriceManager || (exports.RoomPriceManager = RoomPriceManager = {}));
/**
 * How a location's rooms and prices are managed.
 *
 * @enum {string}
 */
var RoomManagementModel;
(function (RoomManagementModel) {
    /** WIIL manages rooms and prices */
    RoomManagementModel["WIIL"] = "WIIL";
    /** The external system manages rooms and prices */
    RoomManagementModel["EXTERNAL"] = "EXTERNAL";
    /** The external system manages rooms; WIIL manages prices */
    RoomManagementModel["HYBRID"] = "HYBRID";
})(RoomManagementModel || (exports.RoomManagementModel = RoomManagementModel = {}));
/**
 * Sellable room rate schema.
 * An imported rate the merchant can choose to sell while an external system manages prices.
 *
 * @typedef {Object} SellableRoomRate
 * @property {string} ratePlanId - Imported rate plan ID
 * @property {string} name - Rate name in the external system
 */
exports.SellableRoomRateSchema = zod_1.z.object({
    ratePlanId: zod_1.z.string().describe("Imported rate plan ID"),
    name: zod_1.z.string().describe("Rate name in the external system"),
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
exports.RoomPriceManagementViewSchema = zod_1.z.object({
    model: zod_1.z.enum(RoomManagementModel).describe("How the location's rooms and prices are managed"),
    pricesManagedBy: zod_1.z.enum(RoomPriceManager).describe("Who manages prices, closed nights, and stay rules"),
    provider: zod_1.z.enum(type_definitions_1.BusinessIntegrationProvider).nullable().describe("External system that masters the room catalog; null when WIIL does"),
    supportedManagers: zod_1.z.array(zod_1.z.enum(RoomPriceManager)).describe("Who may manage prices with the current room catalog master"),
    externalRatePlanId: zod_1.z.string().nullable().describe("Imported rate in use; null when none applies, and external prices are then not sold"),
    sellableRates: zod_1.z.array(exports.SellableRoomRateSchema).describe("Imported rates the merchant can choose from"),
}).describe("Who manages room prices at a location");
