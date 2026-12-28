import { BusinessSupportServices } from "./account-definitions";
export declare enum DeploymentType {
    CALLS = "calls",
    SMS = "sms",
    WEB = "web",
    MOBILE = "mobile-app",
    SOCIAL_MESSAGING = "social-messaging",
    EMAIL = "email"
}
export declare enum DeploymentStatus {
    PENDING = "pending",
    ACTIVE = "active",
    PAUSED = "paused",
    ARCHIVED = "archived"
}
export declare enum ProviderType {
    TWILIO = "twilio",
    SIGNALWIRE = "signal-wire",
    TELNYX = "telnyx",
    MESSAGEBIRD = "messagebird",
    SNS = "sns",
    CUSTOM = "custom"
}
export declare enum PhonePurchaseStatus {
    PENDING = "pending",
    COMPLETED = "completed",
    FAILED = "failed",
    CANCELLED = "cancelled"
}
export declare enum PhoneStatus {
    ACTIVE = "ACTIVE",// used in both SMS and Call channels
    INACTIVE = "INACTIVE",// not used
    SMS_ACTIVE = "SMS_ACTIVE",//used in SMS channel
    CALL_ACTIVE = "CALL_ACTIVE"
}
export declare enum PhoneNumberType {
    LOCAL = "local",
    TOLL_FREE = "toll-free",
    SHORT_CODE = "short-code",
    ALPHANUMERIC = "alphanumeric"
}
export declare enum MobilePlatform {
    IOS = "ios",
    ANDROID = "android"
}
export declare enum OttCommunicationType {
    TEXT = "text",
    VOICE = "voice",
    UNIFIED = "unified"
}
export declare enum DeploymentProvisioningType {
    DIRECT = "direct",
    CHAINED = "chained"
}
export declare enum AssistantType {
    PHONE = "phone",
    WEB = "web",
    EMAIL = "email",
    GENERAL = "general"
}
export declare enum LLMType {
    STS = "sts",
    TTS = "tts",
    STT = "stt",
    TRANSCRIBE = "transcribe",
    TEXT_PROCESSING = "text",
    MULTI_MODE = "multi_mode"
}
export declare enum SupportedProprietor {
    OPENAI = "OpenAI",
    GOOGLE = "Google",
    ANTHROPIC = "Anthropic",
    GROQ = "Groq",
    XAI = "xAI",
    DEEPGRAM = "Deepgram",
    ELEVENLABS = "ElevenLabs",
    DEEPSEEK = "DeepSeek",
    CARTESIA = "Cartesia",
    MICROSOFT = "Microsoft",
    SONIOX = "Soniox",
    QWEN = "Qwen",
    META = "Meta",
    CUSTOM_MODEL = "Custom Model"
}
export declare enum AgentRoleTemplateIdentifier {
    CUSTOMER_SUPPORT_GENERAL = "customer-support-general",
    TECHNICAL_SUPPORT_SPECIALIST = "technical-support-specialist",
    SALES_REPRESENTATIVE = "sales-representative",
    ONBOARDING_SPECIALIST = "onboarding-specialist",
    BILLING_SUPPORT_SPECIALIST = "billing-support-specialist"
}
export declare const AgentCapabilities: typeof BusinessSupportServices;
export type AgentCapabilities = BusinessSupportServices;
