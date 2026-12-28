import { describe, expect, test } from "vitest";
import { BusinessIntegrationProvider, DiscountType, ReservationSettingType, ResourceType } from "../../type-definitions";
import {
    RentalReservationSlotQueryRequestSchema,
    ReservationSlotQueryResponseSchema,
    RoomReservationSlotQueryRequestSchema,
} from "./reservation-slot-query.schema";
import {
    CreateReservationSettingsSchema,
    RentalLateFeePolicySchema,
    ReservationSettingsSchema,
    UpdateRentalReservationSettingsSchema,
    UpdateReservationSettingsSchema,
} from "./reservation-settings.schema";
import {
    CreateMaintenanceBlockSchema,
    MaintenanceBlockSchema,
    UpdateMaintenanceBlockSchema,
} from "./reservation-maintenance-block.schema";
import { CreateSectionSchema, SectionSchema, TablePlacementSchema, UpdateSectionSchema } from "./reservation-section.schema";
import { FloorPlanDefinitionSchema } from "./reservation-floor-plan-definition.schema";
import { RoomPriceManager } from "./room-rates/room-price-management.schema";
import { RoomSeasonSchema } from "./room-rates/room-season.schema";

const integration = {
    businessIntegrationConfigurationId: "bic_1",
    businessIntegrationProvider: BusinessIntegrationProvider.CLOUDBEDS,
};

describe("rental slot queries", () => {
    const base = { resourceType: ResourceType.RENTAL, resourceId: "res_ebike", localDate: "2026-10-12" };

    test("accepts exactly one of durationMinutes or pricingOptionId", () => {
        expect(RentalReservationSlotQueryRequestSchema.parse({ ...base, durationMinutes: 90 }).maxResults).toBe(20);
        expect(RentalReservationSlotQueryRequestSchema.safeParse({ ...base, pricingOptionId: "half_day" }).success).toBe(true);
        expect(RentalReservationSlotQueryRequestSchema.safeParse(base).success).toBe(false);
        expect(RentalReservationSlotQueryRequestSchema.safeParse({ ...base, durationMinutes: 90, pricingOptionId: "half_day" }).success).toBe(false);
    });

    test("requires the rental resource", () => {
        const { resourceId: _resourceId, ...withoutResource } = base;
        expect(RentalReservationSlotQueryRequestSchema.safeParse({ ...withoutResource, durationMinutes: 60 }).success).toBe(false);
    });

    test("parses an upstream rental slot response with duration and price quote", () => {
        const response = ReservationSlotQueryResponseSchema.parse({
            resourceType: ResourceType.RENTAL,
            pickupDate: "2026-10-12",
            returnDate: "2026-10-12",
            generatedAt: 1_760_000_000,
            slots: [{
                resourceId: "res_ebike",
                pickupDate: "2026-10-12",
                returnDate: "2026-10-12",
                pickupTimeOfDay: "9:00 AM",
                returnTimeOfDay: "1:00 PM",
                durationMinutes: 240,
                startTimeUtcSec: 1_760_256_000,
                endTimeUtcSec: 1_760_270_400,
                unitsAvailable: 3,
                totalWithTax: 48.6,
                priceQuote: 45,
                isAvailable: true,
            }],
        });
        expect(response.resourceType).toBe(ResourceType.RENTAL);
    });
});

