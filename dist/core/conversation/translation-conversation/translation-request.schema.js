"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TranslationSessionAccessSchema = exports.TranslationParticipantAccessSchema = exports.TranslationSessionRequestSchema = exports.TranslationSessionInitiatorRequestSchema = exports.TranslationSessionParticipantRequestSchema = void 0;
const zod_1 = require("zod");
const base_schema_1 = require("../../base.schema");
const type_definitions_1 = require("../../type-definitions");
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
exports.TranslationSessionParticipantRequestSchema = zod_1.z.object({
    externalParticipantId: zod_1.z.string().nullable().optional().describe("Participant identifier supplied by the integrating system, when known"),
    language: base_schema_1.LanguageCodeSchema.describe("Participant's spoken language"),
    displayName: zod_1.z.string().nullable().optional().describe("Participant display name"),
}).describe("Participant details supplied when requesting a translation session");
/**
 * Initiating participant details supplied when requesting a translation session.
 */
exports.TranslationSessionInitiatorRequestSchema = exports.TranslationSessionParticipantRequestSchema.safeExtend({
    externalParticipantId: zod_1.z.string().describe("Identifier of the initiating participant supplied by the integrating system"),
}).describe("Initiating participant details supplied when requesting a translation session");
/**
 * Request to create a two-party translation session.
 */
exports.TranslationSessionRequestSchema = zod_1.z.object({
    projectId: zod_1.z.string().nullable().optional().describe("Project associated with the translation session"),
    externalSessionId: zod_1.z.string().nullable().optional().describe("External session identifier supplied by the requesting system"),
    translationConfigId: zod_1.z.string().nullable().optional().describe("Translation configuration to use"),
    direction: zod_1.z.enum(type_definitions_1.TranslationDirection).default(type_definitions_1.TranslationDirection.BIDIRECTIONAL).describe("Permitted translation direction"),
    initiator: exports.TranslationSessionInitiatorRequestSchema.describe("Party initiating the translation session"),
    participant: exports.TranslationSessionParticipantRequestSchema.describe("Party receiving the translation session request"),
}).describe("Request to create a two-party translation session");
/**
 * Runtime access credentials for one translation participant.
 */
exports.TranslationParticipantAccessSchema = zod_1.z.object({
    participantId: zod_1.z.string().describe("Persisted translation participant ID"),
    accessId: zod_1.z.string().describe("Short-lived access identifier for the participant"),
    token: zod_1.z.string().describe("Short-lived authentication token for the participant"),
}).describe("Runtime access credentials for one translation participant");
/**
 * Runtime access details returned after creating a translation session.
 */
exports.TranslationSessionAccessSchema = zod_1.z.object({
    translationSessionId: zod_1.z.string().describe("Persisted translation session ID"),
    sdrtnId: zod_1.z.string().nullable().optional().describe("Real-time networking session identifier"),
    channelIdentifier: zod_1.z.string().describe("Communication channel identifier"),
    initiator: exports.TranslationParticipantAccessSchema.describe("Runtime access for the initiating participant"),
    participant: exports.TranslationParticipantAccessSchema.describe("Runtime access for the other participant"),
}).describe("Runtime access details returned after creating a translation session");
