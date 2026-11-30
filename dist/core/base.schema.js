"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhoneNumberSchema = exports.phoneRegex = exports.AddressSchema = exports.IsoCountryCodeSchema = exports.BaseModelSchema = void 0;
const zod_1 = require("zod");
// import { TimezoneStringSchema } from './platform-regional-config';
/**
 * Zod schema for BaseModel with audit fields
 */
exports.BaseModelSchema = zod_1.z.object({
    id: zod_1.z.string().describe("Unique identifier for the model"),
    createdAt: zod_1.z.number().optional().describe("Date when the model was created"),
    updatedAt: zod_1.z.number().optional().describe("Date when the model was last updated")
});
/**
 * ISO 3166-1 alpha-2 country code, normalized to upper case.
 */
exports.IsoCountryCodeSchema = zod_1.z.string()
    .trim()
    .regex(/^[A-Za-z]{2}$/, { message: "Country must be an ISO 3166-1 alpha-2 code" })
    .transform((countryCode) => countryCode.toUpperCase())
    .describe("ISO 3166-1 alpha-2 country code");
/**
 * Zod schema for address validation.
 */
exports.AddressSchema = zod_1.z.object({
    street: zod_1.z.string().min(2, { message: "Street must be 2 or more characters long" }).describe("Primary street address including house/building number"),
    street2: zod_1.z.string().nullable().optional().describe("Secondary address line for apartment, suite, or unit numbers"),
    city: zod_1.z.string().min(2, { message: "City must be 2 or more characters long" }).describe("City or municipality name"),
    state: zod_1.z.string().min(2, { message: "State must be 2 or more characters long" }).describe("State, province, or region code"),
    postalCode: zod_1.z.string().min(2, { message: "Postal code must be 2 or more characters long" }).describe("ZIP code, postal code, or equivalent"),
    country: exports.IsoCountryCodeSchema,
});
exports.phoneRegex = /^(\+?\d{1,4}[-.\s]?)?(\(\d{1,3}\)[-.\s]?)?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/;
/**
 * Reusable phone number schema with international format support.
 * Accepts formats: +1-234-567-8900, (123) 456-7890, 123.456.7890, etc.
 */
exports.PhoneNumberSchema = zod_1.z.string()
    .regex(exports.phoneRegex, { message: "Invalid phone number format" })
    .describe("Phone number in international or local format");
