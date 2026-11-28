import { describe, expect, test } from "vitest";
import {
    ServiceCandidateSlotSchema,
    ServiceSlotQueryRequestSchema,
    ServiceSlotQueryResponseSchema,
} from "./service-slot-query.schema";

test("a slot query does not require a provider", () => {
    expect(ServiceSlotQueryRequestSchema.parse({ serviceId: "service", localDate: "2026-10-10" }))
        .toEqual({ serviceId: "service", localDate: "2026-10-10", maxResults: 10 });
    expect(ServiceSlotQueryRequestSchema.parse({ serviceId: "service", localDate: "2026-10-10", providerId: null }).providerId)
        .toBeNull();
});

test("a slot query accepts a timezone and service-provider assignment but not resolved values", () => {
    const query = ServiceSlotQueryRequestSchema.parse({
        serviceId: "service",
        localDate: "2026-10-10",
        timezone: "Europe/Berlin",
        serviceProviderId: "bind_1",
        durationMinutes: 90,
        priceQuote: 10,
    });

    expect(query).toEqual({
        serviceId: "service",
        localDate: "2026-10-10",
        timezone: "Europe/Berlin",
        serviceProviderId: "bind_1",
        maxResults: 10,
    });
});

describe("ServiceSlotQueryResponseSchema", () => {
    const slot = {
        startTimeOfDay: "11:30 PM",
        startMinuteOfDay: 1410,
        endMinuteOfDay: 1500,
        startTimeUtcSec: 1_760_131_800,
        endTimeUtcSec: 1_760_137_200,
        durationMinutes: 90,
    };

    test("parses a solo-business response without a provider and with overnight minutes", () => {
        const response = ServiceSlotQueryResponseSchema.parse({
            localDate: "2026-10-10",
            timezone: "America/New_York",
            generatedAt: 1_760_100_000,
            availabilityId: "avail_1",
            slots: [slot],
        });

        expect(response.slots[0]).toEqual(slot);
        expect(response.availabilityId).toBe("avail_1");
    });

    test("parses a timetable occurrence slot", () => {
        const occurrence = {
            ...slot,
            scheduleEntryId: "entry_evening",
            occurrenceKey: "entry_evening:2026-10-10",
            capacity: 12,
            providerId: "sp_1",
            serviceProviderId: null,
            assignedUserAccountId: "ua_1",
            locationId: "loc_1",
            priceQuote: 25,
        };

        expect(ServiceCandidateSlotSchema.parse(occurrence)).toEqual(occurrence);
    });

    test("requires the availability ID and the effective duration", () => {
        expect(ServiceSlotQueryResponseSchema.safeParse({
            localDate: "2026-10-10",
            timezone: "UTC",
            generatedAt: 1_760_100_000,
            slots: [],
        }).success).toBe(false);

        const { durationMinutes: _omitted, ...withoutDuration } = slot;
        expect(ServiceCandidateSlotSchema.safeParse(withoutDuration).success).toBe(false);
    });

    test("carries the server-calculated appointment pricing", () => {
        const priced = { ...slot, priceQuote: 43.2, pricing: { subtotal: 40, total: 43.2, totalTaxAmount: 3.2, isEstimate: true } };
        const parsed = ServiceCandidateSlotSchema.parse(priced);

        expect(parsed.pricing).toMatchObject({ subtotal: 40, total: 43.2, totalTaxAmount: 3.2, isEstimate: true, currency: "USD" });
        expect(ServiceCandidateSlotSchema.parse(slot)).not.toHaveProperty("pricing");
        expect(ServiceCandidateSlotSchema.safeParse({ ...slot, pricing: { subtotal: 40 } }).success).toBe(false);
    });

    test("pricing does not bypass the slot time refinements", () => {
        expect(ServiceCandidateSlotSchema.safeParse({ ...slot, endTimeUtcSec: slot.startTimeUtcSec, pricing: { subtotal: 1, total: 1 } }).success)
            .toBe(false);
    });

    test("rejects minute values beyond the next day", () => {
        expect(ServiceCandidateSlotSchema.safeParse({ ...slot, startMinuteOfDay: 2880, endMinuteOfDay: 2881 }).success).toBe(false);
    });
});
