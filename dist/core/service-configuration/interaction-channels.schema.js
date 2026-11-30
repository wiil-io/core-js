"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeploymentChannelDeletionRequestSchema = exports.DeploymentChannelWithDeploymentSchema = exports.DeploymentChannelUpdateRequestSchema = exports.CreateDeploymentChannelSchema = exports.DeploymentChannelSchema = exports.DeploymentChannelRequestSchema = exports.EmailChannelSchema = exports.SocialMessagingChannelSchema = exports.MobileAppChannelSchema = exports.WebChannelSchema = exports.SmsChannelSchema = exports.CallChannelSchema = exports.EmailChannelConfigSchema = exports.SocialMessagingChannelConfigSchema = exports.MobileAppChannelConfigSchema = exports.WebChannelConfigSchema = exports.WebWidgetConfigurationSchema = exports.PhoneChannelConfigSchema = exports.SocialMessagingChannelMode = exports.SocialChannelType = void 0;
const zod_1 = require("zod");
const base_schema_1 = require("../base.schema");
const type_definitions_1 = require("../type-definitions");
/**
 * @fileoverview Deployment channel schema definitions for multi-channel interactions.
 *
 * Deployment Channels define the single communication channel through which a deployment is accessible
 * to end users. Each Deployment Configuration has exactly one Deployment Channel (1:1 relationship).
 * To expose an agent through multiple channels (e.g., both phone and web), create separate Deployment
 * Configurations for each channel.
 *
 * Supported channel types (`deploymentType`): `calls`, `sms`, `web`, `mobile-app`,
 * `social-messaging` and `email`.
 *
 * @module service-configuration/interaction-channels
 */
const phoneNumberPattern = /^(\+?\d{1,4}[-.\s]?)?(\(\d{1,3}\)[-.\s]?)?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/;
const webSiteUrlPattern = /^(https?:\/\/)?(localhost|(\d{1,3}\.){3}\d{1,3}|([a-z0-9-]+\.)*[a-z0-9-]+\.[a-z]{2,})(:\d{1,5})?(\/.*)?$/i;
/**
 * Social messaging provider channel types.
 *
 * @enum {string}
 */
var SocialChannelType;
(function (SocialChannelType) {
    SocialChannelType["TELEGRAM"] = "TELEGRAM";
    SocialChannelType["WHATSAPP"] = "WHATSAPP";
    SocialChannelType["FACEBOOK_MESSENGER"] = "FACEBOOK_MESSENGER";
    SocialChannelType["INSTAGRAM_DM"] = "INSTAGRAM_DM";
})(SocialChannelType || (exports.SocialChannelType = SocialChannelType = {}));
/**
 * Interaction modes a social messaging channel can enable.
 *
 * @remarks
 * `voice` and `unified` are currently supported only for WhatsApp channels.
 *
 * @enum {string}
 */
var SocialMessagingChannelMode;
(function (SocialMessagingChannelMode) {
    /** Text messaging only */
    SocialMessagingChannelMode["MESSAGING"] = "messaging";
    /** Voice interactions only */
    SocialMessagingChannelMode["VOICE"] = "voice";
    /** Combined messaging and voice */
    SocialMessagingChannelMode["UNIFIED"] = "unified";
})(SocialMessagingChannelMode || (exports.SocialMessagingChannelMode = SocialMessagingChannelMode = {}));
/**
 * Zod schema for phone channel configuration.
 *
 * Configuration specific to phone-based channels supporting voice calls and SMS messaging.
 * This configuration links to a PhoneConfiguration resource that manages the actual phone number
 * and telephony provider settings.
 *
 * @remarks
 * **Architecture Context:**
 * - **Used By**: Call and SMS deployment channels
 * - **Relationship**: References PhoneConfiguration via phoneConfigurationId
 * - **Features**: Supports call forwarding to external numbers for escalation or overflow
 */
