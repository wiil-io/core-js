"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServiceEventVenueSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const business_address_schema_1 = require("../../business-address.schema");
/**
 * @fileoverview Service event venue schema definitions.
 * @module business-mgt/service-event-venue
 *
 * An event venue is where a dated service event takes place. It is separate from the
 * business location used for scheduling.
 */
// ============================================================================
// SERVICE EVENT VENUE
// ============================================================================
/**
 * Service event venue schema.
 * @typedef {Object} ServiceEventVenue
 * @property {string} name - Venue name (1-200 characters)
 * @property {BusinessAddress} address - Venue address
 */
exports.ServiceEventVenueSchema = zod_1.default.object({
    name: zod_1.default.string().trim().min(1).max(200).describe("Venue name"),
    address: business_address_schema_1.BusinessAddressSchema.describe("Venue address"),
}).strict();
