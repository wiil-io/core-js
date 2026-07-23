import { z } from "zod";
import { BaseModelSchema, LanguageCodeSchema } from "../../base.schema";
import { TRANSLATION_AUDIT_OMIT } from "./internal";

/**
 * @fileoverview Translation transcript entry schema definitions.
 * @module conversation/translation-conversation/translation-transcript-entry
 *
 * Transcript entries are immutable completed translations stored as separate, unbounded records.
 * Transcripts are never embedded in sessions or participant records.
 */

/**
 * An immutable completed transcript entry within a translation session.
 */
export const TranslationTranscriptEntrySchema = BaseModelSchema.safeExtend({
    translationSessionId: z.string().describe("Translation session this transcript entry belongs to"),
    sequenceNumber: z.number().int().positive().describe("Monotonic sequence number ordering this entry within the session"),
    speakerParticipantId: z.string().describe("Participant who produced the source utterance"),
    targetParticipantId: z.string().describe("Participant for whom the utterance was translated"),
    sourceText: z.string().min(1).describe("Transcribed source-language text"),
    translatedText: z.string().min(1).describe("Completed target-language translation"),
    sourceLanguage: LanguageCodeSchema.describe("Language of the source utterance"),
    targetLanguage: LanguageCodeSchema.describe("Language of the translated text"),
    provisioningConfigId: z.string().describe("Provisioning configuration that produced the translation"),
    timestamp: z.number().describe("Unix timestamp when the transcript entry was translated"),
    metadata: z.record(z.string(), z.unknown()).nullable().optional().describe("Audio references, confidence scores, timing, or other translation metadata"),
}).describe("An immutable completed transcript entry within a translation session");

/**
 * Creation payload for a new translation transcript entry.
 */
export const CreateTranslationTranscriptEntrySchema = TranslationTranscriptEntrySchema.omit(TRANSLATION_AUDIT_OMIT)
    .describe("Creation payload for a new translation transcript entry");

export type TranslationTranscriptEntry = z.infer<typeof TranslationTranscriptEntrySchema>;
export type CreateTranslationTranscriptEntry = z.infer<typeof CreateTranslationTranscriptEntrySchema>;