exports.PhoneChannelConfigSchema = zod_1.z.object({
    phoneConfigurationId: zod_1.z.string().describe("ID of the PhoneConfiguration resource that manages the phone number and telephony provider settings for this channel"),
    hasForwardingEnabled: zod_1.z.boolean().default(false).describe("Whether call forwarding is enabled for this phone channel, allowing calls to be forwarded to an external number for escalation or overflow handling"),
    forwardingPhoneNumber: zod_1.z.string().optional().nullable().describe("Phone number in E.164 format to forward calls to when forwarding is enabled (e.g., '+12125551234')"),
});
/**
 * Zod schema for web chat widget appearance settings.
 */
exports.WebWidgetConfigurationSchema = zod_1.z.object({
    position: zod_1.z.enum(['left', 'right']).default('right').describe("Position of the chat widget on the webpage ('left' or 'right' side of the screen)"),
    theme: zod_1.z.enum(['light', 'dark', 'custom']).nullable().optional().describe("Visual theme for the chat widget ('light', 'dark', or 'custom' to apply customTheme)"),
    customTheme: zod_1.z.record(zod_1.z.string(), zod_1.z.string()).optional().default({}).describe("Custom theme properties as key-value pairs, applied when theme is 'custom' (e.g., { primaryColor: '#4F46E5' })"),
}).describe("Configuration settings for the web chat widget appearance and behavior");
/**
 * Zod schema for web channel configuration.
 *
 * Configuration specific to web-based chat widget channels that can be embedded in websites
 * and web applications for browser-based real-time communication.
 *
 * @remarks
 * **Architecture Context:**
 * - **Used By**: Web deployment channels
 * - **Features**: Embeddable chat widget, WebSocket communication, rich media support
 * - **Customization**: Supports a custom CSS file and theming for brand consistency
 */
exports.WebChannelConfigSchema = zod_1.z.object({
    communicationType: zod_1.z.enum(type_definitions_1.OttCommunicationType).default(type_definitions_1.OttCommunicationType.UNIFIED).describe("Over-the-top (OTT) communication method for the web channel: 'text', 'voice', or 'unified' (default)"),
    customCssUrl: zod_1.z.url().optional().nullable().default(null).describe("URL of a custom CSS file used to style the web widget"),
    widgetConfiguration: exports.WebWidgetConfigurationSchema.optional().describe("Configuration settings for the chat widget appearance and behavior"),
});
/**
 * Zod schema for mobile app channel configuration.
 *
 * Configuration specific to mobile application channels for native iOS and Android integrations.
 * Enables SDK-based integration with platform-specific UI components.
 */
exports.MobileAppChannelConfigSchema = zod_1.z.object({
    packageName: zod_1.z.string().default('').describe("Package name or bundle identifier for the mobile application (e.g., 'com.company.app')"),
    platform: zod_1.z.enum(type_definitions_1.MobilePlatform).default(type_definitions_1.MobilePlatform.IOS).describe("Mobile platform this channel targets ('ios' or 'android') for platform-specific SDK integration"),
});
/**
 * Zod schema for social messaging channel configuration.
 *
 * @remarks
 * `channelMode` values other than `messaging` are only valid for WhatsApp channels.
 */
exports.SocialMessagingChannelConfigSchema = zod_1.z.object({
    socialMessagingConfigurationId: zod_1.z.string().describe("ID of the social messaging provider configuration for this channel"),
    channelType: zod_1.z.enum(SocialChannelType).describe("Social messaging provider channel type ('TELEGRAM', 'WHATSAPP', 'FACEBOOK_MESSENGER', 'INSTAGRAM_DM')"),
    channelMode: zod_1.z.enum(SocialMessagingChannelMode).default(SocialMessagingChannelMode.MESSAGING).describe("Enabled interaction mode: 'messaging' (default), 'voice' or 'unified'. 'voice' and 'unified' are supported only for WhatsApp"),
}).superRefine((data, ctx) => {
    if (data.channelType !== SocialChannelType.WHATSAPP && data.channelMode !== SocialMessagingChannelMode.MESSAGING) {
        ctx.addIssue({
            code: "custom",
            path: ["channelMode"],
            message: "VOICE and UNIFIED social messaging channel modes are currently supported only for WhatsApp",
        });
    }
});
/**
 * Zod schema for email channel configuration.
 */
