"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransitionTranslationSessionSchema = exports.UpdateTranslationSessionSchema = exports.CreateTranslationSessionSchema = exports.TranslationSessionSchema = exports.TranslationSessionStateHistorySchema = exports.TranslationSessionStatus = void 0;
const zod_1 = require("zod");
const base_schema_1 = require("../../base.schema");
const type_definitions_1 = require("../../type-definitions");
const internal_1 = require("./internal");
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
var TranslationSessionStatus;
(function (TranslationSessionStatus) {
    TranslationSessionStatus["PENDING"] = "pending";
    TranslationSessionStatus["ACTIVE"] = "active";
    TranslationSessionStatus["PAUSED"] = "paused";
    TranslationSessionStatus["COMPLETED"] = "completed";
    TranslationSessionStatus["FAILED"] = "failed";
    TranslationSessionStatus["CANCELLED"] = "cancelled";
})(TranslationSessionStatus || (exports.TranslationSessionStatus = TranslationSessionStatus = {}));
/**
 * A single lifecycle transition entry in a session's ordered state history.
 */
exports.TranslationSessionStateHistorySchema = zod_1.z.object({
    status: zod_1.z.enum(TranslationSessionStatus).describe("Lifecycle status at this point in time"),
    timestamp: zod_1.z.number().describe("Unix timestamp when this status was set"),
    reason: zod_1.z.string().nullable().optional().describe("Reason for the status transition"),
    metadata: zod_1.z.record(zod_1.z.string(), zod_1.z.unknown()).nullable().optional().describe("Additional transition context"),
});
/**
 * Durable root for a participant-to-participant translation session.
 */
exports.TranslationSessionSchema = base_schema_1.BaseModelSchema.safeExtend({
    projectId: zod_1.z.string().nullable().optional().describe("Project associated with this translation session"),
    externalInitiatorId: zod_1.z.string().describe("External identifier of the party that initiated the session"),
    externalSessionId: zod_1.z.string().nullable().optional().describe("External session identifier supplied by the initiating system"),
    translationConfigId: zod_1.z.string().nullable().optional().describe("Translation configuration used by this session"),
    sdrtnId: zod_1.z.string().nullable().optional().describe("Real-time networking session identifier"),
    direction: zod_1.z.enum(type_definitions_1.TranslationDirection).default(type_definitions_1.TranslationDirection.BIDIRECTIONAL).describe("Permitted translation direction"),
    status: zod_1.z.enum(TranslationSessionStatus).default(TranslationSessionStatus.PENDING).describe("Current translation session lifecycle status"),
    startedAt: zod_1.z.number().nullable().optional().describe("Unix timestamp when translation started"),
    endedAt: zod_1.z.number().nullable().optional().describe("Unix timestamp when translation ended"),
    durationInSeconds: zod_1.z.number().nonnegative().nullable().optional().describe("Total active translation duration in seconds"),
    summary: zod_1.z.string().nullable().optional().describe("Optional summary of the completed translation session"),
    stateHistory: zod_1.z.array(exports.TranslationSessionStateHistorySchema).nullable().optional().describe("Ordered lifecycle transition history"),
    metadata: zod_1.z.record(zod_1.z.string(), zod_1.z.unknown()).nullable().optional().describe("Additional implementation-specific session metadata"),
}).describe("Durable root for a participant-to-participant translation session");
/**
 * Creation payload for a new translation session.
 * Lifecycle and derived fields are set by the system, not the caller.
 */
exports.CreateTranslationSessionSchema = exports.TranslationSessionSchema.omit({
    ...internal_1.TRANSLATION_AUDIT_OMIT,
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
exports.UpdateTranslationSessionSchema = exports.TranslationSessionSchema.pick({
    projectId: true,
    sdrtnId: true,
    summary: true,
    metadata: true,
}).partial().safeExtend({
    id: zod_1.z.string().describe("Translation session ID to update"),
}).describe("Mutable translation session fields; identity and lifecycle are changed through dedicated operations");
/**
 * Command for changing a translation session's lifecycle status.
 */
exports.TransitionTranslationSessionSchema = zod_1.z.object({
    id: zod_1.z.string().describe("Translation session ID to transition"),
    status: zod_1.z.enum(TranslationSessionStatus).describe("Lifecycle status to apply"),
    timestamp: zod_1.z.number().describe("Unix timestamp of the lifecycle transition"),
    reason: zod_1.z.string().nullable().optional().describe("Reason for the lifecycle transition"),
    durationInSeconds: zod_1.z.number().nonnegative().nullable().optional().describe("Final active duration when ending the session"),
    metadata: zod_1.z.record(zod_1.z.string(), zod_1.z.unknown()).nullable().optional().describe("Additional transition context"),
}).describe("Command for changing a translation session's lifecycle status");
