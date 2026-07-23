import { z } from "zod";
import { TranslationDirection } from "../../type-definitions";
/**
 * @fileoverview Translation runtime request/response DTOs.
 * @module conversation/translation-conversation/translation-request
 *
 * Request and access schemas are runtime-only. Access IDs and tokens live here and are
 * never persisted on sessions or participants.
 */
/**
 * Participant details supplied when requesting a translation session.
 */
export declare const TranslationSessionParticipantRequestSchema: z.ZodObject<{
    externalParticipantId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    language: z.ZodString;
    displayName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
/**
 * Initiating participant details supplied when requesting a translation session.
 */
export declare const TranslationSessionInitiatorRequestSchema: z.ZodObject<{
    language: z.ZodString;
    displayName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    externalParticipantId: z.ZodString;
}, z.core.$strip>;
/**
 * Request to create a two-party translation session.
 */
export declare const TranslationSessionRequestSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    externalSessionId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    translationConfigId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    direction: z.ZodDefault<z.ZodEnum<typeof TranslationDirection>>;
    initiator: z.ZodObject<{
        language: z.ZodString;
        displayName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        externalParticipantId: z.ZodString;
    }, z.core.$strip>;
    participant: z.ZodObject<{
        externalParticipantId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        language: z.ZodString;
        displayName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>;
}, z.core.$strip>;
/**
 * Runtime access credentials for one translation participant.
 */
export declare const TranslationParticipantAccessSchema: z.ZodObject<{
    participantId: z.ZodString;
    accessId: z.ZodString;
    token: z.ZodString;
}, z.core.$strip>;
/**
 * Runtime access details returned after creating a translation session.
 */
export declare const TranslationSessionAccessSchema: z.ZodObject<{
    translationSessionId: z.ZodString;
    sdrtnId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    channelIdentifier: z.ZodString;
    initiator: z.ZodObject<{
        participantId: z.ZodString;
        accessId: z.ZodString;
        token: z.ZodString;
    }, z.core.$strip>;
    participant: z.ZodObject<{
        participantId: z.ZodString;
        accessId: z.ZodString;
        token: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export type TranslationSessionParticipantRequest = z.infer<typeof TranslationSessionParticipantRequestSchema>;
export type TranslationSessionInitiatorRequest = z.infer<typeof TranslationSessionInitiatorRequestSchema>;
export type TranslationSessionRequest = z.infer<typeof TranslationSessionRequestSchema>;
export type TranslationParticipantAccess = z.infer<typeof TranslationParticipantAccessSchema>;
export type TranslationSessionAccess = z.infer<typeof TranslationSessionAccessSchema>;