exports.EmailChannelConfigSchema = zod_1.z.object({
    emailConfigurationId: zod_1.z.string().describe("ID of the email provider configuration for this channel"),
});
/**
 * Base deployment channel schema with common fields.
 *
 * Defines the single communication channel through which a Deployment Configuration is accessible.
 * Each Deployment Configuration has exactly one Deployment Channel (1:1 relationship).
 *
 * @typedef {Object} BaseDeploymentChannelProperties
 * @property {string} id - Unique identifier for the deployment channel
 * @property {DeploymentType} deploymentType - Type of deployment channel
 * @property {string} [channelName] - Optional human-readable name for the channel for display purposes
 * @property {boolean} recordingEnabled - Whether interactions through this channel are recorded (default: true)
 * @property {boolean} isSystemChannel - Read-only. Whether this is a system-generated channel that cannot be deleted (default: false)
 * @property {number} [createdAt] - Unix timestamp (milliseconds) when the channel was created
 * @property {number} [updatedAt] - Unix timestamp (milliseconds) when the channel was last updated
 */
const BaseDeploymentChannelSchema = base_schema_1.BaseModelSchema.safeExtend({
    deploymentType: zod_1.z.enum(type_definitions_1.DeploymentType).describe("Type of deployment channel: 'calls', 'sms', 'web', 'mobile-app', 'social-messaging' or 'email'"),
    channelName: zod_1.z.string().optional().describe("Optional human-readable name for the channel used in administrative interfaces and reporting"),
    recordingEnabled: zod_1.z.boolean().default(true).describe("Whether interactions through this channel should be recorded for compliance, quality assurance, and training purposes"),
    isSystemChannel: zod_1.z.boolean().default(false).describe("Read-only. Whether this is a system-generated channel that cannot be deleted"),
});
/**
 * Zod schema for a call-based (voice) deployment channel.
 *
 * @example
 * ```typescript
 * const callChannel: CallChannelType = {
 *   id: '123*',
 *   channelIdentifier: '+12125551234',
 *   deploymentType: DeploymentType.CALLS,
 *   recordingEnabled: true,
 *   isSystemChannel: false,
 *   configuration: {
 *     phoneConfigurationId: '789*',
 *     hasForwardingEnabled: false
 *   }
 * };
 * ```
 */
exports.CallChannelSchema = BaseDeploymentChannelSchema.omit({ deploymentType: true }).safeExtend({
    channelIdentifier: zod_1.z.string().regex(phoneNumberPattern, 'Phone number must be in E.164 format (e.g., +12125551234)').describe("Phone number in E.164 international format that serves as the inbound endpoint for voice calls (e.g., '+12125551234')"),
    deploymentType: zod_1.z.literal(type_definitions_1.DeploymentType.CALLS).describe("Channel type identifier, fixed to 'calls' for voice telephony channels"),
    configuration: exports.PhoneChannelConfigSchema.describe("Phone-specific configuration including the phone configuration reference and call forwarding options"),
});
/**
 * Zod schema for an SMS deployment channel.
 */
exports.SmsChannelSchema = BaseDeploymentChannelSchema.omit({ deploymentType: true }).safeExtend({
    channelIdentifier: zod_1.z.string().regex(phoneNumberPattern, 'Phone number must be in E.164 format (e.g., +12125551234)').describe("Phone number in E.164 international format that serves as the endpoint for SMS messaging (e.g., '+12125551234')"),
    deploymentType: zod_1.z.literal(type_definitions_1.DeploymentType.SMS).describe("Channel type identifier, fixed to 'sms' for text messaging channels"),
    configuration: exports.PhoneChannelConfigSchema.describe("Phone-specific configuration including the phone configuration reference for SMS delivery"),
});
/**
 * Zod schema for a web (chat widget) deployment channel.
 *
 * @example
 * ```typescript
 * const webChannel: WebChannelType = {
 *   id: '456*',
 *   channelIdentifier: 'https://example.com',
 *   deploymentType: DeploymentType.WEB,
 *   recordingEnabled: true,
 *   isSystemChannel: false,
 *   configuration: {
 *     communicationType: OttCommunicationType.UNIFIED,
 *     customCssUrl: null,
 *     widgetConfiguration: { position: 'right', theme: 'light', customTheme: {} }
 *   }
 * };
 * ```
 */
