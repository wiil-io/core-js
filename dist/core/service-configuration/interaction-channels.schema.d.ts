import { z } from "zod";
import { DeploymentProvisioningType, DeploymentStatus, DeploymentType, MobilePlatform, OttCommunicationType } from "../type-definitions";
/**
 * Social messaging provider channel types.
 *
 * @enum {string}
 */
export declare enum SocialChannelType {
    TELEGRAM = "TELEGRAM",
    WHATSAPP = "WHATSAPP",
    FACEBOOK_MESSENGER = "FACEBOOK_MESSENGER",
    INSTAGRAM_DM = "INSTAGRAM_DM"
}
/**
 * Interaction modes a social messaging channel can enable.
 *
 * @remarks
 * `voice` and `unified` are currently supported only for WhatsApp channels.
 *
 * @enum {string}
 */
export declare enum SocialMessagingChannelMode {
    /** Text messaging only */
    MESSAGING = "messaging",
    /** Voice interactions only */
    VOICE = "voice",
    /** Combined messaging and voice */
    UNIFIED = "unified"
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
export declare const PhoneChannelConfigSchema: z.ZodObject<{
    phoneConfigurationId: z.ZodString;
    hasForwardingEnabled: z.ZodDefault<z.ZodBoolean>;
    forwardingPhoneNumber: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, z.core.$strip>;
/**
 * Zod schema for web chat widget appearance settings.
 */
export declare const WebWidgetConfigurationSchema: z.ZodObject<{
    position: z.ZodDefault<z.ZodEnum<{
        left: "left";
        right: "right";
    }>>;
    theme: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        custom: "custom";
        light: "light";
        dark: "dark";
    }>>>;
    customTheme: z.ZodDefault<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>>;
}, z.core.$strip>;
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
export declare const WebChannelConfigSchema: z.ZodObject<{
    communicationType: z.ZodDefault<z.ZodEnum<typeof OttCommunicationType>>;
    customCssUrl: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodURL>>>;
    widgetConfiguration: z.ZodOptional<z.ZodObject<{
        position: z.ZodDefault<z.ZodEnum<{
            left: "left";
            right: "right";
        }>>;
        theme: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            custom: "custom";
            light: "light";
            dark: "dark";
        }>>>;
        customTheme: z.ZodDefault<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
/**
 * Zod schema for mobile app channel configuration.
 *
 * Configuration specific to mobile application channels for native iOS and Android integrations.
 * Enables SDK-based integration with platform-specific UI components.
 */
export declare const MobileAppChannelConfigSchema: z.ZodObject<{
    packageName: z.ZodDefault<z.ZodString>;
    platform: z.ZodDefault<z.ZodEnum<typeof MobilePlatform>>;
}, z.core.$strip>;
/**
 * Zod schema for social messaging channel configuration.
 *
 * @remarks
 * `channelMode` values other than `messaging` are only valid for WhatsApp channels.
 */
export declare const SocialMessagingChannelConfigSchema: z.ZodObject<{
    socialMessagingConfigurationId: z.ZodString;
    channelType: z.ZodEnum<typeof SocialChannelType>;
    channelMode: z.ZodDefault<z.ZodEnum<typeof SocialMessagingChannelMode>>;
}, z.core.$strip>;
/**
 * Zod schema for email channel configuration.
 */
export declare const EmailChannelConfigSchema: z.ZodObject<{
    emailConfigurationId: z.ZodString;
}, z.core.$strip>;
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
export declare const CallChannelSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    channelName: z.ZodOptional<z.ZodString>;
    recordingEnabled: z.ZodDefault<z.ZodBoolean>;
    isSystemChannel: z.ZodDefault<z.ZodBoolean>;
    channelIdentifier: z.ZodString;
    deploymentType: z.ZodLiteral<DeploymentType.CALLS>;
    configuration: z.ZodObject<{
        phoneConfigurationId: z.ZodString;
        hasForwardingEnabled: z.ZodDefault<z.ZodBoolean>;
        forwardingPhoneNumber: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    }, z.core.$strip>;
}, z.core.$strip>;
/**
 * Zod schema for an SMS deployment channel.
 */
export declare const SmsChannelSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    channelName: z.ZodOptional<z.ZodString>;
    recordingEnabled: z.ZodDefault<z.ZodBoolean>;
    isSystemChannel: z.ZodDefault<z.ZodBoolean>;
    channelIdentifier: z.ZodString;
    deploymentType: z.ZodLiteral<DeploymentType.SMS>;
    configuration: z.ZodObject<{
        phoneConfigurationId: z.ZodString;
        hasForwardingEnabled: z.ZodDefault<z.ZodBoolean>;
        forwardingPhoneNumber: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    }, z.core.$strip>;
}, z.core.$strip>;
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
export declare const WebChannelSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    channelName: z.ZodOptional<z.ZodString>;
    recordingEnabled: z.ZodDefault<z.ZodBoolean>;
    isSystemChannel: z.ZodDefault<z.ZodBoolean>;
    channelIdentifier: z.ZodString;
    allowedOrigins: z.ZodOptional<z.ZodArray<z.ZodString>>;
    deploymentType: z.ZodLiteral<DeploymentType.WEB>;
    configuration: z.ZodObject<{
        communicationType: z.ZodDefault<z.ZodEnum<typeof OttCommunicationType>>;
        customCssUrl: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodURL>>>;
        widgetConfiguration: z.ZodOptional<z.ZodObject<{
            position: z.ZodDefault<z.ZodEnum<{
                left: "left";
                right: "right";
            }>>;
            theme: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                custom: "custom";
                light: "light";
                dark: "dark";
            }>>>;
            customTheme: z.ZodDefault<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
}, z.core.$strip>;
/**
 * Zod schema for a mobile app deployment channel.
 */
