import { describe, expect, test } from "vitest";
import { BusinessIntegrationProvider } from "../../../type-definitions";
import {
    CreateRoomRatePlanSchema,
    RoomMealPlan,
    RoomRatePlanSchema,
    RoomRatePlanStatus,
    UpdateRoomRatePlanSchema,
} from "./room-rate-plan.schema";
import {
    CreateRoomRatePlanResourceBindingSchema,
    RoomRatePlanResourceBindingSchema,
    ReplaceRoomRatePlanResourcesSchema,
} from "./room-rate-plan-resource-binding.schema";
import {
    CreateRoomRateCalendarSchema,
    RoomRateCalendarSchema,
    UpdateRoomRateCalendarSchema,
    ReplaceRoomRateCalendarSchema,
} from "./room-rate-calendar.schema";
import {
    CreateRoomInventoryCalendarSchema,
    RoomInventoryCalendarSchema,
    UpdateRoomInventoryCalendarSchema,
    ReplaceRoomInventoryCalendarSchema,
} from "./room-inventory-calendar.schema";

const channelMapping = {
    businessIntegrationConfigurationId: "bic_1",
    businessIntegrationProvider: BusinessIntegrationProvider.CLOUDBEDS,
    externalRatePlanId: "cloudbeds-bar",
};

describe("room rate plans", () => {
    test("projects the public entity and strips tenant, audit, and legacy fields", () => {
        const plan = RoomRatePlanSchema.parse({
            id: "rp_1",
            organizationId: "org_1",
            createdBy: "user_1",
            locationId: "loc_1",
            resourceId: "room_resource_legacy",
            code: "BAR",
            name: "Best Available Rate",
            description: null,
            currency: "USD",
            mealPlan: RoomMealPlan.BREAKFAST_INCLUDED,
            isRefundable: true,
            status: RoomRatePlanStatus.ACTIVE,
            channelMappings: [channelMapping],
        });

        expect(plan).not.toHaveProperty("organizationId");
        expect(plan).not.toHaveProperty("createdBy");
        expect(plan).not.toHaveProperty("resourceId");
        expect(plan.channelMappings).toEqual([channelMapping]);
    });

    test("create omits server fields and update never applies defaults", () => {
        const create = CreateRoomRatePlanSchema.parse({
            code: "BAR",
            name: "Best Available Rate",
            currency: "USD",
            status: "inactive",
        });
        expect(create.status).toBe("inactive");
        expect(UpdateRoomRatePlanSchema.parse({ id: "rp_1", name: "Flexible" }))
            .toEqual({ id: "rp_1", name: "Flexible" });
        expect(UpdateRoomRatePlanSchema.safeParse({ code: "NEW" }).success).toBe(false);
    });

    test("rejects invalid currencies and enums", () => {
        expect(CreateRoomRatePlanSchema.safeParse({
            code: "BAR",
            name: "Best Available Rate",
            currency: "usd",
        }).success).toBe(false);
        expect(CreateRoomRatePlanSchema.safeParse({
            code: "BAR",
            name: "Best Available Rate",
            currency: "USD",
            status: "archived",
        }).success).toBe(false);
    });
});

describe("room rate plan resource bindings", () => {
    test("strips tenant and audit fields", () => {
        const binding = RoomRatePlanResourceBindingSchema.parse({
            id: "b_1",
            organizationId: "org_1",
            createdBy: "user_1",
            locationId: "loc_1",
            ratePlanId: "rp_1",
            resourceId: "room_1",
        });
        expect(binding).not.toHaveProperty("organizationId");
        expect(binding).not.toHaveProperty("createdBy");
        expect(CreateRoomRatePlanResourceBindingSchema.parse({
            locationId: "loc_1",
            ratePlanId: "rp_1",
            resourceId: "room_1",
        })).not.toHaveProperty("id");
        expect(ReplaceRoomRatePlanResourcesSchema.parse([
            { resourceId: "room_1", locationId: "loc_1" },
        ])).toHaveLength(1);
    });
});

describe("room rate calendars", () => {
    test("preserves upstream restrictions and occupancy validation", () => {
        const calendar = RoomRateCalendarSchema.parse({
            id: "rc_1",
            organizationId: "org_1",
            locationId: "loc_1",
            resourceId: "room_1",
            ratePlanId: "rp_1",
            stayDate: "2026-12-01",
            currency: "USD",
            occupancyRates: [
                { occupancy: 1, amountBeforeTax: 100, amountAfterTax: 108 },
                { occupancy: 2, amountBeforeTax: 125, amountAfterTax: 135 },
            ],
            restrictions: {
                minimumLengthOfStay: 2,
                maximumLengthOfStay: 5,
                minimumAdvanceBookingDays: 1,
                closedToArrival: false,
                closedToDeparture: false,
                stopSell: false,
            },
        });
        expect(calendar).not.toHaveProperty("organizationId");
        expect(calendar.occupancyRates).toHaveLength(2);

        expect(RoomRateCalendarSchema.safeParse({
            resourceId: "room_1",
            ratePlanId: "rp_1",
            stayDate: "2026-12-01",
            currency: "USD",
            occupancyRates: [
                { occupancy: 2, amountBeforeTax: 100 },
                { occupancy: 2, amountBeforeTax: 120 },
            ],
        }).success).toBe(false);
    });

    test("create and update never apply nested restrictions defaults", () => {
        expect(CreateRoomRateCalendarSchema.parse({
            resourceId: "room_1",
            ratePlanId: "rp_1",
            stayDate: "2026-12-01",
            currency: "USD",
            occupancyRates: [{ occupancy: 1, amountBeforeTax: 100 }],
        }).restrictions).toEqual({
            minimumLengthOfStay: 1,
            minimumAdvanceBookingDays: 0,
            closedToArrival: false,
            closedToDeparture: false,
            stopSell: false,
        });
        expect(UpdateRoomRateCalendarSchema.parse({ id: "rc_1", stayDate: "2026-12-02" }))
            .toEqual({ id: "rc_1", stayDate: "2026-12-02" });
    });
});

describe("room inventory calendars", () => {
    test("strips tenant and audit fields", () => {
        const inventory = RoomInventoryCalendarSchema.parse({
            id: "ri_1",
            organizationId: "org_1",
            createdBy: "user_1",
            locationId: "loc_1",
            resourceId: "room_1",
            stayDate: "2026-12-01",
            roomsToSell: 8,
        });
        expect(inventory).not.toHaveProperty("organizationId");
        expect(inventory.outOfServiceCount).toBe(0);
        expect(inventory.oversellLimit).toBe(0);
        expect(inventory.isClosed).toBe(false);
    });

    test("create and update preserve omitted defaults", () => {
        expect(CreateRoomInventoryCalendarSchema.parse({
            resourceId: "room_1",
            stayDate: "2026-12-01",
            roomsToSell: 8,
        }).roomsToSell).toBe(8);
        expect(UpdateRoomInventoryCalendarSchema.parse({ id: "ri_1", roomsToSell: 5 }))
            .toEqual({ id: "ri_1", roomsToSell: 5 });
    });
});
