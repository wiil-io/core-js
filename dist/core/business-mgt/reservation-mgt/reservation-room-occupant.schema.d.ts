import { z } from "zod";
export declare enum RoomReservationOccupantRole {
    PRIMARY = "primary",
    ADDITIONAL = "additional"
}
export declare const RoomReservationOccupantSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    reservationId: z.ZodString;
    customerId: z.ZodString;
    role: z.ZodDefault<z.ZodEnum<typeof RoomReservationOccupantRole>>;
}, z.core.$strip>;
export declare const CreateRoomReservationOccupantSchema: z.ZodObject<{
    customerId: z.ZodString;
    reservationId: z.ZodString;
    role: z.ZodDefault<z.ZodEnum<typeof RoomReservationOccupantRole>>;
}, z.core.$strip>;
export declare const RoomReservationOccupantInputSchema: z.ZodObject<{
    customerId: z.ZodString;
    role: z.ZodDefault<z.ZodEnum<typeof RoomReservationOccupantRole>>;
}, z.core.$strip>;
export declare const ReplaceRoomReservationOccupantsSchema: z.ZodArray<z.ZodObject<{
    customerId: z.ZodString;
    role: z.ZodDefault<z.ZodEnum<typeof RoomReservationOccupantRole>>;
}, z.core.$strip>>;
export type RoomReservationOccupant = z.infer<typeof RoomReservationOccupantSchema>;
export type CreateRoomReservationOccupant = z.input<typeof CreateRoomReservationOccupantSchema>;
export type RoomReservationOccupantInput = z.input<typeof RoomReservationOccupantInputSchema>;
export type ReplaceRoomReservationOccupants = z.input<typeof ReplaceRoomReservationOccupantsSchema>;