export declare const MobileAppChannelSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    channelName: z.ZodOptional<z.ZodString>;
    recordingEnabled: z.ZodDefault<z.ZodBoolean>;
    isSystemChannel: z.ZodDefault<z.ZodBoolean>;
    channelIdentifier: z.ZodString;
    deploymentType: z.ZodLiteral<DeploymentType.MOBILE>;
    configuration: z.ZodObject<{
        packageName: z.ZodDefault<z.ZodString>;
        platform: z.ZodDefault<z.ZodEnum<typeof MobilePlatform>>;
    }, z.core.$strip>;
}, z.core.$strip>;
/**
 * Zod schema for a social messaging deployment channel (WhatsApp, Telegram, Messenger, Instagram DM).
 */
export declare const SocialMessagingChannelSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    channelName: z.ZodOptional<z.ZodString>;
    recordingEnabled: z.ZodDefault<z.ZodBoolean>;
    isSystemChannel: z.ZodDefault<z.ZodBoolean>;
    channelIdentifier: z.ZodString;
    deploymentType: z.ZodLiteral<DeploymentType.SOCIAL_MESSAGING>;
    configuration: z.ZodObject<{
        socialMessagingConfigurationId: z.ZodString;
        channelType: z.ZodEnum<typeof SocialChannelType>;
        channelMode: z.ZodDefault<z.ZodEnum<typeof SocialMessagingChannelMode>>;
    }, z.core.$strip>;
}, z.core.$strip>;
/**
 * Zod schema for an email deployment channel.
 */
