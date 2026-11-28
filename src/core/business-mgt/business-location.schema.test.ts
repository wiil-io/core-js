import { describe, expect, test } from "vitest";
import { BusinessIntegrationProvider } from "../type-definitions";
import {
    BusinessLocationSchema,
    CreateBusinessLocationSchema,
    UpdateBusinessLocationSchema,
} from "./business-location.schema";

const businessHours = {
    "1": { isOpen: true, startTime: "09:00", endTime: "17:00", breakTimes: [{ start: "12:00", end: "13:00" }] },
};

const policy = { creationLimits: [{ maxCount: 5, windowMinutes: 60 }], maxOutstanding: null };

const master = {
    provider: BusinessIntegrationProvider.SQUARE,
    integrationConfigId: "bic_1",
    assignedAt: 1_760_000_000,
    assignedBy: "user_1",
};

describe("BusinessLocationSchema", () => {
    const upstreamLocation = {
        id: "loc_1",
        organizationId: "org_1",
        createdBy: "user_1",
        version: 4,
        createdAt: 1_760_000_000_000,
        name: "Downtown",
        isPrimary: true,
        isActive: false,
        isVerified: true,
        verifiedAt: 1_760_000_500,
        verificationProvider: "google",
        verificationReferenceId: "gref_1",
        verificationExpiresAt: null,
        businessHours,
        address: { street: "1 Main St", street2: null, city: "Central", state: "Hong Kong Island", postalCode: null, country: "hk" },
        channelMappings: [{ businessIntegrationConfigurationId: "bic_1", businessIntegrationProvider: BusinessIntegrationProvider.SQUARE, externalLocationId: "sq_loc_1" }],
        appointmentSettings: { customerActivityPolicy: policy, minAdvanceMinutes: 30, maxAdvanceDays: 60, allowSameDayAppointment: true, appointmentBuffer: 10, autoConfirmAppointments: true, requireDeposit: false, externalMaster: master },
        productOrderSettings: null,
        inDiningOrderSettings: { customerActivityPolicy: policy },
        menuOrderSettings: { lateAfterMinutes: 25, customerActivityPolicy: policy, businessDayStartTime: "04:00", allowStaffOrdersWhenClosed: true, quickCreateDuringSale: true, externalMaster: null },
        propertySettings: { externalMaster: null },
        posPaymentSettings: { defaultMerchantPosConnectionId: "a".repeat(64) },
        checkInSettings: { selfCheckInEnabled: true, selfCheckInRadiusMeters: 300 },
    };

    test("parses an upstream record with active state, verification, and location settings", () => {
        const location = BusinessLocationSchema.parse(upstreamLocation);

        expect(location).toMatchObject({
            isActive: false,
            isVerified: true,
            verifiedAt: 1_760_000_500,
            verificationProvider: "google",
            verificationReferenceId: "gref_1",
            verificationExpiresAt: null,
        });
        expect(location.address).toMatchObject({ country: "HK", postalCode: null, street2: null });
        expect(location.appointmentSettings?.externalMaster).toEqual({ provider: BusinessIntegrationProvider.SQUARE, integrationConfigId: "bic_1", assignedAt: 1_760_000_000 });
        expect(location.menuOrderSettings).toMatchObject({ lateAfterMinutes: 25, businessDayStartTime: "04:00", allowStaffOrdersWhenClosed: true });
        expect(location.menuOrderSettings).not.toHaveProperty("quickCreateDuringSale");
        expect(location.checkInSettings).toEqual({ selfCheckInEnabled: true, selfCheckInRadiusMeters: 300 });
        expect(location.channelMappings?.[0]?.externalLocationId).toBe("sq_loc_1");
        for (const internal of ["organizationId", "posPaymentSettings", "status", "version"]) {
            expect(location).not.toHaveProperty(internal);
        }
    });

    test("defaults a legacy record to an active, unverified location", () => {
        expect(BusinessLocationSchema.parse({ id: "loc_2", name: "Kiosk", businessHours: {} }))
            .toMatchObject({ isActive: true, isPrimary: false, isVerified: false });
    });

    test("defaults check-in settings and bounds the self check-in radius", () => {
        const base = { id: "loc_4", name: "Studio", businessHours };
        expect(BusinessLocationSchema.parse({ ...base, checkInSettings: {} }).checkInSettings)
            .toEqual({ selfCheckInEnabled: false, selfCheckInRadiusMeters: 150 });
        expect(BusinessLocationSchema.parse({ ...base, checkInSettings: null }).checkInSettings).toBeNull();
        for (const selfCheckInRadiusMeters of [24, 2001, 150.5]) {
            expect(BusinessLocationSchema.safeParse({ ...base, checkInSettings: { selfCheckInRadiusMeters } }).success).toBe(false);
        }
        for (const selfCheckInRadiusMeters of [25, 2000]) {
            expect(BusinessLocationSchema.safeParse({ ...base, checkInSettings: { selfCheckInRadiusMeters } }).success).toBe(true);
        }
    });

    test("rejects a non-positive late-after fallback and blank verification references", () => {
        const base = { id: "loc_5", name: "Cafe", businessHours };
        for (const lateAfterMinutes of [0, -5, 2.5]) {
            expect(BusinessLocationSchema.safeParse({ ...base, menuOrderSettings: { lateAfterMinutes } }).success).toBe(false);
        }
        expect(BusinessLocationSchema.parse({ ...base, menuOrderSettings: { lateAfterMinutes: null } }).menuOrderSettings?.lateAfterMinutes).toBeNull();
        expect(BusinessLocationSchema.safeParse({ ...base, verificationProvider: "   " }).success).toBe(false);
        expect(BusinessLocationSchema.parse({ ...base, verificationReferenceId: " ref_1 " }).verificationReferenceId).toBe("ref_1");
    });

    test("enforces the country postal code policy", () => {
        const address = { street: "1 Main St", city: "Austin", state: "TX", country: "US" };
        expect(BusinessLocationSchema.safeParse({ id: "loc_3", name: "Austin", businessHours, address }).success).toBe(false);
        expect(BusinessLocationSchema.safeParse({ id: "loc_3", name: "Austin", businessHours, address: { ...address, country: "USA", postalCode: "78701" } }).success).toBe(false);
    });
});

