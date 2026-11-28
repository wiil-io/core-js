import { z } from "zod";
import { BaseModelSchema } from "../base.schema";
import { DeploymentChannelWithDeploymentSchema } from "./interaction-channels.schema";
import { PhoneStatus, ProviderType } from "../type-definitions";
import { withoutUpdateDefaults } from "../utils/update-schema.utils";

/**
 * @fileoverview Phone configuration schema definitions for telephony management.
 *
 * Phone Configurations manage telephony resources including phone numbers from various providers
 * (SignalWire, Twilio). They track provider information, channel associations, and operational status.
 * Referenced by Phone Channel configurations for call and SMS deployments.
 *
 * @module service-configuration/phone-config
 */

/**
 * Zod schema for Phone Configuration validation.
 *
 * Manages a phone number resource from a telephony provider, tracking its configuration, status,
 * and associations with deployment channels. A single phone number can support both voice calls
 * and SMS through separate channel associations.
 *
 * @remarks
 * **Architecture Context:**
 * - **Referenced By**: PhoneChannelConfig (via phoneConfigurationId)
 * - **Purpose**: Manages telephony resources and provider integration
 * - **Dual Channel Support**: One phone number can have both voice and SMS channels
 * - **Providers**: SignalWire, Twilio, and other SIP/VoIP providers
 *
 * **Phone Number Status (`status`):**
 * - **ACTIVE**: Used by both a call and an SMS channel
 * - **CALL_ACTIVE**: Used by a call channel
 * - **SMS_ACTIVE**: Used by an SMS channel
 * - **INACTIVE**: Not attached to any channel
 *
 * @typedef {Object} PhoneConfigurationProperties
 * @property {string} id - Unique identifier for the phone configuration
 * @property {string} phoneNumber - Phone number, short code, or alphanumeric sender ID
 * @property {string} providerPhoneNumberId - Unique identifier from the telephony provider's system for this phone number
 * @property {string} phoneRequestId - Reference ID for the original phone number request or setup configuration
 * @property {string | null} friendlyName - Human-readable display name for administrative interfaces
 * @property {string | null} [regionId] - Region identifier where this number is registered (provider-specific)
 * @property {number | null} [monthlyPrice] - Monthly recurring cost for maintaining this phone number
 * @property {string | null} [regionOrCountryName] - Human-readable region or country name
 * @property {string} [countryCode] - ISO 3166-1 alpha-2 country code (e.g., 'US', 'GB', 'CA')
 * @property {ProviderType} providerType - Telephony service provider (default: 'signal-wire')
 * @property {string} [providerAccountId] - Account identifier with the telephony provider
 * @property {boolean} isImported - Whether this number was imported from external system (default: false)
 * @property {PhoneStatus} status - Current operational status ('ACTIVE', 'INACTIVE', 'SMS_ACTIVE', 'CALL_ACTIVE') (default: 'INACTIVE')
 * @property {boolean} isPorted - Whether this number was ported from another provider (default: false)
 * @property {boolean | null} [markedForRelease] - Whether marked for disconnection (default: false)
 * @property {Record<string, any>} [metadata] - Additional provider-specific metadata
 * @property {string | null} [voiceChannelId] - ID of the voice/call deployment channel using this number
 * @property {string | null} [smsChannelId] - ID of the SMS deployment channel using this number
 * @property {DeploymentChannelInfo | null} [voiceChannel] - Populated voice channel configuration and deployment
 * @property {DeploymentChannelInfo | null} [smsChannel] - Populated SMS channel configuration and deployment
 * @property {boolean} isUSSMSPermitted - Whether US SMS messaging is permitted (compliance flag) (default: false)
 * @property {boolean} smsSendingEnabled - Whether sending SMS is enabled for this number (default: false)
 * @property {boolean} whatsappEnabled - Whether WhatsApp messaging is enabled for this number (default: false)
 * @property {boolean} useExternalConfiguration - Whether the number uses an external telephony provider configuration (default: false)
 * @property {number} [createdAt] - Unix timestamp (milliseconds) when created
 * @property {number} [updatedAt] - Unix timestamp (milliseconds) when last updated
 *
 * @example
 * ```typescript
 * const phoneConfig: PhoneConfiguration = {
 *   id: '123*',
 *   phoneNumber: '+12125551234',
 *   providerPhoneNumberId: 'PN123abc*',
 *   phoneRequestId: 'REQ456*',
 *   friendlyName: 'Customer Support Line',
 *   regionId: 'us-ny',
 *   monthlyPrice: 1.00,
 *   regionOrCountryName: 'New York, United States',
 *   countryCode: 'US',
 *   providerType: ProviderType.SIGNALWIRE,
 *   status: PhoneStatus.ACTIVE,
 *   isImported: false,
 *   isPorted: false,
 *   isUSSMSPermitted: true,
 *   createdAt: Date.now(),
 *   updatedAt: Date.now()
 * };
 * ```
 */
