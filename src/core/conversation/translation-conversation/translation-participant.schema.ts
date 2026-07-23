import { z } from "zod";
import { BaseModelSchema, LanguageCodeSchema } from "../../base.schema";
import { TRANSLATION_AUDIT_OMIT } from "./internal";

/**
 * @fileoverview Translation participant schema definitions.
 * @module conversation/translation-conversation/translation-participant
 *
 * Participants are separate records containing identity, role, and language only.
 * Access tokens are runtime credentials (see translation-request.schema), not domain state.
 */

/**
 * Role a participant plays within a translation session.
 *
 * @enum {string}
 */
export enum TranslationParticipantRole {
    INITIATOR = "initiator",
    PARTICIPANT = "participant",
}

/**
 * A participant in a translation session.
 */
export const TranslationParticipantSchema = BaseModelSchema.safeExtend({
    translationSessionId: z.string().describe("Translation session this participant belongs to"),
    externalParticipantId: z.string().nullable().optional().describe("Participant identifier supplied by the integrating system"),
    displayName: z.string().nullable().optional().describe("Participant display name"),
    role: z.enum(TranslationParticipantRole).describe("Participant role within the translation session"),
    language: LanguageCodeSchema.describe("Participant's spoken language"),
    metadata: z.record(z.string(), z.unknown()).nullable().optional().describe("Additional implementation-specific participant metadata"),
}).describe("A participant in a translation session");

/**
 * Creation payload for a new translation participant.
 */
export const CreateTranslationParticipantSchema = TranslationParticipantSchema.omit(TRANSLATION_AUDIT_OMIT)
    .describe("Creation payload for a new translation participant");

/**
 * Mutable participant fields; session ownership, external identity, and role are immutable.
 */
export const UpdateTranslationParticipantSchema = TranslationParticipantSchema.pick({
    displayName: true,
    language: true,
    metadata: true,
}).partial().safeExtend({
    id: z.string().describe("Translation participant ID to update"),
}).describe("Mutable participant fields; session ownership, external identity, and role are immutable");

export type TranslationParticipant = z.infer<typeof TranslationParticipantSchema>;
export type CreateTranslationParticipant = z.infer<typeof CreateTranslationParticipantSchema>;
export type UpdateTranslationParticipant = z.infer<typeof UpdateTranslationParticipantSchema>;
