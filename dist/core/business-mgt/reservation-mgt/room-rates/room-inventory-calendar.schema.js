"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReplaceRoomInventoryCalendarSchema = exports.UpdateRoomInventoryCalendarSchema = exports.CreateRoomInventoryCalendarSchema = exports.RoomInventoryCalendarSchema = void 0;
const zod_1 = require("zod");
const base_schema_1 = require("../../../base.schema");
const update_schema_utils_1 = require("../../../utils/update-schema.utils");
const room_rate_calendar_schema_1 = require("./room-rate-calendar.schema");
exports.RoomInventoryCalendarSchema = base_schema_1.BaseModelSchema.safeExtend({
    locationId: zod_1.z.string().nullable().optional().describe("Business location ID"),
    resourceId: zod_1.z.string().describe("Room resource/type ID"),
    stayDate: room_rate_calendar_schema_1.RoomRateStayDateSchema.describe("Local hotel stay date"),
    roomsToSell: zod_1.z.number().int().nonnegative().describe("Room-type inventory available for sale"),
    outOfServiceCount: zod_1.z.number().int().nonnegative().default(0).describe("Physical rooms unavailable for operational reasons"),
    oversellLimit: zod_1.z.number().int().nonnegative().default(0).describe("Additional rooms permitted above physical sellable inventory"),
    isClosed: zod_1.z.boolean().default(false).describe("Whether the room type is closed for sale on this date"),
});
exports.CreateRoomInventoryCalendarSchema = exports.RoomInventoryCalendarSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
});
exports.UpdateRoomInventoryCalendarSchema = (0, update_schema_utils_1.withoutUpdateDefaults)(exports.CreateRoomInventoryCalendarSchema.partial().safeExtend({
    id: zod_1.z.string().describe("Unique room-inventory-calendar identifier"),
}));
exports.ReplaceRoomInventoryCalendarSchema = zod_1.z.array(exports.CreateRoomInventoryCalendarSchema.omit({ resourceId: true })).max(366).describe("Complete replacement entries for a room-resource inventory window");