exports.WebChannelSchema = BaseDeploymentChannelSchema.omit({ deploymentType: true }).safeExtend({
    channelIdentifier: zod_1.z.string().regex(webSiteUrlPattern, 'Invalid website URL format').describe("Website URL where the chat widget will be deployed (e.g., 'https://example.com' or 'localhost:3000' for development)"),
    allowedOrigins: zod_1.z.array(zod_1.z.string().regex(webSiteUrlPattern, 'Invalid website URL format')).optional().describe("Read-only. Additional origins the widget may run on, such as staging or a www variant. The widget is refused on any origin not listed here or in channelIdentifier"),
    deploymentType: zod_1.z.literal(type_definitions_1.DeploymentType.WEB).describe("Channel type identifier, fixed to 'web' for browser-based chat widget channels"),
    configuration: exports.WebChannelConfigSchema.describe("Web-specific configuration including communication type, custom CSS and chat widget appearance"),
});
/**
 * Zod schema for a mobile app deployment channel.
 */
exports.MobileAppChannelSchema = BaseDeploymentChannelSchema.omit({ deploymentType: true }).safeExtend({
    channelIdentifier: zod_1.z.string().describe("Unique identifier for the mobile application deployment (typically the app bundle ID or package name)"),
    deploymentType: zod_1.z.literal(type_definitions_1.DeploymentType.MOBILE).describe("Channel type identifier, fixed to 'mobile-app' for native mobile application channels"),
    configuration: exports.MobileAppChannelConfigSchema.describe("Mobile-specific configuration including platform selection and app package identification"),
});
/**
 * Zod schema for a social messaging deployment channel (WhatsApp, Telegram, Messenger, Instagram DM).
 */
exports.SocialMessagingChannelSchema = BaseDeploymentChannelSchema.omit({ deploymentType: true }).safeExtend({
    channelIdentifier: zod_1.z.string().min(1).describe("Provider-specific social channel identifier (e.g., WhatsApp business phone number or Telegram bot username)"),
    deploymentType: zod_1.z.literal(type_definitions_1.DeploymentType.SOCIAL_MESSAGING).describe("Channel type identifier, fixed to 'social-messaging' for social messaging channels"),
    configuration: exports.SocialMessagingChannelConfigSchema.describe("Social messaging configuration including provider configuration reference, channel type and mode"),
});
/**
 * Zod schema for an email deployment channel.
 */
exports.EmailChannelSchema = BaseDeploymentChannelSchema.omit({ deploymentType: true }).safeExtend({
    channelIdentifier: zod_1.z.email().describe("Email address that serves as the endpoint for email interactions (e.g., 'support@example.com')"),
    deploymentType: zod_1.z.literal(type_definitions_1.DeploymentType.EMAIL).describe("Channel type identifier, fixed to 'email' for email channels"),
    configuration: exports.EmailChannelConfigSchema.describe("Email-specific configuration including the email provider configuration reference"),
});
/**
 * Channel schema used to validate a creation request for each deployment type.
 */
