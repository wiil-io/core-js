"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateTranslationParticipantSchema = exports.CreateTranslationParticipantSchema = exports.TranslationParticipantSchema = exports.TranslationParticipantRole = void 0;
const zod_1 = require("zod");
const base_schema_1 = require("../../base.schema");
const internal_1 = require("./internal");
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
var TranslationParticipantRole;
(function (TranslationParticipantRole) {
    TranslationParticipantRole["INITIATOR"] = "initiator";
    TranslationParticipantRole["PARTICIPANT"] = "participant";
})(TranslationParticipantRole || (exports.TranslationParticipantRole = TranslationParticipantRole = {}));
/**
 * A participant in a translation session.
 */
exports.TranslationParticipantSchema = base_schema_1.BaseModelSchema.safeExtend({
    translationSessionId: zod_1.z.string().describe("Translation session this participant belongs to"),
    externalParticipantId: zod_1.z.string().nullable().optional().describe("Participant identifier supplied by the integrating system"),
    displayName: zod_1.z.string().nullable().optional().describe("Participant display name"),
    role: zod_1.z.enum(TranslationParticipantRole).describe("Participant role within the translation session"),
    language: base_schema_1.LanguageCodeSchema.describe("Participant's spoken language"),
    metadata: zod_1.z.record(zod_1.z.string(), zod_1.z.unknown()).nullable().optional().describe("Additional implementation-specific participant metadata"),
}).describe("A participant in a translation session");
/**
 * Creation payload for a new translation participant.
 */
exports.CreateTranslationParticipantSchema = exports.TranslationParticipantSchema.omit(internal_1.TRANSLATION_AUDIT_OMIT)
    .describe("Creation payload for a new translation participant");
/**
 * Mutable participant fields; session ownership, external identity, and role are immutable.
 */
exports.UpdateTranslationParticipantSchema = exports.TranslationParticipantSchema.pick({
    displayName: true,
    language: true,
    metadata: true,
}).partial().safeExtend({
    id: zod_1.z.string().describe("Translation participant ID to update"),
}).describe("Mutable participant fields; session ownership, external identity, and role are immutable");
