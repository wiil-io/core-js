import { z } from "zod";
export declare const RoomInventoryCalendarSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    resourceId: z.ZodString;
    stayDate: z.ZodString;
    roomsToSell: z.ZodNumber;
    outOfServiceCount: z.ZodDefault<z.ZodNumber>;
    oversellLimit: z.ZodDefault<z.ZodNumber>;
    isClosed: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>;
export declare const CreateRoomInventoryCalendarSchema: z.ZodObject<{
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    resourceId: z.ZodString;
    stayDate: z.ZodString;
    roomsToSell: z.ZodNumber;
    outOfServiceCount: z.ZodDefault<z.ZodNumber>;
    oversellLimit: z.ZodDefault<z.ZodNumber>;
    isClosed: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>;
export declare const UpdateRoomInventoryCalendarSchema: z.ZodObject<import("../../../utils/update-schema.utils").WithoutUpdateDefaults<{
    locationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    resourceId: z.ZodOptional<z.ZodString>;
    stayDate: z.ZodOptional<z.ZodString>;
    roomsToSell: z.ZodOptional<z.ZodNumber>;
    outOfServiceCount: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
    oversellLimit: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
    isClosed: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    id: z.ZodString;
}>, z.core.$strip>;
export type RoomInventoryCalendar = z.infer<typeof RoomInventoryCalendarSchema>;
export type CreateRoomInventoryCalendar = z.input<typeof CreateRoomInventoryCalendarSchema>;
export type UpdateRoomInventoryCalendar = z.input<typeof UpdateRoomInventoryCalendarSchema>;
export declare const ReplaceRoomInventoryCalendarSchema: z.ZodArray<z.ZodObject<{
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    stayDate: z.ZodString;
    roomsToSell: z.ZodNumber;
    outOfServiceCount: z.ZodDefault<z.ZodNumber>;
    oversellLimit: z.ZodDefault<z.ZodNumber>;
    isClosed: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>>;
export type ReplaceRoomInventoryCalendar = z.infer<typeof ReplaceRoomInventoryCalendarSchema>;
