import z from "zod";
import { BusinessAddressSchema } from "../../business-address.schema";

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
export const ServiceEventVenueSchema = z.object({
    name: z.string().trim().min(1).max(200).describe("Venue name"),
    address: BusinessAddressSchema.describe("Venue address"),
}).strict();

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type ServiceEventVenue = z.infer<typeof ServiceEventVenueSchema>;
