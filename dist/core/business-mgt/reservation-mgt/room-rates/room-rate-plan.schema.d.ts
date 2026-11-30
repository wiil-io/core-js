import { z } from "zod";
export declare enum RoomMealPlan {
    ROOM_ONLY = "room_only",
    BREAKFAST_INCLUDED = "breakfast_included",
    HALF_BOARD = "half_board",
    FULL_BOARD = "full_board",
    ALL_INCLUSIVE = "all_inclusive",
    OTHER = "other"
}
export declare enum RoomRatePlanStatus {
    ACTIVE = "active",
    INACTIVE = "inactive"
}
export declare const RoomRateCurrencySchema: z.ZodString;
export declare const RoomRatePlanChannelMappingSchema: z.ZodObject<{
    businessIntegrationConfigurationId: z.ZodString;
    businessIntegrationProvider: z.ZodEnum<typeof import("../../../type-definitions").BusinessIntegrationProvider>;
    externalRatePlanId: z.ZodString;
}, z.core.$strip>;
export declare const RoomRatePlanSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    code: z.ZodString;
    name: z.ZodString;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    currency: z.ZodString;
    mealPlan: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof RoomMealPlan>>>;
    cancellationPolicyId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    depositPolicyId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    isRefundable: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    status: z.ZodDefault<z.ZodEnum<typeof RoomRatePlanStatus>>;
    channelMappings: z.ZodDefault<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../../type-definitions").BusinessIntegrationProvider>;
        externalRatePlanId: z.ZodString;
    }, z.core.$strip>>>;
}, z.core.$strip>;
export declare const CreateRoomRatePlanSchema: z.ZodObject<{
    code: z.ZodString;
    status: z.ZodDefault<z.ZodEnum<typeof RoomRatePlanStatus>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    channelMappings: z.ZodDefault<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../../type-definitions").BusinessIntegrationProvider>;
        externalRatePlanId: z.ZodString;
    }, z.core.$strip>>>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    currency: z.ZodString;
    mealPlan: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof RoomMealPlan>>>;
    cancellationPolicyId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    depositPolicyId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    isRefundable: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
}, z.core.$strip>;
export declare const UpdateRoomRatePlanSchema: z.ZodObject<import("../../../utils/update-schema.utils").WithoutUpdateDefaults<{
    code: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    name: z.ZodOptional<z.ZodString>;
    locationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    currency: z.ZodOptional<z.ZodString>;
    mealPlan: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof RoomMealPlan>>>>;
    cancellationPolicyId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    depositPolicyId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    isRefundable: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodBoolean>>>;
    id: z.ZodString;
    status: z.ZodOptional<z.ZodEnum<typeof RoomRatePlanStatus>>;
    channelMappings: z.ZodOptional<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../../type-definitions").BusinessIntegrationProvider>;
        externalRatePlanId: z.ZodString;
    }, z.core.$strip>>>;
}>, z.core.$strip>;
export type RoomRatePlanChannelMapping = z.infer<typeof RoomRatePlanChannelMappingSchema>;
export type RoomRatePlan = z.infer<typeof RoomRatePlanSchema>;
export type CreateRoomRatePlan = z.input<typeof CreateRoomRatePlanSchema>;
export type UpdateRoomRatePlan = z.input<typeof UpdateRoomRatePlanSchema>;
