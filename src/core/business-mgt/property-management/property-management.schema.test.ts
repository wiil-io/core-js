import { describe, expect, test } from "vitest";
import {
    CatalogItemDraftState,
    ListingStatus,
    ListingType,
    PropertyInquiryStatus,
    PropertyInquiryType,
    PropertySubType,
    PropertyType,
} from "../../type-definitions";
import {
    CreatePropertyAddressSchema,
    CreatePropertyCategorySchema,
    CreatePropertySchema,
    PropertyAddressSchema,
    PropertySchema,
    UpdatePropertySchema,
} from "./property-config.schema";
import {
    CreatePropertyInquirySchema,
    PropertyInquirySchema,
    UpdatePropertyInquirySchema,
    UpdatePropertyInquiryStatusSchema,
} from "./property-inquiry.schema";

const upstreamInternals = {
    organizationId: "org_1",
    propertyRevisionId: "rev_1",
    translationKey: "property.key",
    createdBy: "user_1",
    updatedBy: "user_1",
    deletedAt: null,
    deletedBy: null,
    version: 2,
    createdAt: 1_760_000_000_000,
    updatedAt: 1_760_000_100_000,
};

describe("PropertySchema", () => {
    const upstreamProperty = {
        ...upstreamInternals,
        id: "prop_1",
        categoryId: "pcat_1",
        category: {
            ...upstreamInternals,
            id: "pcat_1",
            name: "Family Homes",
            propertyType: PropertyType.RESIDENTIAL,
            isDefault: false,
            draft: { revisionId: "rev_1", state: CatalogItemDraftState.UPDATED, content: { name: "Homes" } },
        },
        title: "3BR House",
        description: null,
        propertyType: PropertyType.RESIDENTIAL,
        propertySubType: PropertySubType.HOUSE,
        addressId: "paddr_1",
        address: {
            ...upstreamInternals,
            id: "paddr_1",
            street: "5 Elm St",
            city: "Austin",
            state: "TX",
            postalCode: null,
            country: "United States",
            isVerified: false,
            draft: null,
        },
        listingType: ListingType.SALE,
        listingStatus: ListingStatus.ACTIVE,
        salePrice: 450_000,
        draft: { revisionId: "rev_1", state: CatalogItemDraftState.CREATED },
    };

    test("parses an upstream record with a null description and nested drafts", () => {
        const property = PropertySchema.parse(upstreamProperty);

        expect(property.description).toBeNull();
        expect(property.draft).toEqual({ state: CatalogItemDraftState.CREATED });
        expect(property.category?.draft).toEqual({ state: CatalogItemDraftState.UPDATED });
        expect(property.address?.draft).toBeNull();
        for (const internal of ["organizationId", "propertyRevisionId", "translationKey", "version"]) {
            expect(property).not.toHaveProperty(internal);
            expect(property.category).not.toHaveProperty(internal);
        }
    });

    test("requests never carry the draft and accept a null description", () => {
        const created = CreatePropertySchema.parse({
            categoryId: "pcat_1",
            title: "Loft",
            description: null,
            propertyType: PropertyType.RESIDENTIAL,
            propertySubType: PropertySubType.APARTMENT,
            addressId: "paddr_1",
            listingType: ListingType.RENT,
            draft: { state: "CREATED" },
        });

        expect(created.description).toBeNull();
        expect(created).not.toHaveProperty("draft");
        expect(UpdatePropertySchema.parse({ id: "prop_1", description: null })).toEqual({ id: "prop_1", description: null });
        expect(CreatePropertyCategorySchema.parse({ name: "Lots", propertyType: PropertyType.LAND, draft: {} })).not.toHaveProperty("draft");
        expect(CreatePropertyAddressSchema.parse({ street: "5 Elm St", city: "Austin", state: "TX", country: "US", draft: {} })).not.toHaveProperty("draft");
    });

    test("parses a standalone upstream address", () => {
        expect(PropertyAddressSchema.parse({ ...upstreamInternals, id: "paddr_2", street: "1 A St", city: "Paris", state: "IDF", country: "FR" }))
            .toMatchObject({ isVerified: false, country: "FR" });
    });
});

describe("PropertyInquirySchema", () => {
    test("parses an upstream inquiry with a populated customer", () => {
        const inquiry = PropertyInquirySchema.parse({
            ...upstreamInternals,
            id: "inq_1",
            propertyId: "prop_1",
            customerId: "cust_1",
            customer: {
                id: "cust_1",
                organizationId: "org_1",
                firstname: "Ada",
                address: { street: "1 Main St", street2: null, city: "Austin", state: "TX", postalCode: "78701", country: "US" },
            },
            inquiryType: PropertyInquiryType.GENERAL,
            scheduledViewingDate: 1_760_200_000,
            followUpDate: null,
        });

        expect(inquiry.customer).toMatchObject({ id: "cust_1", firstname: "Ada", address: { street2: null } });
        expect(inquiry.customer).not.toHaveProperty("organizationId");
        expect(inquiry).toMatchObject({ source: "direct", status: PropertyInquiryStatus.NEW, scheduledViewingDate: 1_760_200_000 });
    });

    test("requests link the inquirer by customerId and leave omitted update fields untouched", () => {
        const created = CreatePropertyInquirySchema.parse({
            propertyId: "prop_1",
            customerId: "cust_1",
            inquiryType: PropertyInquiryType.OFFER,
            customer: { id: "cust_1" },
        });

        expect(created).not.toHaveProperty("customer");
        expect(created).toMatchObject({ source: "direct", status: PropertyInquiryStatus.NEW, viewingCompleted: false });
        expect(UpdatePropertyInquirySchema.parse({ id: "inq_1", followUpDate: 1_760_300_000 })).toEqual({ id: "inq_1", followUpDate: 1_760_300_000 });
        expect(UpdatePropertyInquiryStatusSchema.parse({ id: "inq_1", status: PropertyInquiryStatus.VIEWING_SCHEDULED, scheduledViewingDate: 1_760_200_000 }))
            .toEqual({ id: "inq_1", status: PropertyInquiryStatus.VIEWING_SCHEDULED, scheduledViewingDate: 1_760_200_000 });
    });
});
