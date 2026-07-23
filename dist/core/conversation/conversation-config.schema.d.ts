import { z } from "zod";
import { MessageType } from "./conversation-message.schema";
import { ConversationDirection, ConversationStatus, ConversationSummarySentiment, ServiceConversationType } from "../type-definitions";
/**
 * @fileoverview Conversation configuration schema definitions.
 *
 * Conversations represent individual interaction sessions between users and AI agents through various channels
 * (phone, SMS, web chat, email). They track message history, status progression, call metadata, and relationship
 * to deployment configurations. Each conversation is scoped to a project.
 *
 * @deprecated This module is no longer supported and is scheduled for removal in a future major
 * version. Do not use these schemas for new integrations. Every export in this file is deprecated.
 *
 * @module conversation/conversation-config
 */
/**
 * Conversation summary schema.
 *
 * AI-generated summary capturing the essence of a conversation including key discussion points,
 * required follow-up actions, and overall sentiment analysis. Generated post-conversation for
 * reporting, analytics, and customer service quality assurance.
 *
 * @deprecated No longer supported; scheduled for removal in a future major version.
 */
export declare const ConversationSummarySchema: z.ZodObject<{
    summary: z.ZodString;
    key_points: z.ZodArray<z.ZodString>;
    action_items: z.ZodArray<z.ZodString>;
    sentiment: z.ZodEnum<typeof ConversationSummarySentiment>;
}, z.core.$strip>;
/**
 * Message schema for conversation messages.
 *
 * Lightweight message representation used within conversation configurations. Simplified version
 * compared to the full ConversationMessageSchema for efficient storage and retrieval in conversation
 * message arrays.
 *
 * @deprecated No longer supported; scheduled for removal in a future major version.
 */
export declare const MessageSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    messageId: z.ZodString;
    content: z.ZodString;
    message_type: z.ZodEnum<typeof MessageType>;
    timestamp: z.ZodDate;
    metadata: z.ZodRecord<z.ZodString, z.ZodAny>;
    created_at: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
/** @deprecated No longer supported; scheduled for removal in a future major version. */
export type Message = z.infer<typeof MessageSchema>;
/**
 * Display message schema.
 *
 * Simplified message format for UI display purposes, containing only the
 * essential fields needed for rendering messages in chat interfaces.
 *
 * @deprecated No longer supported; scheduled for removal in a future major version.
 */
export declare const DisplayMessageSchema: z.ZodObject<{
    id: z.ZodString;
    sender: z.ZodUnion<readonly [z.ZodLiteral<"user">, z.ZodLiteral<"assistant">]>;
    content: z.ZodString;
    timestamp: z.ZodDate;
}, z.core.$strip>;
/** @deprecated No longer supported; scheduled for removal in a future major version. */
export type DisplayMessage = z.infer<typeof DisplayMessageSchema>;
/**
 * Conversation context schema.
 *
 * Optional context to guide conversations, enabling deep-linking to specific
 * products, services, or resources. Used to pre-populate conversation context
 * when users click through from specific pages or marketing campaigns.
 *
 * @deprecated No longer supported; scheduled for removal in a future major version.
 */
