import { z } from "zod";
import { BaseModelSchema } from "../../base.schema";
import { TranslationDirection } from "../../type-definitions";
import { TRANSLATION_AUDIT_OMIT } from "./internal";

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
export enum TranslationSessionStatus {
    PENDING = "pending",
    ACTIVE = "active",
    PAUSED = "paused",
    COMPLETED = "completed",
    FAILED = "failed",
    CANCELLED = "cancelled",
}

/**
 * A single lifecycle transition entry in a session's ordered state history.
 */
export const TranslationSessionStateHistorySchema = z.object({
    status: z.enum(TranslationSessionStatus).describe("Lifecycle status at this point in time"),
    timestamp: z.number().describe("Unix timestamp when this status was set"),
    reason: z.string().nullable().optional().describe("Reason for the status transition"),
    metadata: z.record(z.string(), z.unknown()).nullable().optional().describe("Additional transition context"),
});

/**
 * Durable root for a participant-to-participant translation session.
 */
export const TranslationSessionSchema = BaseModelSchema.safeExtend({
    projectId: z.string().nullable().optional().describe("Project associated with this translation session"),
    externalInitiatorId: z.string().describe("External identifier of the party that initiated the session"),
    externalSessionId: z.string().nullable().optional().describe("External session identifier supplied by the initiating system"),
    translationConfigId: z.string().nullable().optional().describe("Translation configuration used by this session"),
    sdrtnId: z.string().nullable().optional().describe("Real-time networking session identifier"),
    direction: z.enum(TranslationDirection).default(TranslationDirection.BIDIRECTIONAL).describe("Permitted translation direction"),
    status: z.enum(TranslationSessionStatus).default(TranslationSessionStatus.PENDING).describe("Current translation session lifecycle status"),
    startedAt: z.number().nullable().optional().describe("Unix timestamp when translation started"),
    endedAt: z.number().nullable().optional().describe("Unix timestamp when translation ended"),
    durationInSeconds: z.number().nonnegative().nullable().optional().describe("Total active translation duration in seconds"),
    summary: z.string().nullable().optional().describe("Optional summary of the completed translation session"),
    stateHistory: z.array(TranslationSessionStateHistorySchema).nullable().optional().describe("Ordered lifecycle transition history"),
    metadata: z.record(z.string(), z.unknown()).nullable().optional().describe("Additional implementation-specific session metadata"),
}).describe("Durable root for a participant-to-participant translation session");

/**
 * Creation payload for a new translation session.
 * Lifecycle and derived fields are set by the system, not the caller.
 */
export const CreateTranslationSessionSchema = TranslationSessionSchema.omit({
    ...TRANSLATION_AUDIT_OMIT,
    status: true,
    startedAt: true,
    endedAt: true,
    durationInSeconds: true,
    summary: true,
    stateHistory: true,
}).describe("Creation payload for a new translation session");

/**
 * Mutable translation session fields; identity and lifecycle are changed through
 * dedicated operations (see {@link TransitionTranslationSessionSchema}).
 */
export const UpdateTranslationSessionSchema = TranslationSessionSchema.pick({
    projectId: true,
    sdrtnId: true,
    summary: true,
    metadata: true,
}).partial().safeExtend({
    id: z.string().describe("Translation session ID to update"),
}).describe("Mutable translation session fields; identity and lifecycle are changed through dedicated operations");

/**
 * Command for changing a translation session's lifecycle status.
 */
export const TransitionTranslationSessionSchema = z.object({
    id: z.string().describe("Translation session ID to transition"),
    status: z.enum(TranslationSessionStatus).describe("Lifecycle status to apply"),
    timestamp: z.number().describe("Unix timestamp of the lifecycle transition"),
    reason: z.string().nullable().optional().describe("Reason for the lifecycle transition"),
    durationInSeconds: z.number().nonnegative().nullable().optional().describe("Final active duration when ending the session"),
    metadata: z.record(z.string(), z.unknown()).nullable().optional().describe("Additional transition context"),
}).describe("Command for changing a translation session's lifecycle status");

export type TranslationSessionStateHistory = z.infer<typeof TranslationSessionStateHistorySchema>;
export type TranslationSession = z.infer<typeof TranslationSessionSchema>;
export type CreateTranslationSession = z.infer<typeof CreateTranslationSessionSchema>;
export type UpdateTranslationSession = z.infer<typeof UpdateTranslationSessionSchema>;
export type TransitionTranslationSession = z.infer<typeof TransitionTranslationSessionSchema>;