export declare const EmailChannelSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    channelName: z.ZodOptional<z.ZodString>;
    recordingEnabled: z.ZodDefault<z.ZodBoolean>;
    isSystemChannel: z.ZodDefault<z.ZodBoolean>;
    channelIdentifier: z.ZodEmail;
    deploymentType: z.ZodLiteral<DeploymentType.EMAIL>;
    configuration: z.ZodObject<{
        emailConfigurationId: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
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
export declare const DeploymentChannelRequestSchema: z.ZodObject<{
    deploymentType: z.ZodEnum<typeof DeploymentType>;
    channelName: z.ZodOptional<z.ZodString>;
    recordingEnabled: z.ZodDefault<z.ZodBoolean>;
    channelIdentifier: z.ZodString;
    configuration: z.ZodRecord<z.ZodString, z.ZodAny>;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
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
export declare const DeploymentChannelSchema: z.ZodIntersection<z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    deploymentType: z.ZodEnum<typeof DeploymentType>;
    channelName: z.ZodOptional<z.ZodString>;
    recordingEnabled: z.ZodDefault<z.ZodBoolean>;
    isSystemChannel: z.ZodDefault<z.ZodBoolean>;
    channelIdentifier: z.ZodString;
}, z.core.$strip>, z.ZodDiscriminatedUnion<[z.ZodObject<{
    deploymentType: z.ZodLiteral<DeploymentType.CALLS>;
    channelIdentifier: z.ZodString;
    configuration: z.ZodObject<{
        phoneConfigurationId: z.ZodString;
        hasForwardingEnabled: z.ZodDefault<z.ZodBoolean>;
        forwardingPhoneNumber: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    deploymentType: z.ZodLiteral<DeploymentType.SMS>;
    channelIdentifier: z.ZodString;
    configuration: z.ZodObject<{
        phoneConfigurationId: z.ZodString;
        hasForwardingEnabled: z.ZodDefault<z.ZodBoolean>;
        forwardingPhoneNumber: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    deploymentType: z.ZodLiteral<DeploymentType.WEB>;
    channelIdentifier: z.ZodString;
    allowedOrigins: z.ZodOptional<z.ZodArray<z.ZodString>>;
    configuration: z.ZodObject<{
        communicationType: z.ZodDefault<z.ZodEnum<typeof OttCommunicationType>>;
        customCssUrl: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodURL>>>;
        widgetConfiguration: z.ZodOptional<z.ZodObject<{
            position: z.ZodDefault<z.ZodEnum<{
                left: "left";
                right: "right";
            }>>;
            theme: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                custom: "custom";
                light: "light";
                dark: "dark";
            }>>>;
            customTheme: z.ZodDefault<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    deploymentType: z.ZodLiteral<DeploymentType.MOBILE>;
    channelIdentifier: z.ZodString;
    configuration: z.ZodObject<{
        packageName: z.ZodDefault<z.ZodString>;
        platform: z.ZodDefault<z.ZodEnum<typeof MobilePlatform>>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    deploymentType: z.ZodLiteral<DeploymentType.SOCIAL_MESSAGING>;
    channelIdentifier: z.ZodString;
    configuration: z.ZodObject<{
        socialMessagingConfigurationId: z.ZodString;
        channelType: z.ZodEnum<typeof SocialChannelType>;
        channelMode: z.ZodDefault<z.ZodEnum<typeof SocialMessagingChannelMode>>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    deploymentType: z.ZodLiteral<DeploymentType.EMAIL>;
    channelIdentifier: z.ZodEmail;
    configuration: z.ZodObject<{
        emailConfigurationId: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>], "deploymentType">>;
/**
 * Type definition for deployment channel.
 */
export type DeploymentChannel = z.infer<typeof DeploymentChannelSchema>;
/**
 * Zod schema for creating a deployment channel (alias of DeploymentChannelRequestSchema).
 */
export declare const CreateDeploymentChannelSchema: z.ZodObject<{
    deploymentType: z.ZodEnum<typeof DeploymentType>;
    channelName: z.ZodOptional<z.ZodString>;
    recordingEnabled: z.ZodDefault<z.ZodBoolean>;
    channelIdentifier: z.ZodString;
    configuration: z.ZodRecord<z.ZodString, z.ZodAny>;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
/**
 * Type definition for creating a deployment channel.
 */
export type CreateDeploymentChannel = z.input<typeof CreateDeploymentChannelSchema>;
/**
 * Zod schema for updating an existing deployment channel.
 *
 * All fields except `id` are optional; only the supplied fields are changed.
 */
export declare const DeploymentChannelUpdateRequestSchema: z.ZodObject<{
    id: z.ZodString;
    deploymentType: z.ZodOptional<z.ZodEnum<typeof DeploymentType>>;
    channelName: z.ZodOptional<z.ZodString>;
    recordingEnabled: z.ZodOptional<z.ZodBoolean>;
    channelIdentifier: z.ZodOptional<z.ZodString>;
    configuration: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
}, z.core.$strip>;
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
 * Zod schema for deployment channel with associated deployment information.
 *
 * Extended view of a deployment channel that includes its associated deployment configuration
 * details. Used on phone configurations (voiceChannel, smsChannel).
 */
export declare const DeploymentChannelWithDeploymentSchema: z.ZodIntersection<z.ZodObject<{
    id: z.ZodString;
    deploymentType: z.ZodEnum<typeof DeploymentType>;
    channelName: z.ZodOptional<z.ZodString>;
    recordingEnabled: z.ZodDefault<z.ZodBoolean>;
    channelIdentifier: z.ZodString;
    deployment: z.ZodNullable<z.ZodObject<{
        id: z.ZodString;
        projectId: z.ZodString;
        deploymentChannelId: z.ZodString;
        deploymentName: z.ZodOptional<z.ZodString>;
        agentConfigurationId: z.ZodString;
        instructionConfigurationId: z.ZodString;
        provisioningConfigChainId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        provisioningType: z.ZodNullable<z.ZodOptional<z.ZodEnum<typeof DeploymentProvisioningType>>>;
        deploymentStatus: z.ZodEnum<typeof DeploymentStatus>;
        isActive: z.ZodDefault<z.ZodBoolean>;
        project: z.ZodNullable<z.ZodOptional<z.ZodAny>>;
        agent: z.ZodNullable<z.ZodOptional<z.ZodAny>>;
        instruction: z.ZodNullable<z.ZodOptional<z.ZodAny>>;
        createdAt: z.ZodNumber;
    }, z.core.$strip>>;
}, z.core.$strip>, z.ZodDiscriminatedUnion<[z.ZodObject<{
    deploymentType: z.ZodLiteral<DeploymentType.CALLS>;
    configuration: z.ZodObject<{
        phoneConfigurationId: z.ZodString;
        hasForwardingEnabled: z.ZodDefault<z.ZodBoolean>;
        forwardingPhoneNumber: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    deploymentType: z.ZodLiteral<DeploymentType.SMS>;
    configuration: z.ZodObject<{
        phoneConfigurationId: z.ZodString;
        hasForwardingEnabled: z.ZodDefault<z.ZodBoolean>;
        forwardingPhoneNumber: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    deploymentType: z.ZodLiteral<DeploymentType.WEB>;
    configuration: z.ZodObject<{
        communicationType: z.ZodDefault<z.ZodEnum<typeof OttCommunicationType>>;
        customCssUrl: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodURL>>>;
        widgetConfiguration: z.ZodOptional<z.ZodObject<{
            position: z.ZodDefault<z.ZodEnum<{
                left: "left";
                right: "right";
            }>>;
            theme: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                custom: "custom";
                light: "light";
                dark: "dark";
            }>>>;
            customTheme: z.ZodDefault<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    deploymentType: z.ZodLiteral<DeploymentType.MOBILE>;
    configuration: z.ZodObject<{
        packageName: z.ZodDefault<z.ZodString>;
        platform: z.ZodDefault<z.ZodEnum<typeof MobilePlatform>>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    deploymentType: z.ZodLiteral<DeploymentType.SOCIAL_MESSAGING>;
    configuration: z.ZodObject<{
        socialMessagingConfigurationId: z.ZodString;
        channelType: z.ZodEnum<typeof SocialChannelType>;
        channelMode: z.ZodDefault<z.ZodEnum<typeof SocialMessagingChannelMode>>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    deploymentType: z.ZodLiteral<DeploymentType.EMAIL>;
    configuration: z.ZodObject<{
        emailConfigurationId: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>], "deploymentType">>;
/**
 * Type definition for deployment channel with deployment information.
 */
export type DeploymentChannelInfo = z.infer<typeof DeploymentChannelWithDeploymentSchema>;
/**
 * Zod schema for deployment channel deletion request.
 */
export declare const DeploymentChannelDeletionRequestSchema: z.ZodObject<{
    id: z.ZodString;
    deletePhoneConfig: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
}, z.core.$strip>;
/**
 * Type definition for deployment channel deletion request.
 */
export type DeploymentChannelDeletionRequest = z.infer<typeof DeploymentChannelDeletionRequestSchema>;
