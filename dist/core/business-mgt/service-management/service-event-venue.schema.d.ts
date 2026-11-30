import z from "zod";
/**
 * @fileoverview Service event venue schema definitions.
 * @module business-mgt/service-event-venue
 *
 * An event venue is where a dated service event takes place. It is separate from the
 * business location used for scheduling.
 */
/**
 * Service event venue schema.
 * @typedef {Object} ServiceEventVenue
 * @property {string} name - Venue name (1-200 characters)
 * @property {BusinessAddress} address - Venue address
 */
export declare const ServiceEventVenueSchema: z.ZodObject<{
    name: z.ZodString;
    address: z.ZodObject<{
        street: z.ZodString;
        street2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        city: z.ZodString;
        state: z.ZodString;
        country: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
        postalCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>;
}, z.core.$strict>;
export type ServiceEventVenue = z.infer<typeof ServiceEventVenueSchema>;