const channelSchemaByType = {
    [type_definitions_1.DeploymentType.CALLS]: exports.CallChannelSchema.omit({ id: true }),
    [type_definitions_1.DeploymentType.SMS]: exports.SmsChannelSchema.omit({ id: true }),
    [type_definitions_1.DeploymentType.WEB]: exports.WebChannelSchema.omit({ id: true }),
    [type_definitions_1.DeploymentType.MOBILE]: exports.MobileAppChannelSchema.omit({ id: true }),
    [type_definitions_1.DeploymentType.SOCIAL_MESSAGING]: exports.SocialMessagingChannelSchema.omit({ id: true }),
    [type_definitions_1.DeploymentType.EMAIL]: exports.EmailChannelSchema.omit({ id: true }),
};
/**
 * Zod schema for deployment channel creation request.
 *
 * Validates `channelIdentifier` and `configuration` against the requirements of the
 * `deploymentType`:
 * - `calls` / `sms`: E.164 phone number; PhoneChannelConfig
 * - `web`: website URL; WebChannelConfig
 * - `mobile-app`: app identifier; MobileAppChannelConfig
 * - `social-messaging`: provider channel identifier; SocialMessagingChannelConfig
 * - `email`: email address; EmailChannelConfig
 *
 * @example
 * ```typescript
 * const request: CreateDeploymentChannel = {
 *   deploymentType: DeploymentType.WEB,
 *   channelName: 'Website Chat',
 *   recordingEnabled: true,
 *   channelIdentifier: 'https://example.com',
 *   configuration: {
 *     communicationType: 'unified',
 *     widgetConfiguration: { position: 'right', theme: 'light' }
 *   }
 * };
 * ```
 */
exports.DeploymentChannelRequestSchema = zod_1.z.object({
    deploymentType: zod_1.z.enum(type_definitions_1.DeploymentType).describe("Type of deployment channel to create: 'calls', 'sms', 'web', 'mobile-app', 'social-messaging' or 'email'"),
    channelName: zod_1.z.string().optional().describe("Optional human-readable name for the channel"),
    recordingEnabled: zod_1.z.boolean().default(true).describe("Whether to enable interaction recording for this channel"),
    channelIdentifier: zod_1.z.string().describe("Channel-specific identifier: phone number for calls/SMS, website URL for web, package name for mobile, provider channel identifier for social messaging, email address for email"),
    configuration: zod_1.z.record(zod_1.z.string(), zod_1.z.any()).describe("Channel-specific configuration object matching the deployment type (PhoneChannelConfig, WebChannelConfig, MobileAppChannelConfig, SocialMessagingChannelConfig or EmailChannelConfig)"),
    createdAt: zod_1.z.number().optional().describe("Unix timestamp (milliseconds) when the channel was created (auto-generated if not provided)"),
    updatedAt: zod_1.z.number().optional().describe("Unix timestamp (milliseconds) when the channel was last updated (auto-generated if not provided)"),
}).superRefine((data, ctx) => {
    const channelSchema = channelSchemaByType[data.deploymentType];
    if (!channelSchema)
        return;
    const result = channelSchema.safeParse(data);
    if (!result.success) {
        for (const issue of result.error.issues) {
            ctx.addIssue({
                code: "custom",
                path: issue.path,
                message: `Invalid channel configuration for deployment type '${data.deploymentType}': ${issue.message}`,
            });
        }
    }
});
/**
 * Configuration and identifier rules for each deployment type, discriminated by `deploymentType`.
 */
