import { z } from "zod";
import { BaseModelSchema } from "../../../base.schema";

export const RoomRatePlanResourceBindingSchema = BaseModelSchema.safeExtend({
    locationId: z.string().nullable().optional().describe("Business location ID"),
    ratePlanId: z.string().describe("Room rate-plan ID"),
    resourceId: z.string().describe("Applicable room resource/type ID"),
});

export const CreateRoomRatePlanResourceBindingSchema =
    RoomRatePlanResourceBindingSchema.omit({
        id: true,
        createdAt: true,
        updatedAt: true,
    });

export type RoomRatePlanResourceBinding = z.infer<typeof RoomRatePlanResourceBindingSchema>;
export type CreateRoomRatePlanResourceBinding =
    z.input<typeof CreateRoomRatePlanResourceBindingSchema>;

export const RoomRatePlanResourceBindingInputSchema = z.object({
    locationId: z.string().nullable().optional().describe("Business location ID"),
    resourceId: z.string().describe("Applicable room resource/type ID"),
});

export const ReplaceRoomRatePlanResourcesSchema =
    z.array(RoomRatePlanResourceBindingInputSchema).max(500).describe(
        "Complete replacement list of room resources applicable to a rate plan"
    );

export type RoomRatePlanResourceBindingInput =
    z.input<typeof RoomRatePlanResourceBindingInputSchema>;
