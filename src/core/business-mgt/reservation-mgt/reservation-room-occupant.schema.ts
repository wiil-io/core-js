import { z } from "zod";
import { BaseModelSchema } from "../../base.schema";

export enum RoomReservationOccupantRole {
    PRIMARY = "primary",
    ADDITIONAL = "additional",
}

const RoomReservationOccupantFieldsSchema = z.object({
    reservationId: z.string().trim().min(1),
    customerId: z.string().trim().min(1),
    role: z.enum(RoomReservationOccupantRole).default(
        RoomReservationOccupantRole.ADDITIONAL,
    ),
});

export const RoomReservationOccupantSchema = BaseModelSchema.safeExtend(
    RoomReservationOccupantFieldsSchema.shape,
);

export const CreateRoomReservationOccupantSchema =
    RoomReservationOccupantSchema.omit({
        id: true,
        createdAt: true,
        updatedAt: true,
    });

export const RoomReservationOccupantInputSchema =
    CreateRoomReservationOccupantSchema.omit({
        reservationId: true,
    });

export const ReplaceRoomReservationOccupantsSchema = z
    .array(RoomReservationOccupantInputSchema)
    .min(1)
    .superRefine((occupants, context) => {
        const customerIds = occupants.map(({ customerId }) => customerId);
        if (new Set(customerIds).size !== customerIds.length) {
            context.addIssue({
                code: "custom",
                message: "A customer can only appear once in a room reservation",
            });
        }

        const primaryCount = occupants.filter(
            ({ role }) => role === RoomReservationOccupantRole.PRIMARY,
        ).length;
        if (primaryCount !== 1) {
            context.addIssue({
                code: "custom",
                message: "A room reservation must have exactly one primary occupant",
            });
        }
    });

export type RoomReservationOccupant = z.infer<
    typeof RoomReservationOccupantSchema
>;
export type CreateRoomReservationOccupant = z.input<
    typeof CreateRoomReservationOccupantSchema
>;
export type RoomReservationOccupantInput = z.input<
    typeof RoomReservationOccupantInputSchema
>;
export type ReplaceRoomReservationOccupants = z.input<
    typeof ReplaceRoomReservationOccupantsSchema
>;