export declare const ConversationContextSchema: z.ZodObject<{
    message: z.ZodOptional<z.ZodString>;
    productId: z.ZodOptional<z.ZodString>;
    menuItemId: z.ZodOptional<z.ZodString>;
    serviceId: z.ZodOptional<z.ZodString>;
    propertyId: z.ZodOptional<z.ZodString>;
    resourceId: z.ZodOptional<z.ZodString>;
    requiredServiceId: z.ZodOptional<z.ZodString>;
    locationId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
/** @deprecated No longer supported; scheduled for removal in a future major version. */
export type ConversationContext = z.infer<typeof ConversationContextSchema>;
/**
 * Union of all conversation message types.
 *
 * Discriminated union supporting user, AI agent, human agent, and system messages
 * for both chat and email channels.
 *
 * @deprecated No longer supported; scheduled for removal in a future major version.
 */
export declare const ConversationMessageSchema: z.ZodUnion<readonly [z.ZodObject<{
    conversation_config_id: z.ZodString;
    message: z.ZodString;
    timestamp: z.ZodDefault<z.ZodNumber>;
    llm_conversation_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    message_type: z.ZodDefault<z.ZodLiteral<MessageType.USER>>;
    user_message_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    last_assistant_message_id: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    conversation_config_id: z.ZodString;
    message: z.ZodString;
    timestamp: z.ZodDefault<z.ZodNumber>;
    llm_conversation_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    message_type: z.ZodDefault<z.ZodLiteral<MessageType.AGENT>>;
    assistant_message_id: z.ZodString;
    last_user_message_id: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    conversation_config_id: z.ZodString;
    message: z.ZodString;
    timestamp: z.ZodDefault<z.ZodNumber>;
    llm_conversation_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    subject: z.ZodString;
    isEmail: z.ZodDefault<z.ZodLiteral<true>>;
    message_type: z.ZodDefault<z.ZodLiteral<MessageType.USER>>;
    provider_message_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, z.core.$strip>, z.ZodObject<{
    conversation_config_id: z.ZodString;
    message: z.ZodString;
    timestamp: z.ZodDefault<z.ZodNumber>;
    llm_conversation_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    subject: z.ZodString;
    isEmail: z.ZodDefault<z.ZodLiteral<true>>;
    message_type: z.ZodDefault<z.ZodLiteral<MessageType.AGENT>>;
}, z.core.$strip>, z.ZodObject<{
    conversation_config_id: z.ZodString;
    message: z.ZodString;
    timestamp: z.ZodDefault<z.ZodNumber>;
    llm_conversation_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    message_type: z.ZodDefault<z.ZodLiteral<MessageType.HUMAN_AGENT>>;
    agent_message_id: z.ZodString;
    agent_session_id: z.ZodString;
    last_user_message_id: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    conversation_config_id: z.ZodString;
    message: z.ZodString;
    timestamp: z.ZodDefault<z.ZodNumber>;
    llm_conversation_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    subject: z.ZodString;
    isEmail: z.ZodDefault<z.ZodLiteral<true>>;
    message_type: z.ZodDefault<z.ZodLiteral<MessageType.HUMAN_AGENT>>;
    agent_session_id: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    conversation_config_id: z.ZodString;
    message: z.ZodString;
    timestamp: z.ZodDefault<z.ZodNumber>;
    llm_conversation_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    message_type: z.ZodDefault<z.ZodLiteral<MessageType.SYSTEM>>;
    system_message_id: z.ZodString;
    event_type: z.ZodEnum<typeof import("./conversation-message.schema").SystemMessageEventType>;
    metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, z.core.$strip>]>;
/**
 * Conversation state history schema for tracking status changes.
 *
 * Audit trail recording each status transition throughout a conversation's lifecycle. Enables tracking
 * conversation progression from initiation to completion, understanding conversation flow patterns, and
 * analyzing resolution times.
 *
 * @deprecated No longer supported; scheduled for removal in a future major version.
 */
export declare const ConversationStateHistorySchema: z.ZodObject<{
    status: z.ZodEnum<typeof ConversationStatus>;
    timestamp: z.ZodNumber;
    reason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
}, z.core.$strip>;
/**
 * Base conversation configuration schema.
 *
 * Foundation schema for all conversation types capturing the essential attributes of an interaction session
 * between a user and an AI agent. Conversations link to deployment configurations, track message history,
 * monitor status progression, and collect voice processing metadata for telephony interactions.
 *
 * @deprecated No longer supported; scheduled for removal in a future major version.
 */
export declare const BaseConversationConfigSchema: z.ZodObject<{
    channel_id: z.ZodString;
    project_id: z.ZodString;
    deployment_config_id: z.ZodString;
    channel_identifier: z.ZodString;
    instruction_config_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    partner_user_id: z.ZodOptional<z.ZodString>;
    conversation_type: z.ZodEnum<typeof ServiceConversationType>;
    model_id: z.ZodOptional<z.ZodString>;
    user_id: z.ZodOptional<z.ZodNumber>;
    created_at: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    messages: z.ZodNullable<z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
        conversation_config_id: z.ZodString;
        message: z.ZodString;
        timestamp: z.ZodDefault<z.ZodNumber>;
        llm_conversation_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        message_type: z.ZodDefault<z.ZodLiteral<MessageType.USER>>;
        user_message_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        last_assistant_message_id: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        conversation_config_id: z.ZodString;
        message: z.ZodString;
        timestamp: z.ZodDefault<z.ZodNumber>;
        llm_conversation_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        message_type: z.ZodDefault<z.ZodLiteral<MessageType.AGENT>>;
        assistant_message_id: z.ZodString;
        last_user_message_id: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        conversation_config_id: z.ZodString;
        message: z.ZodString;
        timestamp: z.ZodDefault<z.ZodNumber>;
        llm_conversation_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        subject: z.ZodString;
        isEmail: z.ZodDefault<z.ZodLiteral<true>>;
        message_type: z.ZodDefault<z.ZodLiteral<MessageType.USER>>;
        provider_message_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    }, z.core.$strip>, z.ZodObject<{
        conversation_config_id: z.ZodString;
        message: z.ZodString;
        timestamp: z.ZodDefault<z.ZodNumber>;
        llm_conversation_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        subject: z.ZodString;
        isEmail: z.ZodDefault<z.ZodLiteral<true>>;
        message_type: z.ZodDefault<z.ZodLiteral<MessageType.AGENT>>;
    }, z.core.$strip>, z.ZodObject<{
        conversation_config_id: z.ZodString;
        message: z.ZodString;
        timestamp: z.ZodDefault<z.ZodNumber>;
        llm_conversation_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        message_type: z.ZodDefault<z.ZodLiteral<MessageType.HUMAN_AGENT>>;
        agent_message_id: z.ZodString;
        agent_session_id: z.ZodString;
        last_user_message_id: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        conversation_config_id: z.ZodString;
        message: z.ZodString;
        timestamp: z.ZodDefault<z.ZodNumber>;
        llm_conversation_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        subject: z.ZodString;
        isEmail: z.ZodDefault<z.ZodLiteral<true>>;
        message_type: z.ZodDefault<z.ZodLiteral<MessageType.HUMAN_AGENT>>;
        agent_session_id: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        conversation_config_id: z.ZodString;
        message: z.ZodString;
        timestamp: z.ZodDefault<z.ZodNumber>;
        llm_conversation_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        message_type: z.ZodDefault<z.ZodLiteral<MessageType.SYSTEM>>;
        system_message_id: z.ZodString;
        event_type: z.ZodEnum<typeof import("./conversation-message.schema").SystemMessageEventType>;
        metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strip>]>>>>;
    is_campaign: z.ZodDefault<z.ZodBoolean>;
    customer_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    location_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    status: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof ConversationStatus>>>;
    durationInSeconds: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    stt_model_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    tts_model_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    conversationSummary: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        summary: z.ZodString;
        key_points: z.ZodArray<z.ZodString>;
        action_items: z.ZodArray<z.ZodString>;
        sentiment: z.ZodEnum<typeof ConversationSummarySentiment>;
    }, z.core.$strip>>>;
    created_day: z.ZodOptional<z.ZodString>;
    state_history: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        status: z.ZodEnum<typeof ConversationStatus>;
        timestamp: z.ZodNumber;
        reason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    }, z.core.$strip>>>>;
    updated_at: z.ZodNullable<z.ZodOptional<z.ZodNumber>>;
    deleted_at: z.ZodNullable<z.ZodOptional<z.ZodNumber>>;
    is_test_conversation: z.ZodDefault<z.ZodBoolean>;
    conversation_context: z.ZodNullable<z.ZodOptional<z.ZodObject<{
        message: z.ZodOptional<z.ZodString>;
        productId: z.ZodOptional<z.ZodString>;
        menuItemId: z.ZodOptional<z.ZodString>;
        serviceId: z.ZodOptional<z.ZodString>;
        propertyId: z.ZodOptional<z.ZodString>;
        resourceId: z.ZodOptional<z.ZodString>;
        requiredServiceId: z.ZodOptional<z.ZodString>;
        locationId: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Call transfer schema for tracking call transfer details in telephony conversations.
 *
 * Captures metadata about call transfers to human agents including transfer type, timing, destination,
 * and outcome. Used for measuring transfer rates, analyzing escalation patterns, and tracking agent
 * handoff performance in telephony deployments.
 *
 * @deprecated No longer supported; scheduled for removal in a future major version.
 */
export declare const CallTransferSchema: z.ZodObject<{
    transfer_type: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        blind: "blind";
        warm: "warm";
    }>>>;
    transfer_target: z.ZodString;
    transfer_initiated_at: z.ZodOptional<z.ZodNumber>;
    transfer_completed_at: z.ZodOptional<z.ZodNumber>;
    transfer_status: z.ZodEnum<{
        pending: "pending";
        completed: "completed";
        failed: "failed";
        returned: "returned";
    }>;
    transfer_reason: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
/**
 * Service conversation configuration schema.
 *
 * Complete conversation record extending base configuration with conversation-specific identifiers,
 * provider metadata, call direction, recording URLs, and transfer details. This is the primary
 * schema used for storing and retrieving conversation records in the system.
 *
 * @deprecated No longer supported; scheduled for removal in a future major version.
 */
export declare const ServiceConversationConfigSchema: z.ZodObject<{
    channel_id: z.ZodString;
    project_id: z.ZodString;
    deployment_config_id: z.ZodString;
    channel_identifier: z.ZodString;
    instruction_config_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    partner_user_id: z.ZodOptional<z.ZodString>;
    conversation_type: z.ZodEnum<typeof ServiceConversationType>;
    model_id: z.ZodOptional<z.ZodString>;
    user_id: z.ZodOptional<z.ZodNumber>;
    created_at: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    messages: z.ZodNullable<z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
        conversation_config_id: z.ZodString;
        message: z.ZodString;
        timestamp: z.ZodDefault<z.ZodNumber>;
        llm_conversation_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        message_type: z.ZodDefault<z.ZodLiteral<MessageType.USER>>;
        user_message_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        last_assistant_message_id: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        conversation_config_id: z.ZodString;
        message: z.ZodString;
        timestamp: z.ZodDefault<z.ZodNumber>;
        llm_conversation_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        message_type: z.ZodDefault<z.ZodLiteral<MessageType.AGENT>>;
        assistant_message_id: z.ZodString;
        last_user_message_id: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        conversation_config_id: z.ZodString;
        message: z.ZodString;
        timestamp: z.ZodDefault<z.ZodNumber>;
        llm_conversation_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        subject: z.ZodString;
        isEmail: z.ZodDefault<z.ZodLiteral<true>>;
        message_type: z.ZodDefault<z.ZodLiteral<MessageType.USER>>;
        provider_message_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    }, z.core.$strip>, z.ZodObject<{
        conversation_config_id: z.ZodString;
        message: z.ZodString;
        timestamp: z.ZodDefault<z.ZodNumber>;
        llm_conversation_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        subject: z.ZodString;
        isEmail: z.ZodDefault<z.ZodLiteral<true>>;
        message_type: z.ZodDefault<z.ZodLiteral<MessageType.AGENT>>;
    }, z.core.$strip>, z.ZodObject<{
        conversation_config_id: z.ZodString;
        message: z.ZodString;
        timestamp: z.ZodDefault<z.ZodNumber>;
        llm_conversation_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        message_type: z.ZodDefault<z.ZodLiteral<MessageType.HUMAN_AGENT>>;
        agent_message_id: z.ZodString;
        agent_session_id: z.ZodString;
        last_user_message_id: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        conversation_config_id: z.ZodString;
        message: z.ZodString;
        timestamp: z.ZodDefault<z.ZodNumber>;
        llm_conversation_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        subject: z.ZodString;
        isEmail: z.ZodDefault<z.ZodLiteral<true>>;
        message_type: z.ZodDefault<z.ZodLiteral<MessageType.HUMAN_AGENT>>;
        agent_session_id: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        conversation_config_id: z.ZodString;
        message: z.ZodString;
        timestamp: z.ZodDefault<z.ZodNumber>;
        llm_conversation_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        message_type: z.ZodDefault<z.ZodLiteral<MessageType.SYSTEM>>;
        system_message_id: z.ZodString;
        event_type: z.ZodEnum<typeof import("./conversation-message.schema").SystemMessageEventType>;
        metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strip>]>>>>;
    is_campaign: z.ZodDefault<z.ZodBoolean>;
    customer_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    location_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    status: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof ConversationStatus>>>;
    durationInSeconds: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    stt_model_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    tts_model_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    conversationSummary: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        summary: z.ZodString;
        key_points: z.ZodArray<z.ZodString>;
        action_items: z.ZodArray<z.ZodString>;
        sentiment: z.ZodEnum<typeof ConversationSummarySentiment>;
    }, z.core.$strip>>>;
    created_day: z.ZodOptional<z.ZodString>;
    state_history: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        status: z.ZodEnum<typeof ConversationStatus>;
        timestamp: z.ZodNumber;
        reason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    }, z.core.$strip>>>>;
    updated_at: z.ZodNullable<z.ZodOptional<z.ZodNumber>>;
    deleted_at: z.ZodNullable<z.ZodOptional<z.ZodNumber>>;
    is_test_conversation: z.ZodDefault<z.ZodBoolean>;
    conversation_context: z.ZodNullable<z.ZodOptional<z.ZodObject<{
        message: z.ZodOptional<z.ZodString>;
        productId: z.ZodOptional<z.ZodString>;
        menuItemId: z.ZodOptional<z.ZodString>;
        serviceId: z.ZodOptional<z.ZodString>;
        propertyId: z.ZodOptional<z.ZodString>;
        resourceId: z.ZodOptional<z.ZodString>;
        requiredServiceId: z.ZodOptional<z.ZodString>;
        locationId: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    id: z.ZodString;
    record_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    provider_message_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    direction: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof ConversationDirection>>>;
    resource_url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    call_transfer: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        transfer_type: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            blind: "blind";
            warm: "warm";
        }>>>;
        transfer_target: z.ZodString;
        transfer_initiated_at: z.ZodOptional<z.ZodNumber>;
        transfer_completed_at: z.ZodOptional<z.ZodNumber>;
        transfer_status: z.ZodEnum<{
            pending: "pending";
            completed: "completed";
            failed: "failed";
            returned: "returned";
        }>;
        transfer_reason: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Test configuration schema.
 * Base configuration for testing AI agents.
 *
 * @deprecated No longer supported; scheduled for removal in a future major version.
 */
