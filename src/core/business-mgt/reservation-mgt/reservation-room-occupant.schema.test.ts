import { describe, expect, test } from "vitest";
import {
    ReplaceRoomReservationOccupantsSchema,
    RoomReservationOccupantSchema,
    RoomReservationOccupantRole,
} from "./reservation-room-occupant.schema";

describe("room reservation occupants", () => {
    test("projects public occupant records without tenant or audit fields", () => {
        const occupant = RoomReservationOccupantSchema.parse({
            id: "occupant_1",
            organizationId: "org_1",
            createdBy: "user_1",
            updatedBy: "user_2",
            reservationId: "reservation_1",
            customerId: "customer_1",
            role: RoomReservationOccupantRole.PRIMARY,
        });

        expect(occupant).not.toHaveProperty("organizationId");
        expect(occupant).not.toHaveProperty("createdBy");
        expect(occupant).not.toHaveProperty("updatedBy");
        expect(occupant.role).toBe(RoomReservationOccupantRole.PRIMARY);
    });

    test("requires one primary and unique, non-empty customers", () => {
        expect(ReplaceRoomReservationOccupantsSchema.parse([
            { customerId: "customer_1", role: RoomReservationOccupantRole.PRIMARY },
            { customerId: "customer_2" },
        ])).toHaveLength(2);

        expect(ReplaceRoomReservationOccupantsSchema.safeParse([
            { customerId: "customer_1" },
        ]).success).toBe(false);
        expect(ReplaceRoomReservationOccupantsSchema.safeParse([
            { customerId: "customer_1", role: RoomReservationOccupantRole.PRIMARY },
            { customerId: "customer_1", role: RoomReservationOccupantRole.ADDITIONAL },
        ]).success).toBe(false);
        expect(ReplaceRoomReservationOccupantsSchema.safeParse([
            { customerId: " " , role: RoomReservationOccupantRole.PRIMARY },
        ]).success).toBe(false);
    });
});