describe("CreateBusinessLocationSchema", () => {
    test("drops verification state, POS settings, and catalog masters", () => {
        const created = CreateBusinessLocationSchema.parse({
            name: "Airport",
            businessHours,
            isActive: true,
            isVerified: true,
            verifiedAt: 1,
            verificationProvider: "google",
            verificationReferenceId: "gref_1",
            posPaymentSettings: { defaultMerchantPosConnectionId: "a".repeat(64) },
            appointmentSettings: { externalMaster: master },
            productOrderSettings: {},
        });

        for (const readOnly of ["isVerified", "verifiedAt", "verificationProvider", "verificationReferenceId"]) {
            expect(created).not.toHaveProperty(readOnly);
        }
        expect(created).not.toHaveProperty("posPaymentSettings");
        expect(created.appointmentSettings).not.toHaveProperty("externalMaster");
        expect(created.appointmentSettings).toMatchObject({ minAdvanceMinutes: 0, maxAdvanceDays: 30, appointmentBuffer: 0 });
        expect(created.productOrderSettings?.customerActivityPolicy).toEqual({
            creationLimits: [{ maxCount: 2, windowMinutes: 60 }, { maxCount: 4, windowMinutes: 1440 }],
            maxOutstanding: 2,
        });
    });

    test("accepts check-in settings and the late-after fallback with defaults applied", () => {
        const created = CreateBusinessLocationSchema.parse({
            name: "Studio",
            businessHours,
            checkInSettings: { selfCheckInEnabled: true },
            menuOrderSettings: { lateAfterMinutes: 20 },
        });

        expect(created.checkInSettings).toEqual({ selfCheckInEnabled: true, selfCheckInRadiusMeters: 150 });
        expect(created.menuOrderSettings).toMatchObject({ lateAfterMinutes: 20, businessDayStartTime: "00:00" });
    });
});

describe("UpdateBusinessLocationSchema", () => {
    test("merges appointment settings without injecting defaults", () => {
        expect(UpdateBusinessLocationSchema.parse({ id: "loc_1", isActive: false, appointmentSettings: { maxAdvanceDays: 90 } }))
            .toEqual({ id: "loc_1", isActive: false, appointmentSettings: { maxAdvanceDays: 90 } });
    });

    test("replaces order settings only with a complete policy", () => {
        expect(UpdateBusinessLocationSchema.safeParse({ id: "loc_1", productOrderSettings: {} }).success).toBe(false);
        expect(UpdateBusinessLocationSchema.parse({ id: "loc_1", menuOrderSettings: { customerActivityPolicy: policy } }).menuOrderSettings)
            .toEqual({ customerActivityPolicy: policy, businessDayStartTime: "00:00", allowStaffOrdersWhenClosed: false });
        expect(UpdateBusinessLocationSchema.parse({ id: "loc_1", inDiningOrderSettings: null, propertySettings: null }))
            .toEqual({ id: "loc_1", inDiningOrderSettings: null, propertySettings: null });
    });

    test("carries only the supplied check-in fields and the late-after fallback", () => {
        expect(UpdateBusinessLocationSchema.parse({ id: "loc_1", checkInSettings: { selfCheckInRadiusMeters: 500 } }))
            .toEqual({ id: "loc_1", checkInSettings: { selfCheckInRadiusMeters: 500 } });
        expect(UpdateBusinessLocationSchema.parse({ id: "loc_1", checkInSettings: null })).toEqual({ id: "loc_1", checkInSettings: null });
        expect(UpdateBusinessLocationSchema.safeParse({ id: "loc_1", checkInSettings: { selfCheckInRadiusMeters: 10 } }).success).toBe(false);
        expect(UpdateBusinessLocationSchema.parse({ id: "loc_1", menuOrderSettings: { customerActivityPolicy: policy, lateAfterMinutes: null } }).menuOrderSettings)
            .toMatchObject({ lateAfterMinutes: null });
        expect(UpdateBusinessLocationSchema.parse({ id: "loc_1", appointmentSettings: { minAdvanceMinutes: 15 } }).appointmentSettings)
            .toEqual({ minAdvanceMinutes: 15 });
    });

    test("drops read-only verification state", () => {
        const updated = UpdateBusinessLocationSchema.parse({ id: "loc_1", isVerified: true, verificationProvider: "google", verificationReferenceId: "gref_1" });
        expect(updated).toEqual({ id: "loc_1" });
    });

    test("rejects duplicate rolling windows", () => {
        const duplicate = { creationLimits: [{ maxCount: 1, windowMinutes: 60 }, { maxCount: 2, windowMinutes: 60 }], maxOutstanding: 1 };
        expect(UpdateBusinessLocationSchema.safeParse({ id: "loc_1", appointmentSettings: { customerActivityPolicy: duplicate } }).success).toBe(false);
    });
});
