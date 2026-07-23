"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateTranslationTranscriptEntrySchema = exports.TranslationTranscriptEntrySchema = void 0;
const zod_1 = require("zod");
const base_schema_1 = require("../../base.schema");
const internal_1 = require("./internal");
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
exports.TranslationTranscriptEntrySchema = base_schema_1.BaseModelSchema.safeExtend({
    translationSessionId: zod_1.z.string().describe("Translation session this transcript entry belongs to"),
    sequenceNumber: zod_1.z.number().int().positive().describe("Monotonic sequence number ordering this entry within the session"),
    speakerParticipantId: zod_1.z.string().describe("Participant who produced the source utterance"),
    targetParticipantId: zod_1.z.string().describe("Participant for whom the utterance was translated"),
    sourceText: zod_1.z.string().min(1).describe("Transcribed source-language text"),
    translatedText: zod_1.z.string().min(1).describe("Completed target-language translation"),
    sourceLanguage: base_schema_1.LanguageCodeSchema.describe("Language of the source utterance"),
    targetLanguage: base_schema_1.LanguageCodeSchema.describe("Language of the translated text"),
    provisioningConfigId: zod_1.z.string().describe("Provisioning configuration that produced the translation"),
    timestamp: zod_1.z.number().describe("Unix timestamp when the transcript entry was translated"),
    metadata: zod_1.z.record(zod_1.z.string(), zod_1.z.unknown()).nullable().optional().describe("Audio references, confidence scores, timing, or other translation metadata"),
}).describe("An immutable completed transcript entry within a translation session");
/**
 * Creation payload for a new translation transcript entry.
 */
exports.CreateTranslationTranscriptEntrySchema = exports.TranslationTranscriptEntrySchema.omit(internal_1.TRANSLATION_AUDIT_OMIT)
    .describe("Creation payload for a new translation transcript entry");
