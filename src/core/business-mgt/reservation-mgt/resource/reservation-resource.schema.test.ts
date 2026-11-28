import { describe, expect, test } from "vitest";
import {
    BusinessIntegrationProvider,
    CatalogItemDraftState,
    ResourceType,
} from "../../../type-definitions";
import { ServiceDepositStrategy } from "../../bookings.shared.schema";
import {
    CreateResourceSchema,
    RentalFixedPricingSchema,
    RentalHourlyPricingSchema,
    ResourceSchema,
    UpdateResourceSchema,
} from "./reservation-resource.schema";
import {
    CreateResourceCategorySchema,
    ResourceCategorySchema,
    UpdateResourceCategorySchema,
} from "./reservation-resource-category.schema";
import {
    CreateResourceInstanceSchema,
    ResourceInstanceSchema,
    ResourceInstanceStatus,
    UpdateResourceInstanceSchema,
} from "./reservation-resource-instance.schema";

const audit = {
    organizationId: "org_1",
    createdBy: "user_1",
    updatedBy: "user_1",
    deletedAt: null,
    deletedBy: null,
    uniqueKey: "key",
    version: 3,
    createdAt: 1_760_000_000,
    updatedAt: 1_760_000_100,
};

const integration = {
    businessIntegrationConfigurationId: "bic_1",
    businessIntegrationProvider: BusinessIntegrationProvider.MEWS,
};

/** A rental resource as the upstream resource store produces it, including internal fields. */
const upstreamRentalResource = {
    ...audit,
    id: "res_ebike",
    resourceRevisionId: "rev_1",
    locationId: "loc_marina",
    resourceType: ResourceType.RENTAL,
    categoryId: null,
    name: "Electric Bike",
    description: null,
    capacityConfig: { kind: "single", value: 1, weightLimit: null, skillLevel: null },
    isAvailable: true,
    channelMappings: [{ ...integration, externalResourceId: "mews_ebike" }],
    amenities: [],
    instances: ["inst_1", "inst_2"],
    pricing: {
        kind: "rentalHourly",
        currency: "USD",
        pricePerHour: 15,
        minimumDurationMinutes: 60,
        maximumDurationMinutes: null,
        incrementMinutes: 30,
    },
    checklistTemplate: [{ id: "helmet", label: "Helmet included", required: true, phase: "pickup" }],
    metadata: null,
    draft: { revisionId: "rev_2", state: CatalogItemDraftState.UPDATED, content: { name: "E-Bike" } },
};

describe("ResourceSchema", () => {
    test("parses an upstream rental resource with hourly pricing and strips internal fields", () => {
        const resource = ResourceSchema.parse(upstreamRentalResource);

        expect(resource.pricing).toEqual(upstreamRentalResource.pricing);
        expect(resource.channelMappings).toEqual([{ ...integration, externalResourceId: "mews_ebike" }]);
        expect(resource.draft).toEqual({ state: CatalogItemDraftState.UPDATED });
        expect(resource.metadata).toBeNull();
        for (const internal of ["organizationId", "resourceRevisionId", "createdBy", "deletedAt", "version", "uniqueKey"]) {
            expect(resource).not.toHaveProperty(internal);
        }
    });

    test("parses a rental resource with fixed-option pricing", () => {
        const pricing = {
            kind: "rentalFixed",
            currency: null,
            options: [
                { id: "half_day", name: "Half Day", durationMinutes: 240, price: 45, sortOrder: 0 },
                { id: "full_day", name: "Full Day", durationMinutes: 480, price: 70, sortOrder: 1 },
            ],
        };
        expect(ResourceSchema.parse({ ...upstreamRentalResource, pricing }).pricing).toEqual(pricing);
    });

    test("parses a room resource with dayOfWeek pricing and currency", () => {
        const room = ResourceSchema.parse({
            ...audit,
            id: "res_king",
            resourceType: ResourceType.ROOM,
            name: "King Suite",
            capacityConfig: { kind: "occupancy", standard: 2, max: 4, extraFee: 25 },
            pricing: {
                kind: "dayOfWeek",
                currency: "EUR",
                rates: { mon: 220, tue: 220, wed: 240, thu: 260, fri: 320, sat: 340, sun: 250 },
            },
            draft: null,
        });
        expect(room.pricing?.kind).toBe("dayOfWeek");
        expect(room.amenities).toEqual([]);
    });

    test("rejects a rental resource priced by weekday", () => {
        const result = ResourceSchema.safeParse({
            ...upstreamRentalResource,
            pricing: { kind: "dayOfWeek", rates: { mon: 1, tue: 1, wed: 1, thu: 1, fri: 1, sat: 1, sun: 1 } },
        });
        expect(result.success).toBe(false);
    });

    test("rejects the removed tiered pricing kind", () => {
        const result = ResourceSchema.safeParse({
            ...upstreamRentalResource,
            pricing: { kind: "tiered", tiers: [{ from: 0, price: 10 }] },
        });
        expect(result.success).toBe(false);
    });
});

