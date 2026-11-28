/**
 * @fileoverview Known business vertical IDs.
 * @module account/supported-business-verticals
 *
 * Reference list of the business vertical IDs the platform currently assigns to
 * organizations (`Organization.businessVerticalId`). It is documentation and a
 * convenience for UIs, not a validation rule: `businessVerticalId` is a free
 * string, so clients must accept values that are not listed here.
 */

export const SUPPORTED_BUSINESS_VERTICALS = [
  "healthcare",
  "health-wellness",
  "retail",
  "fashion",
  "finance",
  "real-estate",
  "technology",
  "education",
  "legal",
  "automotive",
  "hospitality",
  "professional",
  "others"
] as const;

export type SupportedBusinessVerticalId = typeof SUPPORTED_BUSINESS_VERTICALS[number];