describe("room slot queries", () => {
    const query = { resourceType: ResourceType.ROOM, localDate: "2026-12-30", nights: 2 };

    test("a price choice needs the booked stay it changes", () => {
        expect(RoomReservationSlotQueryRequestSchema.safeParse(query).success).toBe(true);
        expect(RoomReservationSlotQueryRequestSchema.safeParse({ ...query, excludeReservationId: "rr_1" }).success).toBe(true);
        for (const choice of [{ nightlyRate: 0 }, { discountRuleId: "disc_1" }, { discountRuleId: null }]) {
            const refused = RoomReservationSlotQueryRequestSchema.safeParse({ ...query, ...choice });
            expect(refused.error?.issues[0].path).toEqual(["excludeReservationId"]);
            expect(RoomReservationSlotQueryRequestSchema.parse({ ...query, ...choice, excludeReservationId: "rr_1" })).toMatchObject(choice);
        }
    });

    test("returns only the public part of the discounts a changed stay qualifies for", () => {
        const response = {
            resourceType: ResourceType.ROOM,
            checkInDate: "2026-12-30",
            checkOutDate: "2027-01-01",
            nights: 2,
            generatedAt: 1_760_000_000,
            slots: [],
        };
        const discount = { id: "disc_1", name: "Loyal guest", type: DiscountType.PERCENTAGE, value: 10, currency: "USD" };
        expect(ReservationSlotQueryResponseSchema.parse({ ...response, discounts: [{ ...discount, organizationId: "org_1", priority: 2 }] }))
            .toEqual({ ...response, discounts: [discount] });
        expect(ReservationSlotQueryResponseSchema.parse(response)).not.toHaveProperty("discounts");
    });
});

describe("room price settings", () => {
    const season = { name: "Summer", firstDate: "2027-06-01", lastDate: "2027-08-31", percentChange: 25, repeatsYearly: true };

    test("room settings carry seasons, the price manager, and the imported rate", () => {
        const room = { seasons: [season], pricesManagedBy: RoomPriceManager.EXTERNAL, externalRatePlanId: "rrp_1" };
        expect(CreateReservationSettingsSchema.parse({ room }).room).toMatchObject(room);
        expect(UpdateReservationSettingsSchema.parse({ id: "rs_1", room: { pricesManagedBy: null, externalRatePlanId: null } }))
            .toEqual({ id: "rs_1", room: { pricesManagedBy: null, externalRatePlanId: null } });
        expect(UpdateReservationSettingsSchema.safeParse({ id: "rs_1", room: { pricesManagedBy: "HYBRID" } }).success).toBe(false);
        expect(UpdateReservationSettingsSchema.safeParse({ id: "rs_1", room: { seasons: Array(51).fill(season) } }).success).toBe(false);
    });

    test("a season is a real date range within the allowed percent", () => {
        expect(RoomSeasonSchema.parse({ ...season, name: " Summer ", lastDate: season.firstDate }).name).toBe("Summer");
        for (const change of [{ lastDate: "2027-05-31" }, { firstDate: "2027-02-30" }, { percentChange: -101 }, { percentChange: 1001 }, { name: " " }]) {
            expect(RoomSeasonSchema.safeParse({ ...season, ...change }).success).toBe(false);
        }
    });
});