describe("rental pricing", () => {
    test("hourly pricing requires the maximum duration to cover the minimum", () => {
        expect(RentalHourlyPricingSchema.safeParse({
            kind: "rentalHourly",
            pricePerHour: 10,
            minimumDurationMinutes: 120,
            maximumDurationMinutes: 60,
            incrementMinutes: 30,
        }).success).toBe(false);
    });

    test("fixed pricing rejects duplicate option IDs and durations", () => {
        const result = RentalFixedPricingSchema.safeParse({
            kind: "rentalFixed",
            options: [
                { id: "a", name: "A", durationMinutes: 60, price: 10, sortOrder: 0 },
                { id: "a", name: "B", durationMinutes: 60, price: 12, sortOrder: 1 },
            ],
        });
        expect(result.success).toBe(false);
        if (!result.success) expect(result.error.issues).toHaveLength(2);
    });

    test("currency must be an uppercase ISO 4217 code", () => {
        expect(RentalHourlyPricingSchema.safeParse({
            kind: "rentalHourly",
            currency: "usd",
            pricePerHour: 10,
            minimumDurationMinutes: 60,
            incrementMinutes: 30,
        }).success).toBe(false);
    });
});

describe("CreateResourceSchema", () => {
    const rentalCreate = {
        resourceType: ResourceType.RENTAL,
        name: "Kayak",
        capacityConfig: { kind: "single", value: 1 },
        pricing: {
            kind: "rentalFixed",
            currency: "USD",
            options: [{ id: "2h", name: "2 Hours", durationMinutes: 120, price: 40, sortOrder: 0 }],
        },
        channelMappings: [{ ...integration, externalResourceId: "ext_kayak" }],
        instances: [
            {
                code: "K-1",
                channelMappings: [{ ...integration, externalResourceInstanceId: "ext_k1" }],
                metadata: { color: "red" },
            },
        ],
    };

    test("accepts a rental resource with embedded instances and applies defaults", () => {
        const parsed = CreateResourceSchema.parse(rentalCreate);
        expect(parsed.isAvailable).toBe(true);
        expect(parsed.amenities).toEqual([]);
        expect(parsed.instances[0]).toMatchObject({
            code: "K-1",
            status: ResourceInstanceStatus.AVAILABLE,
            isAvailable: true,
            channelMappings: [{ ...integration, externalResourceInstanceId: "ext_k1" }],
        });
        expect(parsed).not.toHaveProperty("draft");
    });

    test("requires at least one instance for non-table resources", () => {
        expect(CreateResourceSchema.safeParse({ ...rentalCreate, instances: [] }).success).toBe(false);
        expect(CreateResourceSchema.safeParse({ resourceType: ResourceType.TABLE, name: "Two-top" }).success).toBe(true);
    });

    test("enforces the pricing mode of the resource type", () => {
        const result = CreateResourceSchema.safeParse({ ...rentalCreate, pricing: { kind: "none" } });
        expect(result.success).toBe(false);
    });

    test("update leaves omitted fields untouched and does not carry instances", () => {
        expect(UpdateResourceSchema.parse({ id: "res_1", name: "Kayak XL" })).toEqual({ id: "res_1", name: "Kayak XL" });
        expect(UpdateResourceSchema.parse({ id: "res_1", instances: [{ code: "K-9" }] })).toEqual({ id: "res_1" });
    });

    test("accepts a deposit override and tax rules on create and update", () => {
        const parsed = CreateResourceSchema.parse({
            ...rentalCreate,
            depositStrategy: ServiceDepositStrategy.FIXED,
            depositValue: 250,
            taxRuleIds: ["tax_city", "tax_state"],
        });
        expect(parsed.depositValue).toBe(250);
        expect(parsed.taxRuleIds).toEqual(["tax_city", "tax_state"]);
        expect(UpdateResourceSchema.parse({ id: "res_1", depositValue: null, taxRuleIds: null }))
            .toEqual({ id: "res_1", depositValue: null, taxRuleIds: null });
        expect(CreateResourceSchema.safeParse({ ...rentalCreate, depositValue: -1 }).success).toBe(false);
        expect(CreateResourceSchema.safeParse({ ...rentalCreate, depositValue: Number.POSITIVE_INFINITY }).success).toBe(false);
    });

    test("percentage deposits cannot exceed 100", () => {
        const percentage = { depositStrategy: ServiceDepositStrategy.PERCENTAGE, depositValue: 101 };
        const result = CreateResourceSchema.safeParse({ ...rentalCreate, ...percentage });
        expect(result.success).toBe(false);
        expect(result.error?.issues[0]?.path).toEqual(["depositValue"]);
        expect(CreateResourceSchema.safeParse({ ...rentalCreate, ...percentage, depositValue: 100 }).success).toBe(true);
        expect(CreateResourceSchema.safeParse({ ...rentalCreate, depositStrategy: ServiceDepositStrategy.FIXED, depositValue: 101 }).success).toBe(true);
        expect(UpdateResourceSchema.safeParse({ id: "res_1", ...percentage }).success).toBe(false);
        expect(ResourceSchema.safeParse({ ...upstreamRentalResource, ...percentage }).success).toBe(false);
    });

    test("update checks the supplied capacity and pricing against the supplied resource type", () => {
        expect(UpdateResourceSchema.safeParse({ id: "res_1", resourceType: ResourceType.TABLE, pricing: { kind: "dayOfWeek", rates: {
            mon: 1, tue: 1, wed: 1, thu: 1, fri: 1, sat: 1, sun: 1,
        } } }).success).toBe(false);
        expect(UpdateResourceSchema.safeParse({ id: "res_1", capacityConfig: { kind: "range", min: 4, max: 2 } }).success).toBe(false);
        expect(UpdateResourceSchema.safeParse({ id: "res_1", pricing: { kind: "none" } }).success).toBe(true);
    });
});

