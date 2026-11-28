import { z } from 'zod';
import { AddressSchema } from './base.schema';

export const BusinessPostalCodeRequirementSchema = z.enum(['required', 'optional', 'not_used']);
export type BusinessPostalCodeRequirement = z.infer<typeof BusinessPostalCodeRequirementSchema>;

export interface BusinessPostalCodePolicy {
    readonly requirement: BusinessPostalCodeRequirement;
    readonly source: 'postal_reference' | 'business_override' | 'unverified';
}

// Business setup policy, not a shipping or payment address policy.
// UPU General Addressing Issues, required table Aug 2026 / non-required table
// Sep 2025: https://www.upu.int/UPU/media/upu/documents/PostCode/General-Addressing-Issues.pdf
// Local postal operators take precedence over cross-border routing codes.
// Macao: https://www.ctt.gov.mo/MacauPost/Contents/faq.aspx?lang=en-us
// Hong Kong: https://www.hongkongpost.hk/en/about_us/tips/postcode/index.html
export const BUSINESS_POSTAL_CODE_POLICY_VERSION = '2026-09-18';

const NOT_USED = new Set(['HK', 'MO']);
const NOT_REQUIRED = new Set([
    'AE', 'AG', 'AO', 'AQ', 'AW', 'BF', 'BI', 'BJ', 'BO', 'BQ', 'BS', 'BV',
    'BW', 'BZ', 'CF', 'CG', 'CI', 'CK', 'CM', 'CW', 'DM', 'ER', 'FJ',
    'GD', 'GM', 'GQ', 'JM', 'KP', 'LY', 'ML', 'MR', 'QA', 'RW', 'SB', 'SC',
    'SL', 'SO', 'SR', 'SS', 'ST', 'SX', 'SY', 'TD', 'TG', 'TK', 'TO', 'TV',
    'UM', 'VU', 'YE', 'ZW',
]);
// Preserve existing optional business setup for African countries/territories.
// This is a product choice, NOT evidence that these places lack postcodes.
// Panama is also an explicit business-setup exception.
const BUSINESS_OVERRIDES = new Set([
    'PA', 'DZ', 'AO', 'BJ', 'BW', 'BF', 'BI', 'CV', 'CM', 'CF', 'TD', 'KM',
    'CD', 'CG', 'CI', 'DJ', 'EG', 'GQ', 'ER', 'SZ', 'ET', 'GA', 'GM', 'GH',
    'GN', 'GW', 'KE', 'LS', 'LR', 'LY', 'MG', 'MW', 'ML', 'MR', 'MU', 'MA',
    'MZ', 'NA', 'NE', 'NG', 'RW', 'ST', 'SN', 'SC', 'SL', 'SO', 'ZA', 'SS',
    'SD', 'TZ', 'TG', 'TN', 'UG', 'ZM', 'ZW', 'EH', 'RE', 'YT', 'SH',
]);
const REQUIRED = new Set([
    'AD', 'AF', 'AI', 'AL', 'AM', 'AR', 'AS', 'AT', 'AU', 'AX', 'AZ', 'BA',
    'BB', 'BD', 'BE', 'BG', 'BH', 'BL', 'BM', 'BN', 'BR', 'BT', 'BY', 'CA',
    'CC', 'CH', 'CL', 'CN', 'CO', 'CR', 'CU', 'CX', 'CY', 'CZ', 'DE', 'DK',
    'DO', 'EC', 'EE', 'ES', 'FI', 'FK', 'FM', 'FO', 'FR', 'GB', 'GE', 'GF',
    'GG', 'GI', 'GL', 'GP', 'GR', 'GS', 'GT', 'GU', 'GY', 'HM', 'HN', 'HR',
    'HT', 'HU', 'ID', 'IE', 'IL', 'IM', 'IN', 'IO', 'IQ', 'IR', 'IS', 'IT',
    'JE', 'JO', 'JP', 'KG', 'KH', 'KI', 'KN', 'KR', 'KW', 'KY', 'KZ', 'LA',
    'LB', 'LC', 'LI', 'LK', 'LT', 'LU', 'LV', 'MC', 'MD', 'ME', 'MF', 'MH',
    'MK', 'MM', 'MN', 'MP', 'MQ', 'MS', 'MT', 'MV', 'MX', 'MY', 'NC', 'NF',
    'NI', 'NL', 'NO', 'NP', 'NR', 'NU', 'NZ', 'OM', 'PE', 'PG', 'PH', 'PK',
    'PL', 'PM', 'PN', 'PR', 'PS', 'PT', 'PW', 'PY', 'RO', 'RS', 'RU', 'SA',
    'SE', 'SG', 'SI', 'SJ', 'SK', 'SM', 'SV', 'TC', 'TF', 'TH', 'TJ', 'TL',
    'TM', 'TR', 'TT', 'TW', 'UA', 'US', 'UY', 'UZ', 'VA', 'VC', 'VE', 'VG',
    'VI', 'VN', 'WF', 'WS',
]);

export function getBusinessPostalCodePolicy(countryCode: string | null | undefined): BusinessPostalCodePolicy {
    const code = countryCode?.trim().toUpperCase() ?? '';
    if (NOT_USED.has(code)) return { requirement: 'not_used', source: 'postal_reference' };
    if (BUSINESS_OVERRIDES.has(code)) return { requirement: 'optional', source: 'business_override' };
    if (NOT_REQUIRED.has(code)) return { requirement: 'optional', source: 'postal_reference' };
    if (REQUIRED.has(code)) return { requirement: 'required', source: 'postal_reference' };
    // Unknown does not mean no postal system: show an optional field pending review.
    return { requirement: 'optional', source: 'unverified' };
}

export const BusinessPostalCodeSchema = z.string().trim().min(2, {
    message: 'Postal code must be 2 or more characters long',
}).nullable().optional().describe(
    'Postal code when known. Omit or send null when not required and unavailable. Never invent a code or use N/A or zero placeholders. Business requirement depends on country; shipping and payments have separate rules.',
);

export function validateBusinessPostalCode(
    address: { country: string; postalCode?: string | null },
    context: z.RefinementCtx,
): void {
    if (getBusinessPostalCodePolicy(address.country).requirement === 'required' && !address.postalCode?.trim()) {
        context.addIssue({ code: 'custom', path: ['postalCode'], message: 'Postal code is required for this country' });
    }
}

/** Business identity/location address only. Keep AddressSchema for legacy consumers. */
export const BusinessAddressSchema = AddressSchema.extend({
    postalCode: BusinessPostalCodeSchema,
}).superRefine(validateBusinessPostalCode);
export type BusinessAddress = z.infer<typeof BusinessAddressSchema>;
