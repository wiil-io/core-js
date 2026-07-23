import { z } from "zod";
import { LanguageCodeSchema } from "../../base.schema";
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
export const TranslationSessionParticipantRequestSchema = z.object({
    externalParticipantId: z.string().nullable().optional().describe("Participant identifier supplied by the integrating system, when known"),
    language: LanguageCodeSchema.describe("Participant's spoken language"),
    displayName: z.string().nullable().optional().describe("Participant display name"),
}).describe("Participant details supplied when requesting a translation session");

/**
 * Initiating participant details supplied when requesting a translation session.
 */
export const TranslationSessionInitiatorRequestSchema = TranslationSessionParticipantRequestSchema.safeExtend({
    externalParticipantId: z.string().describe("Identifier of the initiating participant supplied by the integrating system"),
}).describe("Initiating participant details supplied when requesting a translation session");

/**
 * Request to create a two-party translation session.
 */
export const TranslationSessionRequestSchema = z.object({
    projectId: z.string().nullable().optional().describe("Project associated with the translation session"),
    externalSessionId: z.string().nullable().optional().describe("External session identifier supplied by the requesting system"),
    translationConfigId: z.string().nullable().optional().describe("Translation configuration to use"),
    direction: z.enum(TranslationDirection).default(TranslationDirection.BIDIRECTIONAL).describe("Permitted translation direction"),
    initiator: TranslationSessionInitiatorRequestSchema.describe("Party initiating the translation session"),
    participant: TranslationSessionParticipantRequestSchema.describe("Party receiving the translation session request"),
}).describe("Request to create a two-party translation session");

/**
 * Runtime access credentials for one translation participant.
 */
export const TranslationParticipantAccessSchema = z.object({
    participantId: z.string().describe("Persisted translation participant ID"),
    accessId: z.string().describe("Short-lived access identifier for the participant"),
    token: z.string().describe("Short-lived authentication token for the participant"),
}).describe("Runtime access credentials for one translation participant");

/**
 * Runtime access details returned after creating a translation session.
 */
export const TranslationSessionAccessSchema = z.object({
    translationSessionId: z.string().describe("Persisted translation session ID"),
    sdrtnId: z.string().nullable().optional().describe("Real-time networking session identifier"),
    channelIdentifier: z.string().describe("Communication channel identifier"),
    initiator: TranslationParticipantAccessSchema.describe("Runtime access for the initiating participant"),
    participant: TranslationParticipantAccessSchema.describe("Runtime access for the other participant"),
}).describe("Runtime access details returned after creating a translation session");

export type TranslationSessionParticipantRequest = z.infer<typeof TranslationSessionParticipantRequestSchema>;
export type TranslationSessionInitiatorRequest = z.infer<typeof TranslationSessionInitiatorRequestSchema>;
export type TranslationSessionRequest = z.infer<typeof TranslationSessionRequestSchema>;
export type TranslationParticipantAccess = z.infer<typeof TranslationParticipantAccessSchema>;
export type TranslationSessionAccess = z.infer<typeof TranslationSessionAccessSchema>;
