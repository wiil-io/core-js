import z from "zod";
/**
 * Shipping Address schema.
 * Customer shipping address record with delivery details.
 *
 * @typedef {Object} ShippingAddress
 * @property {string} customerId - Customer this address belongs to
 * @property {string} street - Primary street address
 * @property {string} [street2] - Secondary address line (apt, suite, unit)
 * @property {string} city - City or municipality
 * @property {string} state - State, province, or region
 * @property {string} postalCode - ZIP or postal code
 * @property {string} country - Country code or name
 * @property {string} [recipientName] - Name of recipient
 * @property {string} [phoneNumber] - Contact phone for delivery
 * @property {string} [instructions] - Special delivery instructions
 * @property {GeoCoordinates|null} [coordinates] - Latitude and longitude of the address, when known
 * @property {boolean} isPrimary - Whether this is the primary address
 */
export declare const ShippingAddressSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    customerId: z.ZodString;
    street: z.ZodString;
    street2: z.ZodOptional<z.ZodString>;
    city: z.ZodString;
    state: z.ZodString;
    postalCode: z.ZodString;
    country: z.ZodString;
    recipientName: z.ZodOptional<z.ZodString>;
    phoneNumber: z.ZodOptional<z.ZodNullable<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>>>;
    instructions: z.ZodOptional<z.ZodString>;
    coordinates: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        latitude: z.ZodNumber;
        longitude: z.ZodNumber;
    }, z.core.$strip>>>;
    isPrimary: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>;
/**
 * Schema for creating a new shipping address.
 * Omits auto-generated fields.
 */
export declare const CreateShippingAddressSchema: z.ZodObject<{
    country: z.ZodString;
    street: z.ZodString;
    street2: z.ZodOptional<z.ZodString>;
    city: z.ZodString;
    state: z.ZodString;
    postalCode: z.ZodString;
    isPrimary: z.ZodDefault<z.ZodBoolean>;
    phoneNumber: z.ZodOptional<z.ZodNullable<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>>>;
    coordinates: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        latitude: z.ZodNumber;
        longitude: z.ZodNumber;
    }, z.core.$strip>>>;
    customerId: z.ZodString;
    recipientName: z.ZodOptional<z.ZodString>;
    instructions: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
/**
 * Schema for updating an existing shipping address.
 * All fields optional except id (required).
 */
export declare const UpdateShippingAddressSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    country: z.ZodOptional<z.ZodString>;
    street: z.ZodOptional<z.ZodString>;
    street2: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    city: z.ZodOptional<z.ZodString>;
    state: z.ZodOptional<z.ZodString>;
    postalCode: z.ZodOptional<z.ZodString>;
    isPrimary: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    phoneNumber: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>>>>;
    coordinates: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodObject<{
        latitude: z.ZodNumber;
        longitude: z.ZodNumber;
    }, z.core.$strip>>>>;
    customerId: z.ZodOptional<z.ZodString>;
    recipientName: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    instructions: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    id: z.ZodString;
}>, z.core.$strip>;
export type ShippingAddress = z.infer<typeof ShippingAddressSchema>;
export type CreateShippingAddress = z.input<typeof CreateShippingAddressSchema>;
export type UpdateShippingAddress = z.input<typeof UpdateShippingAddressSchema>;
