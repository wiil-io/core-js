import { z } from 'zod';
/**
 * Zod schema for BaseModel with audit fields
 */
export declare const BaseModelSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
/**
 * ISO 3166-1 alpha-2 country code, normalized to upper case.
 */
export declare const IsoCountryCodeSchema: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
/**
 * Zod schema for address validation.
 */
export declare const AddressSchema: z.ZodObject<{
    street: z.ZodString;
    street2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    city: z.ZodString;
    state: z.ZodString;
    postalCode: z.ZodString;
    country: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
}, z.core.$strip>;
export declare const phoneRegex: RegExp;
/**
 * Reusable phone number schema with international format support.
 * Accepts formats: +1-234-567-8900, (123) 456-7890, 123.456.7890, etc.
 */
export declare const PhoneNumberSchema: z.ZodString;
export type Address = z.infer<typeof AddressSchema>;
export type PhoneNumber = z.infer<typeof PhoneNumberSchema>;
export type BaseModel = z.infer<typeof BaseModelSchema>;
