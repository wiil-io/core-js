import { describe, expect, test } from "vitest";
import { BusinessIntegrationProvider, PreferredContactMethod } from "../../type-definitions";
import {
    CallPriority,
    CreateCustomerSchema,
    CustomerGender,
    CustomerLifecycleStage,
    CustomerSchema,
    UpdateCustomerSchema,
} from "./customer.schema";
import {
    CreateCustomerGroupSchema,
    CustomerGroupSchema,
    PaymentTerms,
    UpdateCustomerGroupSchema,
} from "./customer-group.schema";
import { CreateShippingAddressSchema, ShippingAddressSchema, UpdateShippingAddressSchema } from "./shipping-address.schema";

const upstreamInternals = {
    organizationId: "org_1",
    createdBy: "user_1",
    updatedBy: "user_1",
    deletedAt: null,
    deletedBy: null,
    uniqueKey: "uk_1",
    version: 1,
    createdAt: 1_760_000_000_000,
    updatedAt: 1_760_000_100_000,
};

const integration = {
    businessIntegrationConfigurationId: "bic_1",
    businessIntegrationProvider: BusinessIntegrationProvider.HUBSPOT,
};

describe("CustomerSchema", () => {
    const upstreamCustomer = {
        ...upstreamInternals,
        id: "cust_1",
        identityProfileId: "idp_1",
        customerId: null,
        customerGroupId: null,
        phone_number: "14155552671",
        firstname: "Ada",
        lastname: null,
        photoUrl: null,
        dateOfBirth: "1990-04-12",
        preferred_language: "en",
        call_priority: CallPriority.HIGH,
        preferred_contact_method: PreferredContactMethod.SMS,
        channelId: "web",
        address: { street: "1 Main St", street2: null, city: "Austin", state: "TX", postalCode: "78701", country: "us" },
        isValidatedNames: false,
        nickname: "Addy",
        gender: CustomerGender.FEMALE,
        emergencyContact: { name: "Grace Hopper", phone: "15125550199", relationship: "Mother" },
        referralSource: "Instagram",
        referredByCustomerId: "cust_9",
        assignedUserAccountId: "ua_1",
        lifecycleStage: CustomerLifecycleStage.LEAD,
        customerSince: "2024-02-29",
        channelMappings: [{ ...integration, externalCustomerId: "hs_1" }],
        isAnonymized: false,
        isVerified: true,
        emailVerifiedAt: null,
        paymentVerifiedAt: 1_760_000_050_000,
        paymentVerificationTransactionId: "txn_1",
        anonymizedAt: null,
        resolvedCustomerId: "cust_0",
        resolvedAt: 1_760_000_090_000,
    };

    test("parses an upstream record with profile, anonymization, and resolution state and drops identity internals", () => {
        const customer = CustomerSchema.parse(upstreamCustomer);

        expect(customer).toMatchObject({
            phone_number: "+14155552671",
            dateOfBirth: "1990-04-12",
            call_priority: CallPriority.HIGH,
            isVerified: true,
            emailVerifiedAt: null,
            paymentVerifiedAt: 1_760_000_050_000,
            address: { street2: null, country: "US" },
            nickname: "Addy",
            gender: CustomerGender.FEMALE,
            emergencyContact: { name: "Grace Hopper", phone: "+15125550199", relationship: "Mother" },
            referralSource: "Instagram",
            referredByCustomerId: "cust_9",
            assignedUserAccountId: "ua_1",
            lifecycleStage: CustomerLifecycleStage.LEAD,
            customerSince: "2024-02-29",
            isAnonymized: false,
            anonymizedAt: null,
            resolvedCustomerId: "cust_0",
            resolvedAt: 1_760_000_090_000,
        });
        expect(customer.channelMappings).toEqual([{ ...integration, externalCustomerId: "hs_1" }]);
        for (const internal of ["organizationId", "identityProfileId", "paymentVerificationTransactionId"]) {
            expect(customer).not.toHaveProperty(internal);
        }
    });

    test("defaults a legacy record's contact preferences", () => {
        const customer = CustomerSchema.parse({ id: "cust_2" });
        expect(customer).toMatchObject({
            preferred_language: "en",
            preferred_contact_method: PreferredContactMethod.EMAIL,
            call_priority: CallPriority.MEDIUM,
            isVerified: false,
        });
    });

    test("create accepts the channel and new profile fields but never the verification state", () => {
        const created = CreateCustomerSchema.parse({
            firstname: "Ada",
            channelId: "web",
            photoUrl: "https://cdn.example.com/ada.png",
            dateOfBirth: "1990-04-12",
            isVerified: true,
            emailVerifiedAt: 1,
            identityProfileId: "idp_1",
        });

        expect(created).toMatchObject({ channelId: "web", photoUrl: "https://cdn.example.com/ada.png", call_priority: CallPriority.MEDIUM });
        for (const serverManaged of ["isVerified", "emailVerifiedAt", "paymentVerifiedAt", "identityProfileId"]) {
            expect(created).not.toHaveProperty(serverManaged);
        }
    });

    test("create and update accept the profile fields but never the anonymization or resolution state", () => {
        const profile = {
            nickname: "  Addy  ",
            gender: CustomerGender.PREFER_NOT_TO_SAY,
            emergencyContact: { name: "Grace", phone: "+15125550199" },
            referralSource: "Friend",
            referredByCustomerId: "cust_9",
            assignedUserAccountId: "ua_1",
            lifecycleStage: CustomerLifecycleStage.CUSTOMER,
            customerSince: "2025-01-15",
        };
        const serverManaged = { isAnonymized: true, anonymizedAt: 1, resolvedCustomerId: "cust_0", resolvedAt: 1 };

        const created = CreateCustomerSchema.parse({ firstname: "Ada", ...profile, ...serverManaged });
        expect(created).toMatchObject({ ...profile, nickname: "Addy" });

        const updated = UpdateCustomerSchema.parse({ id: "cust_1", ...profile, ...serverManaged });
        expect(updated).toEqual({ id: "cust_1", ...profile, nickname: "Addy" });
        expect(UpdateCustomerSchema.parse({ id: "cust_1", nickname: null, gender: null, emergencyContact: null, customerSince: null }))
            .toEqual({ id: "cust_1", nickname: null, gender: null, emergencyContact: null, customerSince: null });
        for (const field of Object.keys(serverManaged)) {
            expect(created).not.toHaveProperty(field);
            expect(updated).not.toHaveProperty(field);
        }
    });

    test("enforces the profile field constraints", () => {
        for (const invalid of [
            { nickname: "   " },
            { nickname: "n".repeat(81) },
            { gender: "unknown" },
            { emergencyContact: { name: "Grace" } },
            { emergencyContact: { name: "", phone: "+15125550199" } },
            { emergencyContact: { name: "Grace", phone: "not-a-phone" } },
            { emergencyContact: { name: "Grace", phone: "+15125550199", relationship: "r".repeat(61) } },
            { referralSource: "r".repeat(201) },
            { referredByCustomerId: " " },
            { assignedUserAccountId: "" },
            { lifecycleStage: null },
            { lifecycleStage: "prospect" },
            { customerSince: "2025-02-30" },
            { customerSince: "15/01/2025" },
        ]) {
            expect(CreateCustomerSchema.safeParse({ firstname: "Ada", ...invalid }).success, JSON.stringify(invalid)).toBe(false);
        }
    });

    test("rejects a malformed date of birth and leaves omitted update fields untouched", () => {
        expect(CreateCustomerSchema.safeParse({ dateOfBirth: "12/04/1990" }).success).toBe(false);
        expect(UpdateCustomerSchema.parse({ id: "cust_1", call_priority: CallPriority.LOW })).toEqual({ id: "cust_1", call_priority: CallPriority.LOW });
    });
});

