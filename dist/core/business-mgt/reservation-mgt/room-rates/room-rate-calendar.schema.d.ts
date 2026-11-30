import { z } from "zod";
export declare const RoomRateStayDateSchema: z.ZodString;
export declare const RoomOccupancyRateSchema: z.ZodObject<{
    occupancy: z.ZodNumber;
    amountBeforeTax: z.ZodNumber;
    amountAfterTax: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, z.core.$strip>;
export declare const RoomRateRestrictionsSchema: z.ZodObject<{
    minimumLengthOfStay: z.ZodDefault<z.ZodNumber>;
    maximumLengthOfStay: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    minimumAdvanceBookingDays: z.ZodDefault<z.ZodNumber>;
    maximumAdvanceBookingDays: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    closedToArrival: z.ZodDefault<z.ZodBoolean>;
    closedToDeparture: z.ZodDefault<z.ZodBoolean>;
    stopSell: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>;
export declare const RoomRateCalendarSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    resourceId: z.ZodString;
    ratePlanId: z.ZodString;
    stayDate: z.ZodString;
    currency: z.ZodString;
    occupancyRates: z.ZodArray<z.ZodObject<{
        occupancy: z.ZodNumber;
        amountBeforeTax: z.ZodNumber;
        amountAfterTax: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>;
    restrictions: z.ZodDefault<z.ZodObject<{
        minimumLengthOfStay: z.ZodDefault<z.ZodNumber>;
        maximumLengthOfStay: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        minimumAdvanceBookingDays: z.ZodDefault<z.ZodNumber>;
        maximumAdvanceBookingDays: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        closedToArrival: z.ZodDefault<z.ZodBoolean>;
        closedToDeparture: z.ZodDefault<z.ZodBoolean>;
        stopSell: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const CreateRoomRateCalendarSchema: z.ZodObject<{
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    currency: z.ZodString;
    resourceId: z.ZodString;
    ratePlanId: z.ZodString;
    stayDate: z.ZodString;
    occupancyRates: z.ZodArray<z.ZodObject<{
        occupancy: z.ZodNumber;
        amountBeforeTax: z.ZodNumber;
        amountAfterTax: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>;
    restrictions: z.ZodDefault<z.ZodObject<{
        minimumLengthOfStay: z.ZodDefault<z.ZodNumber>;
        maximumLengthOfStay: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        minimumAdvanceBookingDays: z.ZodDefault<z.ZodNumber>;
        maximumAdvanceBookingDays: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        closedToArrival: z.ZodDefault<z.ZodBoolean>;
        closedToDeparture: z.ZodDefault<z.ZodBoolean>;
        stopSell: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const UpdateRoomRateCalendarSchema: z.ZodObject<import("../../../utils/update-schema.utils").WithoutUpdateDefaults<{
    locationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    currency: z.ZodOptional<z.ZodString>;
    resourceId: z.ZodOptional<z.ZodString>;
    ratePlanId: z.ZodOptional<z.ZodString>;
    stayDate: z.ZodOptional<z.ZodString>;
    id: z.ZodString;
    occupancyRates: z.ZodOptional<z.ZodArray<z.ZodObject<{
        occupancy: z.ZodNumber;
        amountBeforeTax: z.ZodNumber;
        amountAfterTax: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>;
    restrictions: z.ZodOptional<z.ZodObject<{
        minimumLengthOfStay: z.ZodDefault<z.ZodNumber>;
        maximumLengthOfStay: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        minimumAdvanceBookingDays: z.ZodDefault<z.ZodNumber>;
        maximumAdvanceBookingDays: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        closedToArrival: z.ZodDefault<z.ZodBoolean>;
        closedToDeparture: z.ZodDefault<z.ZodBoolean>;
        stopSell: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
}>, z.core.$strip>;
export type RoomOccupancyRate = z.infer<typeof RoomOccupancyRateSchema>;
export type RoomRateRestrictions = z.infer<typeof RoomRateRestrictionsSchema>;
export type RoomRateCalendar = z.infer<typeof RoomRateCalendarSchema>;
export type CreateRoomRateCalendar = z.input<typeof CreateRoomRateCalendarSchema>;
export type UpdateRoomRateCalendar = z.input<typeof UpdateRoomRateCalendarSchema>;
export declare const RoomRateCalendarWindowSchema: z.ZodObject<{
    from: z.ZodString;
    to: z.ZodString;
}, z.core.$strip>;
export declare const ReplaceRoomRateCalendarSchema: z.ZodArray<z.ZodObject<{
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    currency: z.ZodString;
    resourceId: z.ZodString;
    stayDate: z.ZodString;
    occupancyRates: z.ZodArray<z.ZodObject<{
        occupancy: z.ZodNumber;
        amountBeforeTax: z.ZodNumber;
        amountAfterTax: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>;
    restrictions: z.ZodDefault<z.ZodObject<{
        minimumLengthOfStay: z.ZodDefault<z.ZodNumber>;
        maximumLengthOfStay: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        minimumAdvanceBookingDays: z.ZodDefault<z.ZodNumber>;
        maximumAdvanceBookingDays: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        closedToArrival: z.ZodDefault<z.ZodBoolean>;
        closedToDeparture: z.ZodDefault<z.ZodBoolean>;
        stopSell: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
}, z.core.$strip>>;
export type RoomRateCalendarWindow = z.infer<typeof RoomRateCalendarWindowSchema>;
export type ReplaceRoomRateCalendar = z.infer<typeof ReplaceRoomRateCalendarSchema>;