describe("ResourceCategorySchema", () => {
    test("parses an upstream category with new-shape channel mappings and draft status", () => {
        const category = ResourceCategorySchema.parse({
            ...audit,
            id: "rc_bikes",
            resourceRevisionId: null,
            name: "Bikes",
            channelMappings: [{ ...integration, externalCategoryId: "ext_bikes" }],
            resourceType: ResourceType.RENTAL,
            metadata: null,
            draft: { revisionId: "rev_9", state: CatalogItemDraftState.CREATED },
        });
        expect(category).toEqual({
            id: "rc_bikes",
            createdAt: audit.createdAt,
            updatedAt: audit.updatedAt,
            name: "Bikes",
            channelMappings: [{ ...integration, externalCategoryId: "ext_bikes" }],
            resourceType: ResourceType.RENTAL,
            isActive: true,
            metadata: null,
            draft: { state: CatalogItemDraftState.CREATED },
        });
    });

    test("create does not accept a draft and update applies no defaults", () => {
        expect(CreateResourceCategorySchema.parse({ name: "Bikes", draft: { state: "CREATED" } })).toEqual({ name: "Bikes", isActive: true });
        expect(UpdateResourceCategorySchema.parse({ id: "rc_1", description: null })).toEqual({ id: "rc_1", description: null });
    });

    test("rejects the legacy channelId mapping shape", () => {
        expect(ResourceCategorySchema.safeParse({
            id: "rc_1",
            name: "Bikes",
            channelMappings: [{ channelId: "opentable", externalCategoryId: "x" }],
        }).success).toBe(false);
    });
});

describe("ResourceInstanceSchema", () => {
    test("parses an upstream instance with channel mappings and metadata", () => {
        const instance = ResourceInstanceSchema.parse({
            ...audit,
            id: "inst_1",
            resourceRevisionId: "rev_1",
            resourceId: "res_ebike",
            code: "B-17",
            status: ResourceInstanceStatus.MAINTENANCE,
            isAvailable: false,
            channelMappings: [{ ...integration, externalResourceInstanceId: "mews_b17" }],
            metadata: null,
        });
        expect(instance.channelMappings).toEqual([{ ...integration, externalResourceInstanceId: "mews_b17" }]);
        expect(instance).not.toHaveProperty("resourceRevisionId");
        expect(instance).not.toHaveProperty("organizationId");
    });

    test("create and update payloads", () => {
        expect(CreateResourceInstanceSchema.parse({ resourceId: "res_1", name: "Room 204" })).toEqual({
            resourceId: "res_1",
            name: "Room 204",
            status: ResourceInstanceStatus.AVAILABLE,
            isAvailable: true,
        });
        expect(UpdateResourceInstanceSchema.parse({ id: "inst_1", code: "205" })).toEqual({ id: "inst_1", code: "205" });
    });
});