describe("CustomerGroupSchema", () => {
    test("parses an upstream B2B group", () => {
        const group = CustomerGroupSchema.parse({
            ...upstreamInternals,
            id: "grp_1",
            name: "Wholesale",
            description: null,
            code: "WS",
            defaultPriceListId: "pl_1",
            discountPercent: 12.5,
            paymentTerms: PaymentTerms.NET_30,
            customPaymentTermsDays: null,
            creditLimit: 10_000,
            minOrderAmount: 250,
            freeShippingThreshold: null,
            isDefault: false,
            isActive: true,
            priority: 5,
            channelMappings: [{ ...integration, externalCustomerGroupId: "hs_list_1" }],
        });

        expect(group).toMatchObject({ paymentTerms: PaymentTerms.NET_30, discountPercent: 12.5, priority: 5, creditLimit: 10_000 });
        expect(group).not.toHaveProperty("organizationId");
    });

    test("create defaults payment terms and status; update leaves them untouched", () => {
        expect(CreateCustomerGroupSchema.parse({ name: "Retail" }))
            .toEqual({ name: "Retail", paymentTerms: PaymentTerms.IMMEDIATE, isDefault: false, isActive: true, priority: 0 });
        expect(UpdateCustomerGroupSchema.parse({ id: "grp_1", paymentTerms: PaymentTerms.CUSTOM, customPaymentTermsDays: 21 }))
            .toEqual({ id: "grp_1", paymentTerms: PaymentTerms.CUSTOM, customPaymentTermsDays: 21 });
    });
});

describe("ShippingAddressSchema", () => {
    test("parses an upstream address and normalizes the phone number", () => {
        const address = ShippingAddressSchema.parse({
            ...upstreamInternals,
            id: "ship_1",
            customerId: "cust_1",
            street: "1 Main St",
            city: "Austin",
            state: "TX",
            postalCode: "78701",
            country: "US",
            phoneNumber: "15125550100",
            coordinates: { latitude: 30.2672, longitude: -97.7431 },
            isPrimary: true,
        });

        expect(address).toMatchObject({ phoneNumber: "+15125550100", isPrimary: true, coordinates: { latitude: 30.2672, longitude: -97.7431 } });
        expect(address).not.toHaveProperty("organizationId");
        expect(CreateShippingAddressSchema.parse({ customerId: "cust_1", street: "1 Main St", city: "Austin", state: "TX", postalCode: "78701", country: "US" }).isPrimary)
            .toBe(false);
    });

    test("create and update accept coordinates and reject out-of-range values", () => {
        const address = { customerId: "cust_1", street: "1 Main St", city: "Austin", state: "TX", postalCode: "78701", country: "US" };
        expect(CreateShippingAddressSchema.parse({ ...address, coordinates: { latitude: -90, longitude: 180 } }).coordinates)
            .toEqual({ latitude: -90, longitude: 180 });
        expect(CreateShippingAddressSchema.safeParse({ ...address, coordinates: { latitude: 90.1, longitude: 0 } }).success).toBe(false);
        expect(UpdateShippingAddressSchema.parse({ id: "ship_1", coordinates: null })).toEqual({ id: "ship_1", coordinates: null });
    });
});
