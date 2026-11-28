import { describe, expect, test } from "vitest";
import { CatalogItemDraftState } from "../../type-definitions";
import { ServiceSchedulingMode } from "./business-service-config.schema";
import {
    CreateServiceLocationConfigSchema,
    ServiceEventPublicationSchema,
    ServiceLocationConfigSchema,
    UpdateServiceLocationConfigSchema,
} from "./service-location-config.schema";
import { ServiceSchedulingConfigurationSchema } from "./service-scheduling.schema";

/** Fields upstream records carry that the public projection never exposes. */
const upstreamInternals = {
    organizationId: "org_1",
    serviceRevisionId: "rev_1",
    createdBy: "user_1",
    updatedBy: "user_1",
    deletedAt: null,
    deletedBy: null,
    uniqueKey: "uk_1",
    version: 3,
    createdAt: 1_760_000_000_000,
    updatedAt: 1_760_000_100_000,
};

const venue = {
    name: "Riverside Hall",
    address: { street: "12 River Rd", city: "Austin", state: "TX", postalCode: "78701", country: "US" },
};

const timetable = {
    mode: ServiceSchedulingMode.RECURRING_TIMETABLE,
    entries: [{ id: "entry_morning", startTime: "07:30", daysOfWeek: [1, 3, 5], capacity: 12, providerId: "sp_1" }],
    exceptions: [{ scheduleEntryId: "entry_morning", localDate: "2026-12-25", isCancelled: true }],
};

describe("ServiceLocationConfigSchema", () => {
    test("parses an upstream record and drops internal fields", () => {
        const config = ServiceLocationConfigSchema.parse({
            ...upstreamInternals,
            id: "slc_1",
            serviceId: "svc_1",
            locationId: "loc_1",
            priceOverride: 35,
            assignedStaffIds: ["sp_1"],
            schedulingConfiguration: timetable,
            publishedServiceEvents: [{ occurrenceKey: "entry_morning:2026-12-01", localDate: "2026-12-01", venue }],
            channelMappings: [{ businessIntegrationConfigurationId: "bic_1", businessIntegrationProvider: "SQUARE", externalServiceId: "sq_1" }],
            draft: { revisionId: "rev_1", state: CatalogItemDraftState.UPDATED, content: { priceOverride: 30 } },
        });

        expect(config).toMatchObject({
            id: "slc_1",
            serviceId: "svc_1",
            locationId: "loc_1",
            isAvailable: true,
            isBookable: true,
            priceOverride: 35,
            durationOverride: null,
            bufferTimeOverride: null,
            assignedStaffIds: ["sp_1"],
            primaryStaffId: null,
            displayOrderOverride: null,
            availableFrom: null,
            availableUntil: null,
            draft: { state: CatalogItemDraftState.UPDATED },
        });
        expect(config.schedulingConfiguration).toEqual(timetable);
        expect(config.publishedServiceEvents).toEqual([{ occurrenceKey: "entry_morning:2026-12-01", localDate: "2026-12-01", venue }]);
        for (const key of ["organizationId", "serviceRevisionId", "createdBy", "updatedBy", "deletedAt", "deletedBy", "uniqueKey", "version", "channelMappings"]) {
            expect(config).not.toHaveProperty(key);
        }
    });

    test("rejects invalid overrides", () => {
        const base = { id: "slc_1", serviceId: "svc_1", locationId: "loc_1" };
        expect(ServiceLocationConfigSchema.safeParse({ ...base, priceOverride: -1 }).success).toBe(false);
        expect(ServiceLocationConfigSchema.safeParse({ ...base, durationOverride: 0 }).success).toBe(false);
        expect(ServiceLocationConfigSchema.safeParse({ ...base, bufferTimeOverride: 2.5 }).success).toBe(false);
        expect(ServiceLocationConfigSchema.safeParse({ ...base, displayOrderOverride: 1.5 }).success).toBe(false);
        expect(ServiceLocationConfigSchema.safeParse({ serviceId: "svc_1", locationId: "loc_1" }).success).toBe(false);
    });

    test("published service events are unique, bounded and strict", () => {
        const base = { id: "slc_1", serviceId: "svc_1", locationId: "loc_1" };
        const event = { occurrenceKey: "entry_morning:2026-12-01", localDate: "2026-12-01" };

        expect(ServiceLocationConfigSchema.safeParse({ ...base, publishedServiceEvents: [event, event] }).success).toBe(false);
        expect(ServiceLocationConfigSchema.safeParse({
            ...base,
            publishedServiceEvents: Array.from({ length: 501 }, (_, index) => ({ ...event, occurrenceKey: `k_${index}` })),
        }).success).toBe(false);
        expect(ServiceEventPublicationSchema.safeParse({ ...event, extra: true }).success).toBe(false);
        expect(ServiceEventPublicationSchema.safeParse({ ...event, localDate: "12/01/2026" }).success).toBe(false);
        expect(ServiceEventPublicationSchema.parse({ ...event, venue: null }).venue).toBeNull();
    });
});

describe("CreateServiceLocationConfigSchema", () => {
    test("applies the upstream defaults", () => {
        expect(CreateServiceLocationConfigSchema.parse({ serviceId: "svc_1", locationId: "loc_1" })).toEqual({
            serviceId: "svc_1",
            locationId: "loc_1",
            isAvailable: true,
            isBookable: true,
            priceOverride: null,
            durationOverride: null,
            bufferTimeOverride: null,
            assignedStaffIds: [],
            primaryStaffId: null,
            displayOrderOverride: null,
            availableFrom: null,
            availableUntil: null,
        });
    });

    test("accepts a schedule and never carries server-managed fields", () => {
        const created = CreateServiceLocationConfigSchema.parse({
            serviceId: "svc_1",
            locationId: "loc_1",
            schedulingConfiguration: timetable,
            publishedServiceEvents: [{ occurrenceKey: "entry_morning:2026-12-01", localDate: "2026-12-01" }],
            draft: { state: CatalogItemDraftState.CREATED },
            serviceRevisionId: "rev_1",
            organizationId: "org_1",
        });

        expect(created.schedulingConfiguration).toEqual(timetable);
        for (const key of ["publishedServiceEvents", "draft", "serviceRevisionId", "organizationId", "id"]) {
            expect(created).not.toHaveProperty(key);
        }
    });
});

