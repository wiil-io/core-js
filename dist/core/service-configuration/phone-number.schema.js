"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhoneNumberPricingSchema = exports.BusinessPhoneNumberPurchaseRequestSchema = exports.PhoneNumberPurchaseSchema = exports.BasePhoneNumberInfoSchema = void 0;
const zod_1 = require("zod");
const service_config_definitions_1 = require("../type-definitions/service-config.definitions");
const base_schema_1 = require("../base.schema");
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
exports.BasePhoneNumberInfoSchema = zod_1.z.object({
    friendlyName: zod_1.z.string().describe("Human-readable formatted version of the phone number (e.g., '(212) 555-1234')"),
    phoneNumber: zod_1.z.string().describe("Phone number in E.164 international format (e.g., '+12125551234')"),
    lata: zod_1.z.string().nullable().optional().describe("Local Access and Transport Area (LATA) code for North American numbers (telecom routing identifier)"),
    rateCenter: zod_1.z.string().optional().describe("Rate center name for billing and routing purposes (North American telephony concept)"),
    region: zod_1.z.string().optional().describe("State or province code where the number is registered (e.g., 'NY', 'CA', 'ON')"),
    postalCode: zod_1.z.string().optional().describe("Postal or ZIP code associated with this phone number's geographic location"),
    countryCode: zod_1.z.string().describe("ISO country code for this phone number (e.g., 'US', 'GB', 'CA')"),
    capabilities: zod_1.z.object({
        voice: zod_1.z.boolean().describe("Whether this phone number supports voice calls (inbound/outbound telephony)"),
        SMS: zod_1.z.boolean().describe("Whether this phone number supports SMS text messaging"),
        MMS: zod_1.z.boolean().describe("Whether this phone number supports MMS multimedia messaging"),
    }).describe("Capabilities supported by this phone number for voice and messaging"),
    beta: zod_1.z.boolean().describe("Whether this is a newly released phone number type (experimental or limited availability)"),
    numberType: zod_1.z.enum(service_config_definitions_1.PhoneNumberType).describe("Type of phone number: 'local', 'toll-free', 'short-code' or 'alphanumeric'"),
    providerType: zod_1.z.enum(service_config_definitions_1.ProviderType).describe("Telephony provider offering this phone number: 'twilio', 'signal-wire', 'telnyx', 'messagebird', 'sns' or 'custom'"),
    requiresAdditionalRequirements: zod_1.z.boolean().optional().describe("Read-only. Whether the provider requires regulatory information (an address, identity or documents) before it sells this number; such a number cannot be bought directly"),
});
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
exports.PhoneNumberPurchaseSchema = base_schema_1.BaseModelSchema.safeExtend({
    friendlyName: zod_1.z.string().describe("Human-readable name for the phone number being purchased (e.g., 'Customer Support Line', 'Sales Main Number')"),
    phoneNumber: zod_1.z.string().describe("Phone number in international format being purchased (e.g., '+12125551234')"),
    requestTime: zod_1.z.number().optional().describe("Unix timestamp (milliseconds) when the purchase request was initiated"),
    providerType: zod_1.z.enum(service_config_definitions_1.ProviderType).describe("Telephony provider from which the phone number is purchased: 'twilio', 'signal-wire', 'telnyx', 'messagebird', 'sns' or 'custom'"),
    countryCode: zod_1.z.string().describe("ISO country code where the phone number is registered (e.g., 'US', 'GB', 'CA')"),
    amount: zod_1.z.number().positive().describe("Purchase price for the phone number"),
    monthlyPrice: zod_1.z.number().positive().optional().describe("Monthly price for the phone number, if applicable; otherwise amount is used for monthly billing"),
    currency: zod_1.z.string().length(3).default('USD').describe("ISO 4217 currency code for the purchase (default: 'USD')"),
    chargedCredits: zod_1.z.number().nonnegative().nullable().optional().describe("Amount of credits charged for this purchase, if applicable"),
    phoneNumberInfo: zod_1.z.unknown().describe("Complete phone number information from the provider (capabilities, location, etc.)"),
    status: zod_1.z.enum(service_config_definitions_1.PhonePurchaseStatus).default(service_config_definitions_1.PhonePurchaseStatus.PENDING).describe("Current status of the purchase transaction: 'pending', 'completed', 'failed' or 'cancelled'"),
    numberType: zod_1.z.enum(service_config_definitions_1.PhoneNumberType).default(service_config_definitions_1.PhoneNumberType.LOCAL).describe("Type of phone number being purchased: 'local', 'toll-free', 'short-code' or 'alphanumeric'"),
    providerPhoneNumberId: zod_1.z.string().nullable().optional().describe("Unique identifier for the phone number in the provider's system, once available"),
    transactionId: zod_1.z.string().nullable().optional().describe("Provider transaction ID for tracking the phone number purchase"),
    statusDetails: zod_1.z.string().nullable().optional().describe("Additional details about the current status (error messages, provider notes, or completion details)"),
    completedAt: zod_1.z.number().nullable().optional().describe("Unix timestamp (milliseconds) when the purchase was successfully completed and number became active"),
    metadata: zod_1.z.record(zod_1.z.string(), zod_1.z.any()).nullable().optional().describe("Additional metadata for the purchase including provider-specific details, billing information, or custom attributes"),
});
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
exports.BusinessPhoneNumberPurchaseRequestSchema = zod_1.z.object({
    phoneNumber: base_schema_1.PhoneNumberSchema.describe("Phone number in international format to be purchased"),
    friendlyName: zod_1.z.string().optional().describe("Human-readable display name for the phone number being purchased"),
}).describe("Schema for business phone number purchase request, containing necessary information to initiate a phone number purchase for a business account");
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
exports.PhoneNumberPricingSchema = zod_1.z.object({
    number_type: zod_1.z.enum(service_config_definitions_1.PhoneNumberType).describe("Type of phone number for which pricing is provided: 'local', 'toll-free', 'short-code' or 'alphanumeric'"),
    country: zod_1.z.string().describe("Country name where the phone numbers are available"),
    countryCode: zod_1.z.string().describe("ISO country code for the pricing region"),
    phoneNumberPrices: zod_1.z.array(zod_1.z.object({
        base_price: zod_1.z.string().describe("Base price for the phone number as a string"),
        current_price: zod_1.z.string().describe("Current promotional or adjusted price as a string"),
    })).describe("Pricing tiers available for phone numbers in this region"),
    price: zod_1.z.number().describe("Standard price for phone numbers in this region"),
    priceUnit: zod_1.z.string().describe("Unit of pricing (e.g., 'per month', 'one-time')"),
    monthlyPrice: zod_1.z.number().optional().describe("Monthly price for the phone number, if applicable"),
    providerType: zod_1.z.enum(service_config_definitions_1.ProviderType).optional().describe("Telephony provider offering these prices, when known: 'twilio', 'signal-wire', 'telnyx', 'messagebird', 'sns' or 'custom'"),
    currency: zod_1.z.string().length(3).default('USD').describe("ISO 4217 currency code for all prices in this object (default: 'USD')"),
});
