import { z } from "zod";
import { PhoneNumberType, PhonePurchaseStatus, ProviderType } from "../type-definitions/service-config.definitions";
/**
 * @fileoverview Phone number configuration and purchase schema definitions.
 *
 * Phone number schemas manage the complete lifecycle of phone number acquisition from telephony providers:
 * discovery of available inventory, purchase transactions, and provisioning into Phone Configurations.
 * Supports multiple providers (SignalWire, Twilio, Telnyx, and others).
 *
 * @module service-configuration/phone-number
 */
/**
 * Zod schema for base phone number information.
 *
 * Common properties shared across all phone number providers, returned when searching for
 * available phone numbers.
 *
 * @typedef {Object} BasePhoneNumberInfoProperties
 * @property {string} friendlyName - Human-readable formatted version of the phone number
 * @property {string} phoneNumber - The phone number in E.164 format
 * @property {string | null} [lata] - Local Access and Transport Area code
 * @property {string} [rateCenter] - Rate center for the phone number
 * @property {string} [region] - Geographic region
 * @property {string} [postalCode] - Postal/ZIP code for the phone number
 * @property {string} countryCode - ISO country code
 * @property {Object} capabilities - Phone number capabilities
 * @property {boolean} capabilities.voice - Supports voice calls
 * @property {boolean} capabilities.SMS - Supports SMS messaging
 * @property {boolean} capabilities.MMS - Supports MMS messaging
 * @property {boolean} beta - Whether this is a newly released number type
 * @property {PhoneNumberType} numberType - Type of phone number ('local', 'toll-free', 'short-code', 'alphanumeric')
 * @property {ProviderType} providerType - Telephony provider offering this phone number
 * @property {boolean} [requiresAdditionalRequirements] - Read-only. Whether the provider requires regulatory information before it sells this number
 *
 * @example
 * ```typescript
 * const phoneInfo: BasePhoneNumberInfo = {
 *   friendlyName: '(212) 555-1234',
 *   phoneNumber: '+12125551234',
 *   countryCode: 'US',
 *   capabilities: { voice: true, SMS: true, MMS: false },
 *   beta: false,
 *   numberType: PhoneNumberType.LOCAL,
 *   providerType: ProviderType.SIGNALWIRE
 * };
 * ```
 */
export declare const BasePhoneNumberInfoSchema: z.ZodObject<{
    friendlyName: z.ZodString;
    phoneNumber: z.ZodString;
    lata: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    rateCenter: z.ZodOptional<z.ZodString>;
    region: z.ZodOptional<z.ZodString>;
    postalCode: z.ZodOptional<z.ZodString>;
    countryCode: z.ZodString;
    capabilities: z.ZodObject<{
        voice: z.ZodBoolean;
        SMS: z.ZodBoolean;
        MMS: z.ZodBoolean;
    }, z.core.$strip>;
    beta: z.ZodBoolean;
    numberType: z.ZodEnum<typeof PhoneNumberType>;
    providerType: z.ZodEnum<typeof ProviderType>;
    requiresAdditionalRequirements: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
/**
 * Type definition for base phone number information.
 */
export type BasePhoneNumberInfo = z.infer<typeof BasePhoneNumberInfoSchema>;
/**
 * Zod schema for phone number purchase transaction.
 *
 * Represents a phone number purchase request and its lifecycle through the purchase process.
 *
 * @typedef {Object} PhoneNumberPurchaseProperties
 * @property {string} id - Unique identifier for the purchase transaction
 * @property {string} friendlyName - Human-readable name for the purchased number
 * @property {string} phoneNumber - The phone number being purchased
 * @property {number} [requestTime] - Unix timestamp (milliseconds) when the purchase was requested
 * @property {ProviderType} providerType - Provider from which the number is being purchased
 * @property {string} countryCode - ISO country code for the phone number (e.g., 'US', 'GB', 'CA')
 * @property {number} amount - Purchase price of the phone number (must be positive)
 * @property {number} [monthlyPrice] - Monthly price of the phone number, if different from amount (must be positive)
 * @property {string} currency - ISO currency code (3 characters, default: "USD")
 * @property {number | null} [chargedCredits] - Credits charged for this purchase, if applicable
 * @property {unknown} phoneNumberInfo - Complete phone number information from the provider (capabilities, location, etc.)
 * @property {PhonePurchaseStatus} status - Current status of the purchase (default: 'pending')
 * @property {PhoneNumberType} numberType - Type of phone number (default: 'local')
 * @property {string | null} [providerPhoneNumberId] - Provider's identifier for the phone number, once known
 * @property {string | null} [transactionId] - Provider transaction ID for tracking the purchase
 * @property {string | null} [statusDetails] - Additional details about the current status
 * @property {number | null} [completedAt] - Timestamp when purchase was completed
 * @property {Record<string, any> | null} [metadata] - Additional metadata for the purchase
 * @property {number} [createdAt] - Timestamp when created
 * @property {number} [updatedAt] - Timestamp when last updated
 *
 * @example
 * ```typescript
 * const purchase: PhoneNumberPurchase = {
 *   id: '32422DEGER56',
 *   friendlyName: 'Main Support Line',
 *   phoneNumber: '+12125551234',
 *   requestTime: Date.now(),
 *   providerType: ProviderType.SIGNALWIRE,
 *   countryCode: 'US',
 *   amount: 1.5,
 *   currency: 'USD',
 *   chargedCredits: 1500,
 *   phoneNumberInfo: { capabilities: { voice: true, SMS: true, MMS: false } },
 *   status: PhonePurchaseStatus.COMPLETED,
 *   numberType: PhoneNumberType.LOCAL,
 *   completedAt: Date.now(),
 *   createdAt: Date.now(),
 *   updatedAt: Date.now()
 * };
 * ```
 */
export declare const PhoneNumberPurchaseSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    friendlyName: z.ZodString;
    phoneNumber: z.ZodString;
    requestTime: z.ZodOptional<z.ZodNumber>;
    providerType: z.ZodEnum<typeof ProviderType>;
    countryCode: z.ZodString;
    amount: z.ZodNumber;
    monthlyPrice: z.ZodOptional<z.ZodNumber>;
    currency: z.ZodDefault<z.ZodString>;
    chargedCredits: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    phoneNumberInfo: z.ZodUnknown;
    status: z.ZodDefault<z.ZodEnum<typeof PhonePurchaseStatus>>;
    numberType: z.ZodDefault<z.ZodEnum<typeof PhoneNumberType>>;
    providerPhoneNumberId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    transactionId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    statusDetails: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    completedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
}, z.core.$strip>;
/**
 * Type definition for phone number purchase.
 */
