import { z } from "zod";
import { BaseModelSchema } from "../../../base.schema";
import { withoutUpdateDefaults } from "../../../utils/update-schema.utils";
import { RoomRateCurrencySchema } from "./room-rate-plan.schema";

export const RoomRateStayDateSchema = z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "stayDate must be YYYY-MM-DD");

export const RoomOccupancyRateSchema = z.object({
    occupancy: z.number().int().positive().describe("Number of guests covered by this price"),
    amountBeforeTax: z.number().nonnegative().describe("Nightly amount before taxes and fees"),
    amountAfterTax: z.number().nonnegative().nullable().optional().describe("Nightly amount including taxes and mandatory fees"),
});

export const RoomRateRestrictionsSchema = z.object({
    minimumLengthOfStay: z.number().int().positive().default(1).describe("Minimum stay in nights"),
    maximumLengthOfStay: z.number().int().positive().nullable().optional().describe("Maximum stay in nights"),
    minimumAdvanceBookingDays: z.number().int().nonnegative().default(0).describe("Minimum days before arrival required to book"),
    maximumAdvanceBookingDays: z.number().int().nonnegative().nullable().optional().describe("Maximum days before arrival allowed to book"),
    closedToArrival: z.boolean().default(false).describe("Whether arrivals are prohibited on this date"),
    closedToDeparture: z.boolean().default(false).describe("Whether departures are prohibited on this date"),
    stopSell: z.boolean().default(false).describe("Whether this room-rate combination is closed for sale"),
}).superRefine((data, ctx) => {
    if (data.maximumLengthOfStay != null && data.maximumLengthOfStay < data.minimumLengthOfStay) {
        ctx.addIssue({ code: "custom", path: ["maximumLengthOfStay"], message: "maximumLengthOfStay must be greater than or equal to minimumLengthOfStay" });
    }
    if (data.maximumAdvanceBookingDays != null && data.maximumAdvanceBookingDays < data.minimumAdvanceBookingDays) {
        ctx.addIssue({ code: "custom", path: ["maximumAdvanceBookingDays"], message: "maximumAdvanceBookingDays must be greater than or equal to minimumAdvanceBookingDays" });
    }
});

export const RoomRateCalendarSchema = BaseModelSchema.safeExtend({
    locationId: z.string().nullable().optional().describe("Business location ID"),
    resourceId: z.string().describe("Room resource/type ID"),
    ratePlanId: z.string().describe("Room rate-plan ID"),
    stayDate: RoomRateStayDateSchema.describe("Local hotel stay date"),
    currency: RoomRateCurrencySchema.describe("Currency for all occupancy rates"),
    occupancyRates: z.array(RoomOccupancyRateSchema).min(1).describe("Nightly prices by supported occupancy"),
    restrictions: RoomRateRestrictionsSchema.default({
        minimumLengthOfStay: 1,
        minimumAdvanceBookingDays: 0,
        closedToArrival: false,
        closedToDeparture: false,
        stopSell: false,
    }).describe("Date-specific booking restrictions"),
}).superRefine((data, ctx) => {
    const occupancies = new Set<number>();
    for (const [index, rate] of data.occupancyRates.entries()) {
        if (occupancies.has(rate.occupancy)) {
            ctx.addIssue({ code: "custom", path: ["occupancyRates", index, "occupancy"], message: "occupancy must be unique within the room rate calendar entry" });
        }
        occupancies.add(rate.occupancy);
    }
});

export const CreateRoomRateCalendarSchema = RoomRateCalendarSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
});

export const UpdateRoomRateCalendarSchema = withoutUpdateDefaults(
    CreateRoomRateCalendarSchema.partial().safeExtend({
        id: z.string().describe("Unique room-rate-calendar identifier"),
        occupancyRates: z.array(RoomOccupancyRateSchema).min(1).optional(),
        restrictions: RoomRateRestrictionsSchema.optional(),
    })
);

export type RoomOccupancyRate = z.infer<typeof RoomOccupancyRateSchema>;
export type RoomRateRestrictions = z.infer<typeof RoomRateRestrictionsSchema>;
export type RoomRateCalendar = z.infer<typeof RoomRateCalendarSchema>;
export type CreateRoomRateCalendar = z.input<typeof CreateRoomRateCalendarSchema>;
export type UpdateRoomRateCalendar = z.input<typeof UpdateRoomRateCalendarSchema>;

export const RoomRateCalendarWindowSchema = z.object({
    from: RoomRateStayDateSchema,
    to: RoomRateStayDateSchema,
}).refine(value => value.to >= value.from, {
    message: "to must be greater than or equal to from",
});

export const ReplaceRoomRateCalendarSchema =
    z.array(CreateRoomRateCalendarSchema.omit({ ratePlanId: true })).max(366).describe(
        "Complete replacement entries for a rate-plan calendar window"
    );

export type RoomRateCalendarWindow = z.infer<typeof RoomRateCalendarWindowSchema>;
export type ReplaceRoomRateCalendar = z.infer<typeof ReplaceRoomRateCalendarSchema>;
