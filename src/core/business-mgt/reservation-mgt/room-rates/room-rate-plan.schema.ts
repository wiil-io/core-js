import { z } from "zod";
import { BaseModelSchema } from "../../../base.schema";
import { BusinessIntegrationChannelMappingBaseSchema } from "../../../type-definitions";
import { withoutUpdateDefaults } from "../../../utils/update-schema.utils";

export enum RoomMealPlan {
    ROOM_ONLY = "room_only",
    BREAKFAST_INCLUDED = "breakfast_included",
    HALF_BOARD = "half_board",
    FULL_BOARD = "full_board",
    ALL_INCLUSIVE = "all_inclusive",
    OTHER = "other",
}

export enum RoomRatePlanStatus {
    ACTIVE = "active",
    INACTIVE = "inactive",
}

export const RoomRateCurrencySchema = z
    .string()
    .regex(/^[A-Z]{3}$/, "currency must be a three-letter uppercase ISO 4217 code");

export const RoomRatePlanChannelMappingSchema =
    BusinessIntegrationChannelMappingBaseSchema.safeExtend({
        externalRatePlanId: z.string().min(1).describe("External rate-plan ID for this channel"),
    }).describe("Per-channel external room-rate-plan mapping");

export const RoomRatePlanSchema = BaseModelSchema.safeExtend({
    locationId: z.string().nullable().optional().describe("Business location ID"),
    code: z.string().min(1).describe("Stable rate-plan code"),
    name: z.string().min(1).describe("Rate-plan display name"),
    description: z.string().nullable().optional().describe("Rate-plan description"),
    currency: RoomRateCurrencySchema.describe("Rate-plan currency"),
    mealPlan: z.enum(RoomMealPlan).nullable().optional().describe("Included meal plan when known"),
    cancellationPolicyId: z.string().nullable().optional().describe("Cancellation policy reference"),
    depositPolicyId: z.string().nullable().optional().describe("Deposit or prepayment policy reference"),
    isRefundable: z.boolean().nullable().optional().describe("Whether the rate plan is refundable when known"),
    status: z.enum(RoomRatePlanStatus).default(RoomRatePlanStatus.ACTIVE).describe("Rate-plan lifecycle status"),
    channelMappings: z.array(RoomRatePlanChannelMappingSchema).default([]).describe("External rate-plan mappings by channel"),
});

export const CreateRoomRatePlanSchema = RoomRatePlanSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
});

export const UpdateRoomRatePlanSchema = withoutUpdateDefaults(
    CreateRoomRatePlanSchema.partial().safeExtend({
        id: z.string().describe("Unique room-rate-plan identifier"),
        status: z.enum(RoomRatePlanStatus).optional().describe("New room rate-plan lifecycle status"),
        channelMappings: z.array(RoomRatePlanChannelMappingSchema).optional(),
    })
);

export type RoomRatePlanChannelMapping = z.infer<typeof RoomRatePlanChannelMappingSchema>;
export type RoomRatePlan = z.infer<typeof RoomRatePlanSchema>;
export type CreateRoomRatePlan = z.input<typeof CreateRoomRatePlanSchema>;
export type UpdateRoomRatePlan = z.input<typeof UpdateRoomRatePlanSchema>;
