import { z } from "zod";
import { BaseModelSchema } from "../../../base.schema";
import { withoutUpdateDefaults } from "../../../utils/update-schema.utils";
import { RoomRateStayDateSchema } from "./room-rate-calendar.schema";

export const RoomInventoryCalendarSchema = BaseModelSchema.safeExtend({
    locationId: z.string().nullable().optional().describe("Business location ID"),
    resourceId: z.string().describe("Room resource/type ID"),
    stayDate: RoomRateStayDateSchema.describe("Local hotel stay date"),
    roomsToSell: z.number().int().nonnegative().describe("Room-type inventory available for sale"),
    outOfServiceCount: z.number().int().nonnegative().default(0).describe("Physical rooms unavailable for operational reasons"),
    oversellLimit: z.number().int().nonnegative().default(0).describe("Additional rooms permitted above physical sellable inventory"),
    isClosed: z.boolean().default(false).describe("Whether the room type is closed for sale on this date"),
});

export const CreateRoomInventoryCalendarSchema = RoomInventoryCalendarSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
});

export const UpdateRoomInventoryCalendarSchema = withoutUpdateDefaults(
    CreateRoomInventoryCalendarSchema.partial().safeExtend({
        id: z.string().describe("Unique room-inventory-calendar identifier"),
    })
);

export type RoomInventoryCalendar = z.infer<typeof RoomInventoryCalendarSchema>;
export type CreateRoomInventoryCalendar = z.input<typeof CreateRoomInventoryCalendarSchema>;
export type UpdateRoomInventoryCalendar = z.input<typeof UpdateRoomInventoryCalendarSchema>;

export const ReplaceRoomInventoryCalendarSchema =
    z.array(CreateRoomInventoryCalendarSchema.omit({ resourceId: true })).max(366).describe(
        "Complete replacement entries for a room-resource inventory window"
    );

export type ReplaceRoomInventoryCalendar = z.infer<typeof ReplaceRoomInventoryCalendarSchema>;