describe("ReservationSettingsSchema", () => {
    const policy = { creationLimits: [{ maxCount: 5, windowMinutes: 1440 }], maxOutstanding: null };

    test("parses upstream settings with policies, catalog flags, and the external master", () => {
        const settings = ReservationSettingsSchema.parse({
            id: "rs_1",
            organizationId: "org_1",
            createdBy: "user_1",
            locationId: null,
            table: {
                customerActivityPolicy: policy,
                disableWebCatalog: true,
                settingType: ReservationSettingType.RESOURCE_SPECIFIC,
                defaultDurationMinutes: 90,
                turnoverMinutes: 15,
                slotIntervalMinutes: 15,
                maxPartySize: null,
                advanceBookingDays: 30,
                tableHoldMinutes: 30,
                waitlistEnabled: true,
            },
            room: null,
            rental: { requireWaiver: true, requireIdVerification: false, defaultDepositPercent: 25 },
            supportTableReservations: true,
            supportRoomReservations: false,
            supportRentalReservations: true,
            externalMaster: {
                provider: BusinessIntegrationProvider.MEWS,
                integrationConfigId: "bic_mews",
                assignedAt: 1_760_000_000,
                assignedBy: "user_1",
            },
        });

        expect(settings.table?.customerActivityPolicy).toEqual(policy);
        expect(settings.table?.waitlistEnabled).toBe(true);
        expect(settings.rental?.customerActivityPolicy.creationLimits).toHaveLength(2);
        expect(settings.externalMaster).toEqual({ provider: BusinessIntegrationProvider.MEWS, integrationConfigId: "bic_mews", assignedAt: 1_760_000_000 });
        expect(settings).not.toHaveProperty("organizationId");
    });

    test("ignores legacy rental tiers", () => {
        const settings = ReservationSettingsSchema.parse({
            id: "rs_1",
            rental: { tiers: [{ id: "t", name: "2h", durationMinutes: 120, sortOrder: 0 }] },
        });
        expect(settings.rental).not.toHaveProperty("tiers");
    });

    test("create drops the read-only external master and rejects duplicate policy windows", () => {
        const create = CreateReservationSettingsSchema.parse({
            supportRentalReservations: true,
            externalMaster: { provider: BusinessIntegrationProvider.MEWS, integrationConfigId: "x", assignedAt: 1 },
        });
        expect(create).not.toHaveProperty("externalMaster");

        expect(CreateReservationSettingsSchema.safeParse({
            table: {
                customerActivityPolicy: {
                    creationLimits: [{ maxCount: 1, windowMinutes: 60 }, { maxCount: 2, windowMinutes: 60 }],
                    maxOutstanding: 1,
                },
            },
        }).success).toBe(false);
    });

    test("update sections are partial and apply no nested defaults", () => {
        expect(UpdateReservationSettingsSchema.parse({ id: "rs_1", table: { waitlistEnabled: true } }))
            .toEqual({ id: "rs_1", table: { waitlistEnabled: true } });
        expect(UpdateReservationSettingsSchema.parse({ id: "rs_1", rental: { disableWebCatalog: false } }))
            .toEqual({ id: "rs_1", rental: { disableWebCatalog: false } });
    });
});

describe("rental late fee policy", () => {
    test("defaults to a disabled policy with no grace period and no fee", () => {
        expect(RentalLateFeePolicySchema.parse({})).toEqual({ enabled: false, graceMinutes: 0, amount: 0 });
    });

    test("an enabled policy requires a positive amount", () => {
        const result = RentalLateFeePolicySchema.safeParse({ enabled: true });
        expect(result.success).toBe(false);
        expect(result.error?.issues[0]?.path).toEqual(["amount"]);
        expect(RentalLateFeePolicySchema.parse({ enabled: true, graceMinutes: 15, amount: 25 }))
            .toEqual({ enabled: true, graceMinutes: 15, amount: 25 });
    });

    test("rejects fractional grace periods and negative or non-finite amounts", () => {
        expect(RentalLateFeePolicySchema.safeParse({ graceMinutes: 1.5 }).success).toBe(false);
        expect(RentalLateFeePolicySchema.safeParse({ graceMinutes: -1 }).success).toBe(false);
        expect(RentalLateFeePolicySchema.safeParse({ amount: -1 }).success).toBe(false);
        expect(RentalLateFeePolicySchema.safeParse({ enabled: true, amount: Number.POSITIVE_INFINITY }).success).toBe(false);
    });

    test("is optional on rental settings and validated wherever it is supplied", () => {
        const settings = ReservationSettingsSchema.parse({
            id: "rs_1",
            rental: { lateFeePolicy: { enabled: true, graceMinutes: 30, amount: 20 } },
        });
        expect(settings.rental?.lateFeePolicy).toEqual({ enabled: true, graceMinutes: 30, amount: 20 });
        expect(ReservationSettingsSchema.parse({ id: "rs_1", rental: {} }).rental).not.toHaveProperty("lateFeePolicy");

        const create = CreateReservationSettingsSchema.parse({ rental: { lateFeePolicy: { enabled: false } } });
        expect(create.rental?.lateFeePolicy).toEqual({ enabled: false, graceMinutes: 0, amount: 0 });
        expect(CreateReservationSettingsSchema.safeParse({ rental: { lateFeePolicy: { enabled: true, amount: 0 } } }).success).toBe(false);
        expect(UpdateReservationSettingsSchema.safeParse({ id: "rs_1", rental: { lateFeePolicy: { enabled: true } } }).success).toBe(false);
    });

    test("update leaves an omitted policy untouched and replaces a supplied one", () => {
        expect(UpdateReservationSettingsSchema.parse({ id: "rs_1", rental: { requireWaiver: true } }))
            .toEqual({ id: "rs_1", rental: { requireWaiver: true } });
        expect(UpdateRentalReservationSettingsSchema.parse({ lateFeePolicy: { enabled: true, amount: 15 } }))
            .toEqual({ lateFeePolicy: { enabled: true, graceMinutes: 0, amount: 15 } });
    });
});

