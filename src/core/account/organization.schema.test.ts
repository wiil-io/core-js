import { describe, expect, test } from "vitest";
import { OrganizationSchema, OrganizationServiceStatusRecordSchema } from "./organization.schema";
import { SUPPORTED_BUSINESS_VERTICALS } from "./supported-business-verticals";

/** An organization record as the backend stores it, including internal fields the API must not expose. */
const storedOrganization = {
    id: "org_1",
    createdAt: 1_700_000_000_000,
    updatedAt: 1_700_000_100_000,
    createdBy: "user_1",
    updatedBy: "user_1",
    deletedAt: null,
    deletedBy: null,
    version: 3,
    companyName: "Acme Dental",
    primaryRegionId: "us-east",
    businessVerticalId: "fashion",
    address: { street: "1 Main St", city: "Austin", state: "TX", postalCode: "78701", country: "us" },
    metadata: { source: "console" },
    ownerUserAccountId: "user_1",
    accountBalance: 42,
    serviceStatus: "active",
    lastServiceStatusChanged: null,
    serviceStatusHistory: [{
        id: "status_1",
        organizationId: "org_1",
        createdBy: "system",
        status: "suspended",
        previousStatus: "active",
        suspensionType: "payment_failed",
        timestamp: 1_700_000_050_000,
        reason: "Card declined",
        changedBy: "system",
        isCurrent: false,
    }],
    platformEmail: "acme@mail.wiil.io",
    primaryEmail: "owner@acmedental.com",
    primaryPhone: "+1-512-555-0100",
    isPlatformEmailLockedForBilling: false,
    primarySlug: "acme-dental",
    primaryWiilUrl: "https://acme-dental.wiil.io",
    transactionsCurrency: "USD",
    primaryLanguage: "en-US",
    businessInformation: "Family dentistry",
    detailedBusinessInformation: null,
    logoImageUrl: "https://cdn.example.com/logo.png",
    bannerImageUrl: null,
    accountSetupChannel: "whatsapp",
    accountSetupMode: "assisted",
    hasAffiliatePartnerProfile: true,
    isVerified: true,
    kybVerifiedAt: 1_700_000_090_000,
    kybVerificationProvider: "kyb-provider",
    kybVerificationReferenceId: "ref_123",
    kybVerificationExpiresAt: null,
};

describe("OrganizationSchema", () => {
    test("parses a stored organization and exposes only public fields", () => {
        const organization = OrganizationSchema.parse(storedOrganization);

        expect(organization).toMatchObject({
            companyName: "Acme Dental",
            primaryRegionId: "us-east",
            businessVerticalId: "fashion",
            address: { country: "US", postalCode: "78701" },
            primaryEmail: "owner@acmedental.com",
            primaryPhone: "+1-512-555-0100",
            primaryLanguage: "en-US",
            logoImageUrl: "https://cdn.example.com/logo.png",
            bannerImageUrl: null,
            isVerified: true,
            kybVerifiedAt: 1_700_000_090_000,
            kybVerificationExpiresAt: null,
        });
        for (const internal of [
            "organizationId", "ownerUserAccountId", "accountBalance", "isPlatformEmailLockedForBilling",
            "hasAffiliatePartnerProfile", "accountSetupChannel", "accountSetupMode",
            "kybVerificationProvider", "kybVerificationReferenceId", "createdBy", "version", "deletedAt",
        ]) {
            expect(organization).not.toHaveProperty(internal);
        }
        expect(organization.serviceStatusHistory?.[0]).not.toHaveProperty("organizationId");
    });

    test("accepts any business vertical string, including ones not in the known list", () => {
        expect(SUPPORTED_BUSINESS_VERTICALS).toContain("fashion");
        const organization = OrganizationSchema.parse({ ...storedOrganization, businessVerticalId: "aerospace" });
        expect(organization.businessVerticalId).toBe("aerospace");
    });

    test("parses a minimal organization and applies defaults", () => {
        const organization = OrganizationSchema.parse({ id: "org_2", companyName: "Bo", ownerUserAccountId: "u" });
        expect(organization).toEqual({ id: "org_2", companyName: "Bo", serviceStatus: "active", isVerified: false });
    });

    test("parses an address without a postal code where the country does not require one", () => {
        const organization = OrganizationSchema.parse({
            ...storedOrganization,
            address: { street: "1 Queen's Rd", city: "Central", state: "HK", country: "HK", postalCode: null },
        });
        expect(organization.address?.postalCode).toBeNull();
    });
});

describe("OrganizationServiceStatusRecordSchema", () => {
    test("parses a stored status record and strips internal fields", () => {
        const record = OrganizationServiceStatusRecordSchema.parse({
            id: "status_2",
            organizationId: "org_1",
            createdAt: 1,
            updatedBy: "system",
            status: "active",
            previousStatus: null,
            suspensionType: null,
            timestamp: 2,
            reason: "Reactivated",
            changedBy: "admin_1",
        });
        expect(record).toEqual({
            id: "status_2",
            createdAt: 1,
            status: "active",
            previousStatus: null,
            suspensionType: null,
            timestamp: 2,
            reason: "Reactivated",
            changedBy: "admin_1",
            isCurrent: true,
        });
    });
});