const DeploymentChannelVariantSchema = zod_1.z.discriminatedUnion('deploymentType', [
    zod_1.z.object({
        deploymentType: zod_1.z.literal(type_definitions_1.DeploymentType.CALLS).describe("Voice call channel"),
        channelIdentifier: zod_1.z.string().regex(phoneNumberPattern).describe("Phone number in E.164 format for calls"),
        configuration: exports.PhoneChannelConfigSchema.describe("Call-specific configuration settings"),
    }),
    zod_1.z.object({
        deploymentType: zod_1.z.literal(type_definitions_1.DeploymentType.SMS).describe("SMS channel"),
        channelIdentifier: zod_1.z.string().regex(phoneNumberPattern).describe("Phone number in E.164 format for SMS"),
        configuration: exports.PhoneChannelConfigSchema.describe("SMS-specific configuration settings"),
    }),
    zod_1.z.object({
        deploymentType: zod_1.z.literal(type_definitions_1.DeploymentType.WEB).describe("Web chat widget channel"),
        channelIdentifier: zod_1.z.string().regex(webSiteUrlPattern).describe("Website URL for web widget deployment"),
        allowedOrigins: exports.WebChannelSchema.shape.allowedOrigins,
        configuration: exports.WebChannelConfigSchema.describe("Web-specific configuration settings"),
    }),
    zod_1.z.object({
        deploymentType: zod_1.z.literal(type_definitions_1.DeploymentType.MOBILE).describe("Mobile app channel"),
        channelIdentifier: zod_1.z.string().describe("Mobile app identifier"),
        configuration: exports.MobileAppChannelConfigSchema.describe("Mobile-specific configuration settings"),
    }),
    zod_1.z.object({
        deploymentType: zod_1.z.literal(type_definitions_1.DeploymentType.SOCIAL_MESSAGING).describe("Social messaging channel"),
        channelIdentifier: zod_1.z.string().min(1).describe("Provider-specific social channel identifier"),
        configuration: exports.SocialMessagingChannelConfigSchema.describe("Social messaging channel configuration"),
    }),
    zod_1.z.object({
        deploymentType: zod_1.z.literal(type_definitions_1.DeploymentType.EMAIL).describe("Email channel"),
        channelIdentifier: zod_1.z.email().describe("Email address for email interactions"),
        configuration: exports.EmailChannelConfigSchema.describe("Email-specific configuration settings"),
    }),
]);
/**
 * Zod schema for a deployment channel.
 *
 * Common channel fields intersected with a union discriminated by `deploymentType`, so each
 * channel carries the identifier format and configuration of its own type.
 *
 * @remarks
 * **Architecture Context:**
 * - **Relationship**: 1:1 with Deployment Configuration (each deployment has exactly one channel)
 * - **Pattern**: Multi-channel deployments require separate Deployment Configurations per channel
 */
exports.DeploymentChannelSchema = BaseDeploymentChannelSchema.safeExtend({
    channelIdentifier: zod_1.z.string().describe("Channel-specific identifier: phone number (E.164) for calls/SMS, website URL for web, app identifier for mobile, provider channel identifier for social messaging, email address for email"),
}).and(DeploymentChannelVariantSchema);
/**
 * Zod schema for creating a deployment channel (alias of DeploymentChannelRequestSchema).
 */
exports.CreateDeploymentChannelSchema = exports.DeploymentChannelRequestSchema;
/**
 * Zod schema for updating an existing deployment channel.
 *
 * All fields except `id` are optional; only the supplied fields are changed.
 */
exports.DeploymentChannelUpdateRequestSchema = zod_1.z.object({
    id: zod_1.z.string().describe("Unique identifier of the deployment channel to update"),
    deploymentType: zod_1.z.enum(type_definitions_1.DeploymentType).optional().describe("Optional update to the channel type (generally not recommended to change after creation)"),
    channelName: zod_1.z.string().optional().describe("Optional update to the human-readable channel name"),
    recordingEnabled: zod_1.z.boolean().optional().describe("Optional update to the recording settings for this channel"),
    channelIdentifier: zod_1.z.string().optional().describe("Optional update to the channel identifier (phone number, URL, app identifier, social channel identifier or email address)"),
    configuration: zod_1.z.record(zod_1.z.string(), zod_1.z.any()).optional().describe("Optional update to the channel-specific configuration object"),
});
/**
 * Channel configuration for each deployment type, discriminated by `deploymentType`.
 */
