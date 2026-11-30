import { describe, expect, test } from "vitest";
import {
    FloorViewSchema,
    JoinWaitlistRequestSchema,
    RestoreTableResultSchema,
    SeatPartyRequestSchema,
    SeatPartyResultSchema,
    TableStatusSchema,
} from "./reservation-seating.schema";

describe("table seating schemas", () => {
    test("validates seat and waitlist requests", () => {
        expect(SeatPartyRequestSchema.parse({
            party: { reservationId: "reservation_1" },
            tablePlacementIds: ["table_1", "table_2"],
            serverId: "server_1",
        })).toMatchObject({
            party: { reservationId: "reservation_1" },
            tablePlacementIds: ["table_1", "table_2"],
        });
        expect(SeatPartyRequestSchema.safeParse({
            party: { reservationId: "reservation_1" },
            tablePlacementIds: ["table_1", "table_1"],
        }).success).toBe(false);
        expect(JoinWaitlistRequestSchema.safeParse({
            locationId: "location_1",
            partySize: 0,
        }).success).toBe(false);
    });

    test("projects floor, status, and seating results without tenant or audit fields", () => {
        const status = TableStatusSchema.parse({
            id: "status_1",
            locationId: "location_1",
            tablePlacementId: "table_1",
            organizationId: "org_1",
            createdBy: "user_1",
            state: "out_of_service",
            since: 10,
            reason: "Repair",
        });
        expect(status).not.toHaveProperty("organizationId");
        expect(status).not.toHaveProperty("createdBy");

        const floor = FloorViewSchema.parse({
            locationId: "location_1",
            floorPlanId: "floor_1",
            tableHoldMinutes: 45,
            waitlistEnabled: true,
            sections: [],
            arriving: [],
            waiting: [],
            organizationId: "org_1",
        });
        expect(floor).not.toHaveProperty("organizationId");
        expect(RestoreTableResultSchema.parse({ restored: false })).toEqual({ restored: false });
    });

    test("projects a seated tab to its public fields", () => {
        const result = SeatPartyResultSchema.parse({
            reservation: {
                id: "reservation_1",
                createdAt: 1,
                updatedAt: 1,
                resourceId: "resource_1",
                customerId: "customer_1",
                personsNumber: 2,
                time: 2,
                duration: 60,
                organizationId: "org_1",
                createdBy: "user_1",
            },
            tab: {
                id: "tab_1",
                createdAt: 1,
                updatedAt: 1,
                tableId: "table_1",
                tableNumber: "1",
                status: "open",
                serviceMode: "dine_in",
                guestCount: 2,
                serverId: null,
                reservationId: "reservation_1",
                openedAt: 1,
                organizationId: "org_1",
                createdBy: "user_1",
                items: [],
            },
            tablePlacementIds: ["table_1"],
        });
        expect(result.reservation).not.toHaveProperty("organizationId");
        expect(result.tab).not.toHaveProperty("organizationId");
        expect(result.tab).not.toHaveProperty("items");
    });
});