describe("UpdateServiceLocationConfigSchema", () => {
    test("leaves omitted fields untouched", () => {
        expect(UpdateServiceLocationConfigSchema.parse({ id: "slc_1" })).toEqual({ id: "slc_1" });
        expect(UpdateServiceLocationConfigSchema.parse({ id: "slc_1", isBookable: false })).toEqual({ id: "slc_1", isBookable: false });
    });

    test("clears overrides with null", () => {
        expect(UpdateServiceLocationConfigSchema.parse({ id: "slc_1", priceOverride: null, primaryStaffId: null, schedulingConfiguration: null }))
            .toEqual({ id: "slc_1", priceOverride: null, primaryStaffId: null, schedulingConfiguration: null });
    });

    test("keeps field validation and drops server-managed fields", () => {
        expect(UpdateServiceLocationConfigSchema.safeParse({ id: "slc_1", durationOverride: 0 }).success).toBe(false);
        expect(UpdateServiceLocationConfigSchema.safeParse({ priceOverride: 10 }).success).toBe(false);
        expect(UpdateServiceLocationConfigSchema.parse({
            id: "slc_1",
            publishedServiceEvents: [],
            draft: null,
        })).toEqual({ id: "slc_1" });
    });
});

describe("ServiceSchedulingConfigurationSchema", () => {
    test("accepts each scheduling mode", () => {
        expect(ServiceSchedulingConfigurationSchema.parse({ mode: ServiceSchedulingMode.FLEXIBLE_APPOINTMENT }))
            .toEqual({ mode: ServiceSchedulingMode.FLEXIBLE_APPOINTMENT });
        expect(ServiceSchedulingConfigurationSchema.parse({ mode: ServiceSchedulingMode.RECURRING_TIMETABLE, entries: timetable.entries }))
            .toEqual({ mode: ServiceSchedulingMode.RECURRING_TIMETABLE, entries: timetable.entries, exceptions: [] });
        expect(ServiceSchedulingConfigurationSchema.parse({
            mode: ServiceSchedulingMode.SINGLE_EVENT,
            events: [{ id: "launch", startTime: "18:00", localDate: "2026-12-12" }],
        })).toEqual({
            mode: ServiceSchedulingMode.SINGLE_EVENT,
            events: [{ id: "launch", startTime: "18:00", localDate: "2026-12-12", isCancelled: false }],
        });
    });

    test("rejects inconsistent timetables", () => {
        const entry = timetable.entries[0];
        const parse = (schedule: Record<string, unknown>) =>
            ServiceSchedulingConfigurationSchema.safeParse({ mode: ServiceSchedulingMode.RECURRING_TIMETABLE, ...schedule }).success;

        expect(parse({ entries: [] })).toBe(false);
        expect(parse({ entries: [entry, entry] })).toBe(false);
        expect(parse({ entries: [{ ...entry, daysOfWeek: [1, 1] }] })).toBe(false);
        expect(parse({ entries: [{ ...entry, daysOfWeek: [7] }] })).toBe(false);
        expect(parse({ entries: [{ ...entry, startTime: "7:30" }] })).toBe(false);
        expect(parse({ entries: [{ ...entry, durationMinutes: 481 }] })).toBe(false);
        expect(parse({ entries: [{ ...entry, effectiveFrom: "2026-12-10", effectiveUntil: "2026-12-01" }] })).toBe(false);
        expect(parse({ entries: [{ ...entry, providerId: null, serviceProviderId: "bind_1" }] })).toBe(false);
        expect(parse({ entries: [entry], exceptions: [{ scheduleEntryId: "missing", localDate: "2026-12-25" }] })).toBe(false);
        expect(parse({
            entries: [entry],
            exceptions: [
                { scheduleEntryId: entry.id, localDate: "2026-12-25" },
                { scheduleEntryId: entry.id, localDate: "2026-12-25", isCancelled: true },
            ],
        })).toBe(false);
    });

    test("an exception inherits the entry's provider", () => {
        const entry = timetable.entries[0];
        const parse = (exception: Record<string, unknown>) => ServiceSchedulingConfigurationSchema.safeParse({
            mode: ServiceSchedulingMode.RECURRING_TIMETABLE,
            entries: [entry],
            exceptions: [{ scheduleEntryId: entry.id, localDate: "2026-12-25", ...exception }],
        }).success;

        expect(parse({ serviceProviderId: "bind_1" })).toBe(true);
        expect(parse({ serviceProviderId: "bind_1", providerId: null })).toBe(false);
    });

    test("rejects inconsistent single events and unknown modes", () => {
        const event = { id: "launch", startTime: "18:00", localDate: "2026-12-12" };
        expect(ServiceSchedulingConfigurationSchema.safeParse({ mode: ServiceSchedulingMode.SINGLE_EVENT, events: [event, event] }).success).toBe(false);
        expect(ServiceSchedulingConfigurationSchema.safeParse({ mode: ServiceSchedulingMode.SINGLE_EVENT, events: [{ ...event, serviceProviderId: "bind_1" }] }).success)
            .toBe(false);
        expect(ServiceSchedulingConfigurationSchema.safeParse({ mode: "WEEKLY" }).success).toBe(false);
    });
});
