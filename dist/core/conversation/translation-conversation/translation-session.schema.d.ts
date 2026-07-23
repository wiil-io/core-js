import { z } from "zod";
import { TranslationDirection } from "../../type-definitions";
/**
 * @fileoverview Translation session schema definitions.
 * @module conversation/translation-conversation/translation-session
 *
 * The translation session is the durable, bounded root of a participant-to-participant
 * translation. Participants and utterances are stored as separate records; access tokens
 * exist only in runtime request/response DTOs and are never persisted here.
 */
/**
 * Translation session lifecycle status.
 *
 * @enum {string}
 */
export declare enum TranslationSessionStatus {
    PENDING = "pending",
    ACTIVE = "active",
    PAUSED = "paused",
    COMPLETED = "completed",
    FAILED = "failed",
    CANCELLED = "cancelled"
}
/**
 * A single lifecycle transition entry in a session's ordered state history.
 */
export declare const TranslationSessionStateHistorySchema: z.ZodObject<{
    status: z.ZodEnum<typeof TranslationSessionStatus>;
    timestamp: z.ZodNumber;
    reason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
}, z.core.$strip>;
/**
 * Durable root for a participant-to-participant translation session.
 */
export declare const TranslationSessionSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    projectId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    externalInitiatorId: z.ZodString;
    externalSessionId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    translationConfigId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    sdrtnId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    direction: z.ZodDefault<z.ZodEnum<typeof TranslationDirection>>;
    status: z.ZodDefault<z.ZodEnum<typeof TranslationSessionStatus>>;
    startedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    endedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    durationInSeconds: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    summary: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    stateHistory: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        status: z.ZodEnum<typeof TranslationSessionStatus>;
        timestamp: z.ZodNumber;
        reason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
    }, z.core.$strip>>>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
}, z.core.$strip>;
/**
 * Creation payload for a new translation session.
 * Lifecycle and derived fields are set by the system, not the caller.
 */
export declare const CreateTranslationSessionSchema: z.ZodObject<{
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
    projectId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    direction: z.ZodDefault<z.ZodEnum<typeof TranslationDirection>>;
    externalInitiatorId: z.ZodString;
    externalSessionId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    translationConfigId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    sdrtnId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
/**
 * Mutable translation session fields; identity and lifecycle are changed through
 * dedicated operations (see {@link TransitionTranslationSessionSchema}).
 */
export declare const UpdateTranslationSessionSchema: z.ZodObject<{
    metadata: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>>>;
    projectId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    summary: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    sdrtnId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    id: z.ZodString;
}, z.core.$strip>;
/**
 * Command for changing a translation session's lifecycle status.
 */
export declare const TransitionTranslationSessionSchema: z.ZodObject<{
    id: z.ZodString;
    status: z.ZodEnum<typeof TranslationSessionStatus>;
    timestamp: z.ZodNumber;
    reason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    durationInSeconds: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
}, z.core.$strip>;
export type TranslationSessionStateHistory = z.infer<typeof TranslationSessionStateHistorySchema>;
export type TranslationSession = z.infer<typeof TranslationSessionSchema>;
export type CreateTranslationSession = z.infer<typeof CreateTranslationSessionSchema>;
export type UpdateTranslationSession = z.infer<typeof UpdateTranslationSessionSchema>;
export type TransitionTranslationSession = z.infer<typeof TransitionTranslationSessionSchema>;