const DeploymentChannelConfigurationVariantSchema = zod_1.z.discriminatedUnion('deploymentType', [
    zod_1.z.object({ deploymentType: zod_1.z.literal(type_definitions_1.DeploymentType.CALLS), configuration: exports.PhoneChannelConfigSchema.describe("Call-specific configuration settings") }),
    zod_1.z.object({ deploymentType: zod_1.z.literal(type_definitions_1.DeploymentType.SMS), configuration: exports.PhoneChannelConfigSchema.describe("SMS-specific configuration settings") }),
    zod_1.z.object({ deploymentType: zod_1.z.literal(type_definitions_1.DeploymentType.WEB), configuration: exports.WebChannelConfigSchema.describe("Web-specific configuration settings") }),
    zod_1.z.object({ deploymentType: zod_1.z.literal(type_definitions_1.DeploymentType.MOBILE), configuration: exports.MobileAppChannelConfigSchema.describe("Mobile-specific configuration settings") }),
    zod_1.z.object({ deploymentType: zod_1.z.literal(type_definitions_1.DeploymentType.SOCIAL_MESSAGING), configuration: exports.SocialMessagingChannelConfigSchema.describe("Social messaging channel configuration") }),
    zod_1.z.object({ deploymentType: zod_1.z.literal(type_definitions_1.DeploymentType.EMAIL), configuration: exports.EmailChannelConfigSchema.describe("Email-specific configuration settings") }),
]);
/**
 * Zod schema for deployment channel with associated deployment information.
 *
 * Extended view of a deployment channel that includes its associated deployment configuration
 * details. Used on phone configurations (voiceChannel, smsChannel).
 */
exports.DeploymentChannelWithDeploymentSchema = zod_1.z.object({
    id: zod_1.z.string().describe("Unique identifier for the deployment channel"),
    deploymentType: zod_1.z.enum(type_definitions_1.DeploymentType).describe("Type of deployment channel"),
    channelName: zod_1.z.string().optional().describe("Optional human-readable name for the channel"),
    recordingEnabled: zod_1.z.boolean().default(true).describe("Whether interactions through this channel are being recorded"),
    channelIdentifier: zod_1.z.string().describe("Channel-specific identifier (phone number, URL, app identifier, social channel identifier or email address)"),
    deployment: zod_1.z.object({
        id: zod_1.z.string().describe("Unique identifier for the deployment configuration"),
        projectId: zod_1.z.string().describe("ID of the project this deployment belongs to"),
        deploymentChannelId: zod_1.z.string().describe("ID of this deployment channel (should match the parent channel's id)"),
        deploymentName: zod_1.z.string().optional().describe("Optional human-readable name for the deployment"),
        agentConfigurationId: zod_1.z.string().describe("ID of the agent configuration used by this deployment"),
        instructionConfigurationId: zod_1.z.string().describe("ID of the instruction configuration used by this deployment"),
        provisioningConfigChainId: zod_1.z.string().optional().nullable().describe("Optional ID of the provisioning chain for voice processing (STT â†’ Agent â†’ TTS)"),
        provisioningType: zod_1.z.enum(type_definitions_1.DeploymentProvisioningType).optional().nullable().describe("How this deployment is provisioned ('direct' or 'chained')"),
        deploymentStatus: zod_1.z.enum(type_definitions_1.DeploymentStatus).describe("Current operational status of the deployment"),
        isActive: zod_1.z.boolean().default(false).describe("Whether this deployment is currently active and accepting interactions"),
        project: zod_1.z.any().optional().nullable().describe("Optional populated project details"),
        agent: zod_1.z.any().optional().nullable().describe("Optional populated agent configuration details"),
        instruction: zod_1.z.any().optional().nullable().describe("Optional populated instruction configuration details"),
        createdAt: zod_1.z.number().describe("Unix timestamp (milliseconds) when the deployment was created"),
    }).nullable().describe("Associated deployment configuration details (null if channel is not yet associated with a deployment)"),
}).and(DeploymentChannelConfigurationVariantSchema);
/**
 * Zod schema for deployment channel deletion request.
 */
exports.DeploymentChannelDeletionRequestSchema = zod_1.z.object({
    id: zod_1.z.string().describe("Unique identifier of the deployment channel to delete"),
    deletePhoneConfig: zod_1.z.boolean().optional().default(true).describe("Whether to also delete associated phone configurations"),
});
