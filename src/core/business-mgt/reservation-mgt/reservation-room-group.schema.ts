import { z } from "zod";
import { BaseModelSchema } from "../../base.schema";
import { ExternalRefSchema } from "../../type-definitions";
import { withoutUpdateDefaults } from "../../utils/update-schema.utils";

const RoomReservationGroupFieldsSchema = z.object({
    locationId: z.string().nullable().optional(),
    primaryContactId: z.string().nullable().optional(),
    source: z.string().nullable().optional(),
    notes: z.string().nullable().optional(),
    externalRef: ExternalRefSchema.nullable().optional(),
    metadata: z.record(z.string(), z.unknown()).nullable().optional(),
});

export const RoomReservationGroupSchema = BaseModelSchema.safeExtend(
    RoomReservationGroupFieldsSchema.shape,
);

export const CreateRoomReservationGroupSchema =
    RoomReservationGroupSchema.omit({
        id: true,
        createdAt: true,
        updatedAt: true,
    });

export const UpdateRoomReservationGroupSchema = withoutUpdateDefaults(
    CreateRoomReservationGroupSchema.partial().safeExtend({
        id: z.string(),
    }),
);

export const RoomReservationGroupMemberSchema = BaseModelSchema.safeExtend({
    groupId: z.string(),
    reservationId: z.string(),
});

export const CreateRoomReservationGroupMemberSchema =
    RoomReservationGroupMemberSchema.omit({
        id: true,
        createdAt: true,
        updatedAt: true,
    });

export const ReplaceRoomReservationGroupMembersSchema = z
    .array(z.string().trim().min(1))
    .refine((reservationIds) => new Set(reservationIds).size === reservationIds.length, {
        message: "A reservation can only appear once in a group",
    });

export type RoomReservationGroup = z.infer<typeof RoomReservationGroupSchema>;
export type CreateRoomReservationGroup = z.input<
    typeof CreateRoomReservationGroupSchema
>;
export type UpdateRoomReservationGroup = z.input<
    typeof UpdateRoomReservationGroupSchema
>;
export type RoomReservationGroupMember = z.infer<
    typeof RoomReservationGroupMemberSchema
>;
export type CreateRoomReservationGroupMember = z.input<
    typeof CreateRoomReservationGroupMemberSchema
>;
export type ReplaceRoomReservationGroupMembers = z.input<
    typeof ReplaceRoomReservationGroupMembersSchema
>;
