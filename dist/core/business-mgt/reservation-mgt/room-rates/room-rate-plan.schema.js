"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateRoomRatePlanSchema = exports.CreateRoomRatePlanSchema = exports.RoomRatePlanSchema = exports.RoomRatePlanChannelMappingSchema = exports.RoomRateCurrencySchema = exports.RoomRatePlanStatus = exports.RoomMealPlan = void 0;
const zod_1 = require("zod");
const base_schema_1 = require("../../../base.schema");
const type_definitions_1 = require("../../../type-definitions");
const update_schema_utils_1 = require("../../../utils/update-schema.utils");
var RoomMealPlan;
(function (RoomMealPlan) {
    RoomMealPlan["ROOM_ONLY"] = "room_only";
    RoomMealPlan["BREAKFAST_INCLUDED"] = "breakfast_included";
    RoomMealPlan["HALF_BOARD"] = "half_board";
    RoomMealPlan["FULL_BOARD"] = "full_board";
    RoomMealPlan["ALL_INCLUSIVE"] = "all_inclusive";
    RoomMealPlan["OTHER"] = "other";
})(RoomMealPlan || (exports.RoomMealPlan = RoomMealPlan = {}));
var RoomRatePlanStatus;
(function (RoomRatePlanStatus) {
    RoomRatePlanStatus["ACTIVE"] = "active";
    RoomRatePlanStatus["INACTIVE"] = "inactive";
})(RoomRatePlanStatus || (exports.RoomRatePlanStatus = RoomRatePlanStatus = {}));
exports.RoomRateCurrencySchema = zod_1.z
    .string()
    .regex(/^[A-Z]{3}$/, "currency must be a three-letter uppercase ISO 4217 code");
exports.RoomRatePlanChannelMappingSchema = type_definitions_1.BusinessIntegrationChannelMappingBaseSchema.safeExtend({
    externalRatePlanId: zod_1.z.string().min(1).describe("External rate-plan ID for this channel"),
}).describe("Per-channel external room-rate-plan mapping");
exports.RoomRatePlanSchema = base_schema_1.BaseModelSchema.safeExtend({
    locationId: zod_1.z.string().nullable().optional().describe("Business location ID"),
    code: zod_1.z.string().min(1).describe("Stable rate-plan code"),
    name: zod_1.z.string().min(1).describe("Rate-plan display name"),
    description: zod_1.z.string().nullable().optional().describe("Rate-plan description"),
    currency: exports.RoomRateCurrencySchema.describe("Rate-plan currency"),
    mealPlan: zod_1.z.enum(RoomMealPlan).nullable().optional().describe("Included meal plan when known"),
    cancellationPolicyId: zod_1.z.string().nullable().optional().describe("Cancellation policy reference"),
    depositPolicyId: zod_1.z.string().nullable().optional().describe("Deposit or prepayment policy reference"),
    isRefundable: zod_1.z.boolean().nullable().optional().describe("Whether the rate plan is refundable when known"),
    status: zod_1.z.enum(RoomRatePlanStatus).default(RoomRatePlanStatus.ACTIVE).describe("Rate-plan lifecycle status"),
    channelMappings: zod_1.z.array(exports.RoomRatePlanChannelMappingSchema).default([]).describe("External rate-plan mappings by channel"),
});
exports.CreateRoomRatePlanSchema = exports.RoomRatePlanSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
});
exports.UpdateRoomRatePlanSchema = (0, update_schema_utils_1.withoutUpdateDefaults)(exports.CreateRoomRatePlanSchema.partial().safeExtend({
    id: zod_1.z.string().describe("Unique room-rate-plan identifier"),
    status: zod_1.z.enum(RoomRatePlanStatus).optional().describe("New room rate-plan lifecycle status"),
    channelMappings: zod_1.z.array(exports.RoomRatePlanChannelMappingSchema).optional(),
}));
