import { describe, expect, test } from "vitest";
import {
    CreateRoomReservationGroupSchema,
    ReplaceRoomReservationGroupMembersSchema,
    RoomReservationGroupSchema,
    UpdateRoomReservationGroupSchema,
} from "./reservation-room-group.schema";

describe("room reservation groups", () => {
    test("projects public group records without tenant or audit fields", () => {
        const group = RoomReservationGroupSchema.parse({
            id: "group_1",
            organizationId: "org_1",
            createdBy: "user_1",
            updatedBy: "user_2",
            locationId: "loc_1",
            primaryContactId: "customer_1",
            source: "direct",
            notes: "Family booking",
            externalRef: null,
            metadata: { sourceSystem: "pms" },
        });

        expect(group).not.toHaveProperty("organizationId");
        expect(group).not.toHaveProperty("createdBy");
        expect(group).not.toHaveProperty("updatedBy");
        expect(group.metadata).toEqual({ sourceSystem: "pms" });
    });

    test("create accepts public fields and updates do not fill defaults", () => {
        expect(CreateRoomReservationGroupSchema.parse({
            locationId: "loc_1",
            notes: "Family booking",
            organizationId: "org_1",
        })).toEqual({
            locationId: "loc_1",
            notes: "Family booking",
        });
        expect(UpdateRoomReservationGroupSchema.parse({
            id: "group_1",
            notes: null,
        })).toEqual({ id: "group_1", notes: null });
        expect(UpdateRoomReservationGroupSchema.safeParse({ notes: "changed" }).success)
            .toBe(false);
    });

    test("member replacement accepts an empty list and rejects duplicates", () => {
        expect(ReplaceRoomReservationGroupMembersSchema.parse([])).toEqual([]);
        expect(ReplaceRoomReservationGroupMembersSchema.safeParse([
            "reservation_1",
            "reservation_1",
        ]).success).toBe(false);
    });
});