export type PhoneNumberPurchase = z.infer<typeof PhoneNumberPurchaseSchema>;
/**
 * Zod schema for a business phone number purchase request.
 *
 * @example
 * ```typescript
 * const request: BusinessPhoneNumberPurchaseRequest = {
 *   phoneNumber: '+12125551234',
 *   friendlyName: 'Main Support Line'
 * };
 * ```
 */
export declare const BusinessPhoneNumberPurchaseRequestSchema: z.ZodObject<{
    phoneNumber: z.ZodString;
    friendlyName: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
/**
 * Type definition for a business phone number purchase request.
 */
export type BusinessPhoneNumberPurchaseRequest = z.infer<typeof BusinessPhoneNumberPurchaseRequestSchema>;
/**
 * Zod schema for phone number pricing information.
 *
 * Represents pricing details for phone numbers from various providers.
 *
 * @typedef {Object} PhoneNumberPricingProperties
 * @property {PhoneNumberType} number_type - Type of phone number
 * @property {string} country - Full country name
 * @property {string} countryCode - ISO country code
 * @property {Array} phoneNumberPrices - Array of pricing tiers
 * @property {number} price - Standard price for the number
 * @property {string} priceUnit - Unit of pricing (e.g., "per month")
 * @property {number} [monthlyPrice] - Monthly price for the number, if applicable
 * @property {ProviderType} [providerType] - Telephony provider offering these prices, when known
 * @property {string} currency - Currency code (3 characters, default: "USD")
 *
 * @example
 * ```typescript
 * const pricing: PhoneNumberPricing = {
 *   number_type: PhoneNumberType.LOCAL,
 *   country: 'United States',
 *   countryCode: 'US',
 *   phoneNumberPrices: [
 *     { base_price: '1.00', current_price: '1.00' }
 *   ],
 *   price: 1.00,
 *   priceUnit: 'per month',
 *   providerType: ProviderType.SIGNALWIRE,
 *   currency: 'USD'
 * };
 * ```
 */
export declare const PhoneNumberPricingSchema: z.ZodObject<{
    number_type: z.ZodEnum<typeof PhoneNumberType>;
    country: z.ZodString;
    countryCode: z.ZodString;
    phoneNumberPrices: z.ZodArray<z.ZodObject<{
        base_price: z.ZodString;
        current_price: z.ZodString;
    }, z.core.$strip>>;
    price: z.ZodNumber;
    priceUnit: z.ZodString;
    monthlyPrice: z.ZodOptional<z.ZodNumber>;
    providerType: z.ZodOptional<z.ZodEnum<typeof ProviderType>>;
    currency: z.ZodDefault<z.ZodString>;
}, z.core.$strip>;
/**
 * Type definition for phone number pricing.
 */
export type PhoneNumberPricing = z.infer<typeof PhoneNumberPricingSchema>;
