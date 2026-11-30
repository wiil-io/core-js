"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReplaceRoomRateCalendarSchema = exports.RoomRateCalendarWindowSchema = exports.UpdateRoomRateCalendarSchema = exports.CreateRoomRateCalendarSchema = exports.RoomRateCalendarSchema = exports.RoomRateRestrictionsSchema = exports.RoomOccupancyRateSchema = exports.RoomRateStayDateSchema = void 0;
const zod_1 = require("zod");
const base_schema_1 = require("../../../base.schema");
const update_schema_utils_1 = require("../../../utils/update-schema.utils");
const room_rate_plan_schema_1 = require("./room-rate-plan.schema");
exports.RoomRateStayDateSchema = zod_1.z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "stayDate must be YYYY-MM-DD");
exports.RoomOccupancyRateSchema = zod_1.z.object({
    occupancy: zod_1.z.number().int().positive().describe("Number of guests covered by this price"),
    amountBeforeTax: zod_1.z.number().nonnegative().describe("Nightly amount before taxes and fees"),
    amountAfterTax: zod_1.z.number().nonnegative().nullable().optional().describe("Nightly amount including taxes and mandatory fees"),
});
exports.RoomRateRestrictionsSchema = zod_1.z.object({
    minimumLengthOfStay: zod_1.z.number().int().positive().default(1).describe("Minimum stay in nights"),
    maximumLengthOfStay: zod_1.z.number().int().positive().nullable().optional().describe("Maximum stay in nights"),
    minimumAdvanceBookingDays: zod_1.z.number().int().nonnegative().default(0).describe("Minimum days before arrival required to book"),
    maximumAdvanceBookingDays: zod_1.z.number().int().nonnegative().nullable().optional().describe("Maximum days before arrival allowed to book"),
    closedToArrival: zod_1.z.boolean().default(false).describe("Whether arrivals are prohibited on this date"),
    closedToDeparture: zod_1.z.boolean().default(false).describe("Whether departures are prohibited on this date"),
    stopSell: zod_1.z.boolean().default(false).describe("Whether this room-rate combination is closed for sale"),
}).superRefine((data, ctx) => {
    if (data.maximumLengthOfStay != null && data.maximumLengthOfStay < data.minimumLengthOfStay) {
        ctx.addIssue({ code: "custom", path: ["maximumLengthOfStay"], message: "maximumLengthOfStay must be greater than or equal to minimumLengthOfStay" });
    }
    if (data.maximumAdvanceBookingDays != null && data.maximumAdvanceBookingDays < data.minimumAdvanceBookingDays) {
        ctx.addIssue({ code: "custom", path: ["maximumAdvanceBookingDays"], message: "maximumAdvanceBookingDays must be greater than or equal to minimumAdvanceBookingDays" });
    }
});
exports.RoomRateCalendarSchema = base_schema_1.BaseModelSchema.safeExtend({
    locationId: zod_1.z.string().nullable().optional().describe("Business location ID"),
    resourceId: zod_1.z.string().describe("Room resource/type ID"),
    ratePlanId: zod_1.z.string().describe("Room rate-plan ID"),
    stayDate: exports.RoomRateStayDateSchema.describe("Local hotel stay date"),
    currency: room_rate_plan_schema_1.RoomRateCurrencySchema.describe("Currency for all occupancy rates"),
    occupancyRates: zod_1.z.array(exports.RoomOccupancyRateSchema).min(1).describe("Nightly prices by supported occupancy"),
    restrictions: exports.RoomRateRestrictionsSchema.default({
        minimumLengthOfStay: 1,
        minimumAdvanceBookingDays: 0,
        closedToArrival: false,
        closedToDeparture: false,
        stopSell: false,
    }).describe("Date-specific booking restrictions"),
}).superRefine((data, ctx) => {
    const occupancies = new Set();
    for (const [index, rate] of data.occupancyRates.entries()) {
        if (occupancies.has(rate.occupancy)) {
            ctx.addIssue({ code: "custom", path: ["occupancyRates", index, "occupancy"], message: "occupancy must be unique within the room rate calendar entry" });
        }
        occupancies.add(rate.occupancy);
    }
});
exports.CreateRoomRateCalendarSchema = exports.RoomRateCalendarSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
});
exports.UpdateRoomRateCalendarSchema = (0, update_schema_utils_1.withoutUpdateDefaults)(exports.CreateRoomRateCalendarSchema.partial().safeExtend({
    id: zod_1.z.string().describe("Unique room-rate-calendar identifier"),
    occupancyRates: zod_1.z.array(exports.RoomOccupancyRateSchema).min(1).optional(),
    restrictions: exports.RoomRateRestrictionsSchema.optional(),
}));
exports.RoomRateCalendarWindowSchema = zod_1.z.object({
    from: exports.RoomRateStayDateSchema,
    to: exports.RoomRateStayDateSchema,
}).refine(value => value.to >= value.from, {
    message: "to must be greater than or equal to from",
});
exports.ReplaceRoomRateCalendarSchema = zod_1.z.array(exports.CreateRoomRateCalendarSchema.omit({ ratePlanId: true })).max(366).describe("Complete replacement entries for a rate-plan calendar window");
