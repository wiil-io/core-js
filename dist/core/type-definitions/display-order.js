"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateDisplayOrderPlacementSchema = exports.DisplayOrderPositionIntentSchema = exports.DisplayOrderPositionModeSchema = void 0;
const zod_1 = __importDefault(require("zod"));
/**
 * @fileoverview Display order schema definitions for managing item and category ordering.
 * @module type-definitions/display-order
 */
/**
 * Display order position mode enum.
 */
exports.DisplayOrderPositionModeSchema = zod_1.default.enum([
    "BEGINNING",
    "END",
    "KEEP_CURRENT",
    "BEFORE_ITEM",
    "AFTER_ITEM",
    "ABSOLUTE_INDEX",
]);
/**
 * Display order position intent schema.
 */
exports.DisplayOrderPositionIntentSchema = zod_1.default.object({
    mode: exports.DisplayOrderPositionModeSchema.describe("Positioning mode for the item"),
}).describe("How to place an entity in an ordered list");
/**
 * Validation helper for position intent.
 */
const applyPositionIntentValidation = (data, ctx, anchorValue, anchorPath) => {
    const mode = data.positionIntent.mode;
    const requiresAnchor = mode === "BEFORE_ITEM" || mode === "AFTER_ITEM";
    const requiresAbsoluteIndex = mode === "ABSOLUTE_INDEX";
    if (requiresAnchor && !anchorValue) {
        ctx.addIssue({
            code: "custom",
            path: [anchorPath],
            message: `${anchorPath} is required for BEFORE_ITEM and AFTER_ITEM`,
        });
    }
    if (requiresAbsoluteIndex && data.absoluteIndex === null) {
        ctx.addIssue({
            code: "custom",
            path: ["absoluteIndex"],
            message: "absoluteIndex is required for ABSOLUTE_INDEX",
        });
    }
    if (!requiresAnchor && anchorValue !== null) {
        ctx.addIssue({
            code: "custom",
            path: [anchorPath],
            message: `${anchorPath} must be null unless mode is BEFORE_ITEM or AFTER_ITEM`,
        });
    }
    if (!requiresAbsoluteIndex && data.absoluteIndex !== null) {
        ctx.addIssue({
            code: "custom",
            path: ["absoluteIndex"],
            message: "absoluteIndex must be null unless mode is ABSOLUTE_INDEX",
        });
    }
};
/**
 * Create display order placement schema for create-time positioning.
 */
exports.CreateDisplayOrderPlacementSchema = zod_1.default.object({
    placementIntent: exports.DisplayOrderPositionIntentSchema,
    anchorItemId: zod_1.default.string().nullable().optional().describe("Anchor item for relative positioning"),
    absoluteIndex: zod_1.default.number().int().nonnegative().nullable().optional().describe("Absolute index for ABSOLUTE_INDEX mode"),
}).superRefine((data, ctx) => {
    applyPositionIntentValidation({
        positionIntent: data.placementIntent,
        absoluteIndex: data.absoluteIndex ?? null,
    }, ctx, data.anchorItemId ?? null, "anchorItemId");
}).describe("Optional create-time placement block for resolving displayOrder");
