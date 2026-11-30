import { z } from 'zod';
export declare const BusinessPostalCodeRequirementSchema: z.ZodEnum<{
    optional: "optional";
    required: "required";
    not_used: "not_used";
}>;
export type BusinessPostalCodeRequirement = z.infer<typeof BusinessPostalCodeRequirementSchema>;
export interface BusinessPostalCodePolicy {
    readonly requirement: BusinessPostalCodeRequirement;
    readonly source: 'postal_reference' | 'business_override' | 'unverified';
}
export declare const BUSINESS_POSTAL_CODE_POLICY_VERSION = "2026-09-18";
export declare function getBusinessPostalCodePolicy(countryCode: string | null | undefined): BusinessPostalCodePolicy;
export declare const BusinessPostalCodeSchema: z.ZodOptional<z.ZodNullable<z.ZodString>>;
export declare function validateBusinessPostalCode(address: {
    country: string;
    postalCode?: string | null;
}, context: z.RefinementCtx): void;
/** Business identity/location address only. Keep AddressSchema for legacy consumers. */
export declare const BusinessAddressSchema: z.ZodObject<{
    street: z.ZodString;
    street2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    city: z.ZodString;
    state: z.ZodString;
    country: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
    postalCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export type BusinessAddress = z.infer<typeof BusinessAddressSchema>;