export declare const TestConfigSchema: z.ZodObject<{
    account_id: z.ZodString;
    project_id: z.ZodString;
    agent_id: z.ZodString;
    instruction_config_id: z.ZodString;
}, z.core.$strip>;
/**
 * Evaluation schema for running AI agent evaluations.
 *
 * @deprecated No longer supported; scheduled for removal in a future major version.
 */
export declare const EvaluationSchema: z.ZodObject<{
    instructionId: z.ZodString;
    agentId: z.ZodString;
    evaluationConfigId: z.ZodString;
    speechConfig: z.ZodNullable<z.ZodOptional<z.ZodObject<{}, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * OTT conversation configuration schema.
 * Configuration for OTT (over-the-top) chat widget connections.
 *
 * @deprecated No longer supported; scheduled for removal in a future major version.
 */
export declare const ConversationConfigSchema: z.ZodObject<{
    platform_user_id: z.ZodOptional<z.ZodNumber>;
    channel_identifier: z.ZodString;
    partner_user_id: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
/**
 * OTT conversation configuration with connection details.
 *
 * @deprecated No longer supported; scheduled for removal in a future major version.
 */
export declare const OttConversationConfigSchema: z.ZodObject<{
    platform_user_id: z.ZodOptional<z.ZodNumber>;
    channel_identifier: z.ZodString;
    partner_user_id: z.ZodOptional<z.ZodString>;
    sdrtn_id: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    channel_token: z.ZodString;
    connection_url: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, z.core.$strip>;
/** @deprecated No longer supported; scheduled for removal in a future major version. */
export type ConversationSummary = z.infer<typeof ConversationSummarySchema>;
/** @deprecated No longer supported; scheduled for removal in a future major version. */
export type ServiceConversationConfigType = z.infer<typeof ServiceConversationConfigSchema>;
/** @deprecated No longer supported; scheduled for removal in a future major version. */
export type CallTransfer = z.infer<typeof CallTransferSchema>;
/** @deprecated No longer supported; scheduled for removal in a future major version. */
export type ConversationStateHistory = z.infer<typeof ConversationStateHistorySchema>;
/**
 * Conversation filter options.
 * @interface ConversationFilters
 * @deprecated No longer supported; scheduled for removal in a future major version.
 */
export interface ConversationFilters {
    /** Text search across conversation content */
    search?: string;
    /** Filter by conversation type(s) */
    conversationType?: ServiceConversationType[];
    /** Filter by channel ID */
    channelId?: string;
    /** Filter by location ID */
    locationId?: string;
    /** Filter by customer ID */
    customerId?: string;
    /** Filter by presence of messages */
    hasMessages?: boolean;
    /** Filter by date range */
    dateRange?: {
        start?: Date;
        end?: Date;
    };
}
/**
 * Conversation sorting options.
 * @interface ConversationSorting
 * @deprecated No longer supported; scheduled for removal in a future major version.
 */
export interface ConversationSorting {
    /** Field to sort by */
    field: 'created_at' | 'customer_id';
    /** Sort direction */
    direction: 'asc' | 'desc';
}
/**
 * Conversation query options.
 * @interface ConversationQueryOptions
 * @deprecated No longer supported; scheduled for removal in a future major version.
 */
export interface ConversationQueryOptions {
    /** Page number (1-indexed) */
    page: number;
    /** Items per page */
    pageSize: number;
    /** Optional filters */
    filters?: ConversationFilters;
    /** Optional sorting */
    sorting?: ConversationSorting;
}
