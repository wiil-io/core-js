import { z } from "zod";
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
export declare enum TranslationParticipantRole {
    INITIATOR = "initiator",
    PARTICIPANT = "participant"
}
/**
 * A participant in a translation session.
 */
export declare const TranslationParticipantSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    translationSessionId: z.ZodString;
    externalParticipantId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    displayName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    role: z.ZodEnum<typeof TranslationParticipantRole>;
    language: z.ZodString;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
}, z.core.$strip>;
/**
 * Creation payload for a new translation participant.
 */
export declare const CreateTranslationParticipantSchema: z.ZodObject<{
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
    language: z.ZodString;
    role: z.ZodEnum<typeof TranslationParticipantRole>;
    translationSessionId: z.ZodString;
    externalParticipantId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    displayName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
/**
 * Mutable participant fields; session ownership, external identity, and role are immutable.
 */
export declare const UpdateTranslationParticipantSchema: z.ZodObject<{
    metadata: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>>>;
    language: z.ZodOptional<z.ZodString>;
    displayName: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    id: z.ZodString;
}, z.core.$strip>;
export type TranslationParticipant = z.infer<typeof TranslationParticipantSchema>;
export type CreateTranslationParticipant = z.infer<typeof CreateTranslationParticipantSchema>;
export type UpdateTranslationParticipant = z.infer<typeof UpdateTranslationParticipantSchema>;
