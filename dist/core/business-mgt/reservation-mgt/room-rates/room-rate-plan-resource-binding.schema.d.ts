import { z } from "zod";
export declare const RoomRatePlanResourceBindingSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    ratePlanId: z.ZodString;
    resourceId: z.ZodString;
}, z.core.$strip>;
export declare const CreateRoomRatePlanResourceBindingSchema: z.ZodObject<{
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    resourceId: z.ZodString;
    ratePlanId: z.ZodString;
}, z.core.$strip>;
export type RoomRatePlanResourceBinding = z.infer<typeof RoomRatePlanResourceBindingSchema>;
export type CreateRoomRatePlanResourceBinding = z.input<typeof CreateRoomRatePlanResourceBindingSchema>;
export declare const RoomRatePlanResourceBindingInputSchema: z.ZodObject<{
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    resourceId: z.ZodString;
}, z.core.$strip>;
export declare const ReplaceRoomRatePlanResourcesSchema: z.ZodArray<z.ZodObject<{
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    resourceId: z.ZodString;
}, z.core.$strip>>;
export type RoomRatePlanResourceBindingInput = z.input<typeof RoomRatePlanResourceBindingInputSchema>;
