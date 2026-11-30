"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReplaceRoomRatePlanResourcesSchema = exports.RoomRatePlanResourceBindingInputSchema = exports.CreateRoomRatePlanResourceBindingSchema = exports.RoomRatePlanResourceBindingSchema = void 0;
const zod_1 = require("zod");
const base_schema_1 = require("../../../base.schema");
exports.RoomRatePlanResourceBindingSchema = base_schema_1.BaseModelSchema.safeExtend({
    locationId: zod_1.z.string().nullable().optional().describe("Business location ID"),
    ratePlanId: zod_1.z.string().describe("Room rate-plan ID"),
    resourceId: zod_1.z.string().describe("Applicable room resource/type ID"),
});
exports.CreateRoomRatePlanResourceBindingSchema = exports.RoomRatePlanResourceBindingSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
});
exports.RoomRatePlanResourceBindingInputSchema = zod_1.z.object({
    locationId: zod_1.z.string().nullable().optional().describe("Business location ID"),
    resourceId: zod_1.z.string().describe("Applicable room resource/type ID"),
});
exports.ReplaceRoomRatePlanResourcesSchema = zod_1.z.array(exports.RoomRatePlanResourceBindingInputSchema).max(500).describe("Complete replacement list of room resources applicable to a rate plan");