describe("MaintenanceBlockSchema", () => {
    test("parses an upstream block with channel mappings", () => {
        const block = MaintenanceBlockSchema.parse({
            id: "mb_1",
            organizationId: "org_1",
            resourceInstanceId: "room_204",
            startDate: 1_760_000_000,
            endDate: 1_760_086_400,
            reason: "HVAC repair",
            channelMappings: [{ ...integration, externalMaintenanceBlockId: "cb_block_1" }],
        });
        expect(block.channelMappings).toEqual([{ ...integration, externalMaintenanceBlockId: "cb_block_1" }]);
        expect(block).not.toHaveProperty("organizationId");
    });

    test("create and update payloads", () => {
        expect(CreateMaintenanceBlockSchema.parse({ resourceInstanceId: "room_204", startDate: 1, endDate: 2 }))
            .toEqual({ resourceInstanceId: "room_204", startDate: 1, endDate: 2 });
        expect(UpdateMaintenanceBlockSchema.parse({ id: "mb_1", reason: null })).toEqual({ id: "mb_1", reason: null });
    });
});

describe("sections and table placements", () => {
    const placement = {
        id: "tp_1",
        organizationId: "org_1",
        tableResourceId: "res_t1",
        floorPlanSectionId: "sec_1",
        number: "1",
        x: 40,
        y: 40,
        width: 60,
        height: 60,
        shape: "round",
        minParty: 2,
        maxParty: 4,
        combinableWith: ["tp_2"],
    };

    test("combinableWith refers to placement IDs and may not include the placement itself", () => {
        expect(TablePlacementSchema.safeParse(placement).success).toBe(true);
        expect(TablePlacementSchema.safeParse({ ...placement, combinableWith: ["tp_1"] }).success).toBe(false);
        expect(TablePlacementSchema.safeParse({ ...placement, combinableWith: ["res_t1"] }).success).toBe(true);
    });

    test("parses an upstream section and floor plan definition without organization IDs", () => {
        const section = {
            id: "sec_1",
            organizationId: "org_1",
            locationId: "loc_1",
            floorPlanId: "fp_1",
            name: "Patio",
            capacity: 4,
            color: "#336699",
            tables: [placement],
            geometry: { kind: "auto" },
        };
        const parsedSection = SectionSchema.parse(section);
        expect(parsedSection.tables[0]).not.toHaveProperty("organizationId");
        expect(parsedSection).not.toHaveProperty("organizationId");

        const definition = FloorPlanDefinitionSchema.parse({
            id: "fp_1",
            organizationId: "org_1",
            name: "Main",
            description: "Main floor",
            canvasDimensions: { width: 1200, height: 800 },
            capacity: 4,
            sections: [section],
        });
        expect(definition.sections[0].tables[0].combinableWith).toEqual(["tp_2"]);
    });

    test("section create and update payloads", () => {
        const { id: _id, organizationId: _org, ...table } = placement;
        const create = CreateSectionSchema.parse({
            locationId: "loc_1",
            floorPlanId: "fp_1",
            name: "Bar",
            capacity: 4,
            color: "#AA0000",
            tables: [{ ...table, id: "tp_new" }],
        });
        expect(create.isActive).toBe(true);
        expect(UpdateSectionSchema.parse({ id: "sec_1", name: "Terrace" })).toEqual({ id: "sec_1", name: "Terrace" });
    });
});
