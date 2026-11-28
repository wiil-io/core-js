
import { z } from "zod";
import { BaseModelSchema } from "../base.schema";
import { DeploymentProvisioningType, DeploymentStatus, DeploymentType, MobilePlatform, OttCommunicationType } from "../type-definitions";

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
export enum SocialChannelType {
    TELEGRAM = "TELEGRAM",
    WHATSAPP = "WHATSAPP",
    FACEBOOK_MESSENGER = "FACEBOOK_MESSENGER",
    INSTAGRAM_DM = "INSTAGRAM_DM",
}

/**
 * Interaction modes a social messaging channel can enable.
 *
 * @remarks
 * `voice` and `unified` are currently supported only for WhatsApp channels.
 *
 * @enum {string}
 */
export enum SocialMessagingChannelMode {
    /** Text messaging only */
    MESSAGING = "messaging",
    /** Voice interactions only */
    VOICE = "voice",
    /** Combined messaging and voice */
    UNIFIED = "unified",
}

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
export const PhoneChannelConfigSchema = z.object({
    phoneConfigurationId: z.string().describe("ID of the PhoneConfiguration resource that manages the phone number and telephony provider settings for this channel"),
    hasForwardingEnabled: z.boolean().default(false).describe("Whether call forwarding is enabled for this phone channel, allowing calls to be forwarded to an external number for escalation or overflow handling"),
    forwardingPhoneNumber: z.string().optional().nullable().describe("Phone number in E.164 format to forward calls to when forwarding is enabled (e.g., '+12125551234')"),
});

/**
 * Zod schema for web chat widget appearance settings.
 */