export const PhoneConfigurationSchema = BaseModelSchema.safeExtend({
    phoneNumber: z.string().min(1).describe("Phone number, short code, or alphanumeric sender ID"),
    providerPhoneNumberId: z.string().describe("Unique identifier for this phone number from the telephony provider's system (provider-specific format)"),
    phoneRequestId: z.string().describe("Reference ID for the original phone number request or setup configuration"),
    friendlyName: z.string().nullable().describe("Human-readable display name for this phone number used in administrative interfaces (e.g., 'Customer Support Line', 'Sales Main Number')"),
    regionId: z.string().optional().nullable().describe("Region identifier where this phone number is registered (provider-specific, e.g., 'us-ny' for New York)"),
    monthlyPrice: z.number().optional().nullable().describe("Monthly recurring cost for maintaining this phone number in USD or provider currency"),
    regionOrCountryName: z.string().optional().nullable().describe("Human-readable name of the region or country where this number is registered (e.g., 'New York, United States', 'London, United Kingdom')"),
    countryCode: z.string().optional().describe("ISO 3166-1 alpha-2 country code where the phone number is registered (e.g., 'US', 'GB', 'CA')"),
    providerType: z.enum(ProviderType).default(ProviderType.SIGNALWIRE).describe("Telephony service provider managing this phone number: 'twilio', 'signal-wire', 'telnyx', 'messagebird', 'sns' or 'custom'"),
    providerAccountId: z.string().optional().describe("Account identifier with the telephony provider that holds this phone number"),
    isImported: z.boolean().default(false).describe("Flag indicating if this phone number was imported from an external system rather than purchased through the platform"),
    status: z.enum(PhoneStatus).default(PhoneStatus.INACTIVE).describe("Current channel usage status: 'ACTIVE' (used by call and SMS channels), 'CALL_ACTIVE' (call channel), 'SMS_ACTIVE' (SMS channel) or 'INACTIVE' (not attached to a channel)"),
    isPorted: z.boolean().default(false).describe("Flag indicating if this phone number was ported from another telephony provider (true) or purchased new (false)"),
    markedForRelease: z.boolean().nullable().optional().default(false).describe("Flag indicating if this phone number is marked for release/disconnection in the next billing cycle"),
    metadata: z.record(z.string(), z.any()).optional().describe("Additional provider-specific metadata, configuration details, or custom attributes for this phone number"),
    voiceChannelId: z.string().optional().nullable().describe("ID of the voice/call deployment channel associated with this phone number (null if not used for voice)"),
    smsChannelId: z.string().optional().nullable().describe("ID of the SMS deployment channel associated with this phone number (null if not used for SMS)"),
    voiceChannel: DeploymentChannelWithDeploymentSchema.nullable().optional().describe("Populated voice deployment channel configuration including deployment details (null if not loaded or not used for voice)"),
    smsChannel: DeploymentChannelWithDeploymentSchema.nullable().optional().describe("Populated SMS deployment channel configuration including deployment details (null if not loaded or not used for SMS)"),
    isUSSMSPermitted: z.boolean().default(false).describe("Compliance flag indicating if US SMS messaging is permitted for this phone number (required for A2P 10DLC registration)"),
    smsSendingEnabled: z.boolean().default(false).describe("Whether sending SMS is enabled for this phone number"),
    whatsappEnabled: z.boolean().default(false).describe("Whether WhatsApp messaging is enabled for this phone number"),
    useExternalConfiguration: z.boolean().default(false).describe("Whether this phone number uses an external telephony provider configuration rather than one managed by the platform"),
});

/**
 * Type definition for Phone Configuration.
 *
 * Represents a complete phone configuration including all metadata,
 * provider information, and channel associations.
 */
export type PhoneConfiguration = z.infer<typeof PhoneConfigurationSchema>;

/**
 * Zod schema for updating an existing phone configuration.
 *
 * Only allows updating the friendly name and requires the id to identify the configuration.
 *
 * @example
 * ```typescript
 * const updatePayload: UpdatePhoneConfiguration = {
 *   id: '123*',
 *   friendlyName: 'Updated Support Line Name'
 * };
 * ```
 */
export const UpdatePhoneConfigurationSchema = withoutUpdateDefaults(z.object({
    id: z.string().describe("Unique identifier of the phone configuration to update"),
    friendlyName: z.string().nullable().describe("New human-readable display name for this phone number (null clears it)"),
}));

/**
 * Type definition for updating an existing phone configuration.
 *
 * Represents a partial update payload with required id field.
 */
export type UpdatePhoneConfiguration = z.input<typeof UpdatePhoneConfigurationSchema>;
