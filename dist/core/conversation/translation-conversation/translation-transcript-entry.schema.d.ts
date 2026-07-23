import { z } from "zod";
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
export declare const TranslationTranscriptEntrySchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    translationSessionId: z.ZodString;
    sequenceNumber: z.ZodNumber;
    speakerParticipantId: z.ZodString;
    targetParticipantId: z.ZodString;
    sourceText: z.ZodString;
    translatedText: z.ZodString;
    sourceLanguage: z.ZodString;
    targetLanguage: z.ZodString;
    provisioningConfigId: z.ZodString;
    timestamp: z.ZodNumber;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
}, z.core.$strip>;
/**
 * Creation payload for a new translation transcript entry.
 */
export declare const CreateTranslationTranscriptEntrySchema: z.ZodObject<{
    timestamp: z.ZodNumber;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
    translationSessionId: z.ZodString;
    sequenceNumber: z.ZodNumber;
    speakerParticipantId: z.ZodString;
    targetParticipantId: z.ZodString;
    sourceText: z.ZodString;
    translatedText: z.ZodString;
    sourceLanguage: z.ZodString;
    targetLanguage: z.ZodString;
    provisioningConfigId: z.ZodString;
}, z.core.$strip>;
export type TranslationTranscriptEntry = z.infer<typeof TranslationTranscriptEntrySchema>;
export type CreateTranslationTranscriptEntry = z.infer<typeof CreateTranslationTranscriptEntrySchema>;