export const WebWidgetConfigurationSchema = z.object({
    position: z.enum(['left', 'right']).default('right').describe("Position of the chat widget on the webpage ('left' or 'right' side of the screen)"),
    theme: z.enum(['light', 'dark', 'custom']).nullable().optional().describe("Visual theme for the chat widget ('light', 'dark', or 'custom' to apply customTheme)"),
    customTheme: z.record(z.string(), z.string()).optional().default({}).describe("Custom theme properties as key-value pairs, applied when theme is 'custom' (e.g., { primaryColor: '#4F46E5' })"),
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
export const WebChannelConfigSchema = z.object({
    communicationType: z.enum(OttCommunicationType).default(OttCommunicationType.UNIFIED).describe("Over-the-top (OTT) communication method for the web channel: 'text', 'voice', or 'unified' (default)"),
    customCssUrl: z.url().optional().nullable().default(null).describe("URL of a custom CSS file used to style the web widget"),
    widgetConfiguration: WebWidgetConfigurationSchema.optional().describe("Configuration settings for the chat widget appearance and behavior"),
});

/**
 * Zod schema for mobile app channel configuration.
 *
 * Configuration specific to mobile application channels for native iOS and Android integrations.
 * Enables SDK-based integration with platform-specific UI components.
 */
export const MobileAppChannelConfigSchema = z.object({
    packageName: z.string().default('').describe("Package name or bundle identifier for the mobile application (e.g., 'com.company.app')"),
    platform: z.enum(MobilePlatform).default(MobilePlatform.IOS).describe("Mobile platform this channel targets ('ios' or 'android') for platform-specific SDK integration"),
});

/**
 * Zod schema for social messaging channel configuration.
 *
 * @remarks
 * `channelMode` values other than `messaging` are only valid for WhatsApp channels.
 */
export const SocialMessagingChannelConfigSchema = z.object({
    socialMessagingConfigurationId: z.string().describe("ID of the social messaging provider configuration for this channel"),
    channelType: z.enum(SocialChannelType).describe("Social messaging provider channel type ('TELEGRAM', 'WHATSAPP', 'FACEBOOK_MESSENGER', 'INSTAGRAM_DM')"),
    channelMode: z.enum(SocialMessagingChannelMode).default(SocialMessagingChannelMode.MESSAGING).describe("Enabled interaction mode: 'messaging' (default), 'voice' or 'unified'. 'voice' and 'unified' are supported only for WhatsApp"),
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
export const EmailChannelConfigSchema = z.object({
    emailConfigurationId: z.string().describe("ID of the email provider configuration for this channel"),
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
const BaseDeploymentChannelSchema = BaseModelSchema.safeExtend({
    deploymentType: z.enum(DeploymentType).describe("Type of deployment channel: 'calls', 'sms', 'web', 'mobile-app', 'social-messaging' or 'email'"),
    channelName: z.string().optional().describe("Optional human-readable name for the channel used in administrative interfaces and reporting"),
    recordingEnabled: z.boolean().default(true).describe("Whether interactions through this channel should be recorded for compliance, quality assurance, and training purposes"),
    isSystemChannel: z.boolean().default(false).describe("Read-only. Whether this is a system-generated channel that cannot be deleted"),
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
export const CallChannelSchema = BaseDeploymentChannelSchema.omit({ deploymentType: true }).safeExtend({
    channelIdentifier: z.string().regex(phoneNumberPattern, 'Phone number must be in E.164 format (e.g., +12125551234)').describe("Phone number in E.164 international format that serves as the inbound endpoint for voice calls (e.g., '+12125551234')"),
    deploymentType: z.literal(DeploymentType.CALLS).describe("Channel type identifier, fixed to 'calls' for voice telephony channels"),
    configuration: PhoneChannelConfigSchema.describe("Phone-specific configuration including the phone configuration reference and call forwarding options"),
});

/**
 * Zod schema for an SMS deployment channel.
 */
export const SmsChannelSchema = BaseDeploymentChannelSchema.omit({ deploymentType: true }).safeExtend({
    channelIdentifier: z.string().regex(phoneNumberPattern, 'Phone number must be in E.164 format (e.g., +12125551234)').describe("Phone number in E.164 international format that serves as the endpoint for SMS messaging (e.g., '+12125551234')"),
    deploymentType: z.literal(DeploymentType.SMS).describe("Channel type identifier, fixed to 'sms' for text messaging channels"),
    configuration: PhoneChannelConfigSchema.describe("Phone-specific configuration including the phone configuration reference for SMS delivery"),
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
export const WebChannelSchema = BaseDeploymentChannelSchema.omit({ deploymentType: true }).safeExtend({
    channelIdentifier: z.string().regex(webSiteUrlPattern, 'Invalid website URL format').describe("Website URL where the chat widget will be deployed (e.g., 'https://example.com' or 'localhost:3000' for development)"),
    allowedOrigins: z.array(z.string().regex(webSiteUrlPattern, 'Invalid website URL format')).optional().describe("Read-only. Additional origins the widget may run on, such as staging or a www variant. The widget is refused on any origin not listed here or in channelIdentifier"),
    deploymentType: z.literal(DeploymentType.WEB).describe("Channel type identifier, fixed to 'web' for browser-based chat widget channels"),
    configuration: WebChannelConfigSchema.describe("Web-specific configuration including communication type, custom CSS and chat widget appearance"),
});

/**
 * Zod schema for a mobile app deployment channel.
 */
export const MobileAppChannelSchema = BaseDeploymentChannelSchema.omit({ deploymentType: true }).safeExtend({
    channelIdentifier: z.string().describe("Unique identifier for the mobile application deployment (typically the app bundle ID or package name)"),
    deploymentType: z.literal(DeploymentType.MOBILE).describe("Channel type identifier, fixed to 'mobile-app' for native mobile application channels"),
    configuration: MobileAppChannelConfigSchema.describe("Mobile-specific configuration including platform selection and app package identification"),
});

/**
 * Zod schema for a social messaging deployment channel (WhatsApp, Telegram, Messenger, Instagram DM).
 */
export const SocialMessagingChannelSchema = BaseDeploymentChannelSchema.omit({ deploymentType: true }).safeExtend({
    channelIdentifier: z.string().min(1).describe("Provider-specific social channel identifier (e.g., WhatsApp business phone number or Telegram bot username)"),
    deploymentType: z.literal(DeploymentType.SOCIAL_MESSAGING).describe("Channel type identifier, fixed to 'social-messaging' for social messaging channels"),
    configuration: SocialMessagingChannelConfigSchema.describe("Social messaging configuration including provider configuration reference, channel type and mode"),
});

/**
 * Zod schema for an email deployment channel.
 */
export const EmailChannelSchema = BaseDeploymentChannelSchema.omit({ deploymentType: true }).safeExtend({
    channelIdentifier: z.email().describe("Email address that serves as the endpoint for email interactions (e.g., 'support@example.com')"),
    deploymentType: z.literal(DeploymentType.EMAIL).describe("Channel type identifier, fixed to 'email' for email channels"),
    configuration: EmailChannelConfigSchema.describe("Email-specific configuration including the email provider configuration reference"),
});

/**
 * Type definition for call channel.
 */
export type CallChannelType = z.infer<typeof CallChannelSchema>;

/**
 * Type definition for SMS channel.
 */
export type SmsChannelType = z.infer<typeof SmsChannelSchema>;

/**
 * Type definition for web widget configuration.
 */
export type WebWidgetConfiguration = z.infer<typeof WebWidgetConfigurationSchema>;

/**
 * Type definition for web channel.
 */
export type WebChannelType = z.infer<typeof WebChannelSchema>;

/**
 * Type definition for mobile app channel.
 */
export type MobileAppChannelType = z.infer<typeof MobileAppChannelSchema>;

/**
 * Type definition for social messaging channel.
 */
export type SocialMessagingChannelType = z.infer<typeof SocialMessagingChannelSchema>;

/**
 * Type definition for email channel.
 */
export type EmailChannelType = z.infer<typeof EmailChannelSchema>;

/**
 * Channel schema used to validate a creation request for each deployment type.
 */
const channelSchemaByType = {
    [DeploymentType.CALLS]: CallChannelSchema.omit({ id: true }),
    [DeploymentType.SMS]: SmsChannelSchema.omit({ id: true }),
    [DeploymentType.WEB]: WebChannelSchema.omit({ id: true }),
    [DeploymentType.MOBILE]: MobileAppChannelSchema.omit({ id: true }),
    [DeploymentType.SOCIAL_MESSAGING]: SocialMessagingChannelSchema.omit({ id: true }),
    [DeploymentType.EMAIL]: EmailChannelSchema.omit({ id: true }),
} satisfies Record<DeploymentType, z.ZodType>;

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
export const DeploymentChannelRequestSchema = z.object({
    deploymentType: z.enum(DeploymentType).describe("Type of deployment channel to create: 'calls', 'sms', 'web', 'mobile-app', 'social-messaging' or 'email'"),
    channelName: z.string().optional().describe("Optional human-readable name for the channel"),
    recordingEnabled: z.boolean().default(true).describe("Whether to enable interaction recording for this channel"),
    channelIdentifier: z.string().describe("Channel-specific identifier: phone number for calls/SMS, website URL for web, package name for mobile, provider channel identifier for social messaging, email address for email"),
    configuration: z.record(z.string(), z.any()).describe("Channel-specific configuration object matching the deployment type (PhoneChannelConfig, WebChannelConfig, MobileAppChannelConfig, SocialMessagingChannelConfig or EmailChannelConfig)"),
    createdAt: z.number().optional().describe("Unix timestamp (milliseconds) when the channel was created (auto-generated if not provided)"),
    updatedAt: z.number().optional().describe("Unix timestamp (milliseconds) when the channel was last updated (auto-generated if not provided)"),
}).superRefine((data, ctx) => {
    const channelSchema: z.ZodType | undefined = channelSchemaByType[data.deploymentType];
    if (!channelSchema) return;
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
const DeploymentChannelVariantSchema = z.discriminatedUnion('deploymentType', [
    z.object({
        deploymentType: z.literal(DeploymentType.CALLS).describe("Voice call channel"),
        channelIdentifier: z.string().regex(phoneNumberPattern).describe("Phone number in E.164 format for calls"),
        configuration: PhoneChannelConfigSchema.describe("Call-specific configuration settings"),
    }),
    z.object({
        deploymentType: z.literal(DeploymentType.SMS).describe("SMS channel"),
        channelIdentifier: z.string().regex(phoneNumberPattern).describe("Phone number in E.164 format for SMS"),
        configuration: PhoneChannelConfigSchema.describe("SMS-specific configuration settings"),
    }),
    z.object({
        deploymentType: z.literal(DeploymentType.WEB).describe("Web chat widget channel"),
        channelIdentifier: z.string().regex(webSiteUrlPattern).describe("Website URL for web widget deployment"),
        allowedOrigins: WebChannelSchema.shape.allowedOrigins,
        configuration: WebChannelConfigSchema.describe("Web-specific configuration settings"),
    }),
    z.object({
        deploymentType: z.literal(DeploymentType.MOBILE).describe("Mobile app channel"),
        channelIdentifier: z.string().describe("Mobile app identifier"),
        configuration: MobileAppChannelConfigSchema.describe("Mobile-specific configuration settings"),
    }),
    z.object({
        deploymentType: z.literal(DeploymentType.SOCIAL_MESSAGING).describe("Social messaging channel"),
        channelIdentifier: z.string().min(1).describe("Provider-specific social channel identifier"),
        configuration: SocialMessagingChannelConfigSchema.describe("Social messaging channel configuration"),
    }),
    z.object({
        deploymentType: z.literal(DeploymentType.EMAIL).describe("Email channel"),
        channelIdentifier: z.email().describe("Email address for email interactions"),
        configuration: EmailChannelConfigSchema.describe("Email-specific configuration settings"),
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
export const DeploymentChannelSchema = BaseDeploymentChannelSchema.safeExtend({
    channelIdentifier: z.string().describe("Channel-specific identifier: phone number (E.164) for calls/SMS, website URL for web, app identifier for mobile, provider channel identifier for social messaging, email address for email"),
}).and(DeploymentChannelVariantSchema);

/**
 * Type definition for deployment channel.
 */
export type DeploymentChannel = z.infer<typeof DeploymentChannelSchema>;

/**
 * Zod schema for creating a deployment channel (alias of DeploymentChannelRequestSchema).
 */
export const CreateDeploymentChannelSchema = DeploymentChannelRequestSchema;

/**
 * Type definition for creating a deployment channel.
 */
export type CreateDeploymentChannel = z.input<typeof CreateDeploymentChannelSchema>;

/**
 * Zod schema for updating an existing deployment channel.
 *
 * All fields except `id` are optional; only the supplied fields are changed.
 */
export const DeploymentChannelUpdateRequestSchema = z.object({
    id: z.string().describe("Unique identifier of the deployment channel to update"),
    deploymentType: z.enum(DeploymentType).optional().describe("Optional update to the channel type (generally not recommended to change after creation)"),
    channelName: z.string().optional().describe("Optional update to the human-readable channel name"),
    recordingEnabled: z.boolean().optional().describe("Optional update to the recording settings for this channel"),
    channelIdentifier: z.string().optional().describe("Optional update to the channel identifier (phone number, URL, app identifier, social channel identifier or email address)"),
    configuration: z.record(z.string(), z.any()).optional().describe("Optional update to the channel-specific configuration object"),
});

/**
 * Type definition for updating a deployment channel.
 */
export type UpdateDeploymentChannel = z.input<typeof DeploymentChannelUpdateRequestSchema>;

/**
 * Type definition for deployment channel request.
 */
export type DeploymentChannelRequest = z.infer<typeof DeploymentChannelRequestSchema>;

/**
 * Type definition for deployment channel (alias).
 */
export type DeploymentChannelType = z.infer<typeof DeploymentChannelSchema>;

/**
 * Type definition for deployment channel update (alias).
 */
export type DeploymentChannelUpdate = z.infer<typeof DeploymentChannelUpdateRequestSchema>;

/**
 * Channel configuration for each deployment type, discriminated by `deploymentType`.
 */
const DeploymentChannelConfigurationVariantSchema = z.discriminatedUnion('deploymentType', [
    z.object({ deploymentType: z.literal(DeploymentType.CALLS), configuration: PhoneChannelConfigSchema.describe("Call-specific configuration settings") }),
    z.object({ deploymentType: z.literal(DeploymentType.SMS), configuration: PhoneChannelConfigSchema.describe("SMS-specific configuration settings") }),
    z.object({ deploymentType: z.literal(DeploymentType.WEB), configuration: WebChannelConfigSchema.describe("Web-specific configuration settings") }),
    z.object({ deploymentType: z.literal(DeploymentType.MOBILE), configuration: MobileAppChannelConfigSchema.describe("Mobile-specific configuration settings") }),
    z.object({ deploymentType: z.literal(DeploymentType.SOCIAL_MESSAGING), configuration: SocialMessagingChannelConfigSchema.describe("Social messaging channel configuration") }),
    z.object({ deploymentType: z.literal(DeploymentType.EMAIL), configuration: EmailChannelConfigSchema.describe("Email-specific configuration settings") }),
]);

/**
 * Zod schema for deployment channel with associated deployment information.
 *
 * Extended view of a deployment channel that includes its associated deployment configuration
 * details. Used on phone configurations (voiceChannel, smsChannel).
 */
export const DeploymentChannelWithDeploymentSchema = z.object({
    id: z.string().describe("Unique identifier for the deployment channel"),
    deploymentType: z.enum(DeploymentType).describe("Type of deployment channel"),
    channelName: z.string().optional().describe("Optional human-readable name for the channel"),
    recordingEnabled: z.boolean().default(true).describe("Whether interactions through this channel are being recorded"),
    channelIdentifier: z.string().describe("Channel-specific identifier (phone number, URL, app identifier, social channel identifier or email address)"),
    deployment: z.object({
        id: z.string().describe("Unique identifier for the deployment configuration"),
        projectId: z.string().describe("ID of the project this deployment belongs to"),
        deploymentChannelId: z.string().describe("ID of this deployment channel (should match the parent channel's id)"),
        deploymentName: z.string().optional().describe("Optional human-readable name for the deployment"),
        agentConfigurationId: z.string().describe("ID of the agent configuration used by this deployment"),
        instructionConfigurationId: z.string().describe("ID of the instruction configuration used by this deployment"),
        provisioningConfigChainId: z.string().optional().nullable().describe("Optional ID of the provisioning chain for voice processing (STT â†’ Agent â†’ TTS)"),
        provisioningType: z.enum(DeploymentProvisioningType).optional().nullable().describe("How this deployment is provisioned ('direct' or 'chained')"),
        deploymentStatus: z.enum(DeploymentStatus).describe("Current operational status of the deployment"),
        isActive: z.boolean().default(false).describe("Whether this deployment is currently active and accepting interactions"),
        project: z.any().optional().nullable().describe("Optional populated project details"),
        agent: z.any().optional().nullable().describe("Optional populated agent configuration details"),
        instruction: z.any().optional().nullable().describe("Optional populated instruction configuration details"),
        createdAt: z.number().describe("Unix timestamp (milliseconds) when the deployment was created"),
    }).nullable().describe("Associated deployment configuration details (null if channel is not yet associated with a deployment)"),
}).and(DeploymentChannelConfigurationVariantSchema);

/**
 * Type definition for deployment channel with deployment information.
 */
export type DeploymentChannelInfo = z.infer<typeof DeploymentChannelWithDeploymentSchema>;

/**
 * Zod schema for deployment channel deletion request.
 */
export const DeploymentChannelDeletionRequestSchema = z.object({
    id: z.string().describe("Unique identifier of the deployment channel to delete"),
    deletePhoneConfig: z.boolean().optional().default(true).describe("Whether to also delete associated phone configurations"),
});

/**
 * Type definition for deployment channel deletion request.
 */
export type DeploymentChannelDeletionRequest = z.infer<typeof DeploymentChannelDeletionRequestSchema>;
