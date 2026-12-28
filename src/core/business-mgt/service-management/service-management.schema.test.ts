import { describe, expect, test } from "vitest";
import {
    AppointmentStatus,
    BusinessIntegrationProvider,
    BusinessSupportServices,
    CalendarProvider,
    CatalogItemDraftState,
    PaymentStatus,
    PricingRuleAdjustmentType,
    ServiceProviderTimeOffStatus,
    ServiceProviderTimeOffType,
} from "../../type-definitions";
import {
    BusinessServiceConfigSchema,
    CreateBusinessServiceSchema,
    CreateServiceCategorySchema,
    ServiceAgeGroup,
    ServiceCategorySchema,
    ServiceSchedulingMode,
    UpdateBusinessServiceSchema,
    UpdateServiceCategorySchema,
} from "./business-service-config.schema";
import {
    AppointmentPricingSchema,
    CreateServiceAppointmentSchema,
    ServiceAppointmentSchema,
    UpdateServiceAppointmentSchema,
} from "./service-appointment.schema";
import {
    ServiceAppointmentCheckInMethod,
    ServiceAppointmentCheckInSchema,
    ServiceCheckInAttendance,
    ServiceCheckInSettingsSchema,
} from "./service-check-in.schema";
import { CatalogTransactionCreationOrigin } from "../../type-definitions/business-definitions";
import { CreateServicePersonSchema, ServicePersonSchema, UpdateServicePersonSchema } from "./service-person.schema";
import { CreateServiceProviderSchema, ServiceProviderSchema, UpdateServiceProviderSchema } from "./service-provider.schema";
import { ServiceProviderTimeOffSchema } from "./service-time-off.schema";
import {
    CreateServicePricingRuleSchema,
    ServicePricingRuleSchema,
    UpdateServicePricingRuleSchema,
} from "./service-pricing-rule.schema";
import { AppointmentFieldConfigSchema, CreateAppointmentFieldConfigSchema } from "./appointment-field-config.schema";

/** Fields upstream records carry that the public projection never exposes. */
const upstreamInternals = {
    organizationId: "org_1",
    createdBy: "user_1",
    updatedBy: "user_1",
    deletedAt: null,
    deletedBy: null,
    uniqueKey: "uk_1",
    version: 3,
    createdAt: 1_760_000_000_000,
    updatedAt: 1_760_000_100_000,
};

const integration = {
    businessIntegrationConfigurationId: "bic_1",
    businessIntegrationProvider: BusinessIntegrationProvider.SQUARE,
};

const draft = { revisionId: "rev_1", state: CatalogItemDraftState.UPDATED, content: { name: "Pending" } };

describe("service age labels", () => {
    test("a service is for all ages unless it says otherwise", () => {
        const service = CreateBusinessServiceSchema.parse({ name: "Group Class" });
        expect(service.ageGroup).toBe(ServiceAgeGroup.ALL);
        expect(service).not.toHaveProperty("minAge");
        expect(CreateBusinessServiceSchema.parse({ name: "Kids Class", ageGroup: "kids", minAge: 0, maxAge: 120 }))
            .toMatchObject({ ageGroup: ServiceAgeGroup.KIDS, minAge: 0, maxAge: 120 });
        for (const ages of [{ ageGroup: "teens" }, { ageGroup: null }, { minAge: -1 }, { maxAge: 121 }, { minAge: 4.5 }]) {
            expect(CreateBusinessServiceSchema.safeParse({ name: "Kids Class", ...ages }).success).toBe(false);
        }
    });

    test("an update leaves the ages alone and null clears a limit", () => {
        expect(UpdateBusinessServiceSchema.parse({ id: "svc_1", name: "Class" })).toEqual({ id: "svc_1", name: "Class" });
        expect(UpdateBusinessServiceSchema.parse({ id: "svc_1", ageGroup: "adults", minAge: null }))
            .toEqual({ id: "svc_1", ageGroup: ServiceAgeGroup.ADULTS, minAge: null });
    });
});

describe("ServiceCategorySchema", () => {
    test("parses an upstream record and exposes only the draft state", () => {
        const category = ServiceCategorySchema.parse({
            ...upstreamInternals,
            id: "cat_1",
            serviceRevisionId: "rev_1",
            translationKey: "service.category.hair",
            name: "Hair",
            description: null,
            imageUrl: null,
            channelMappings: [{ ...integration, externalCategoryId: "sq_cat_1" }],
            displayOrder: null,
            isActive: true,
            draft,
        });

        expect(category.draft).toEqual({ state: CatalogItemDraftState.UPDATED });
        expect(category.channelMappings).toEqual([{ ...integration, externalCategoryId: "sq_cat_1" }]);
        expect(category).not.toHaveProperty("organizationId");
        expect(category).not.toHaveProperty("serviceRevisionId");
        expect(category).not.toHaveProperty("translationKey");
    });

    test("requests never carry the draft or revision", () => {
        const created = CreateServiceCategorySchema.parse({ name: "Hair", draft: { state: "CREATED" }, serviceRevisionId: "rev_1" });
        expect(created).toEqual({ name: "Hair", isActive: true });
        expect(UpdateServiceCategorySchema.parse({ id: "cat_1", name: "Hair & Color" })).toEqual({ id: "cat_1", name: "Hair & Color" });
    });

    test("rejects legacy channelId mappings", () => {
        expect(ServiceCategorySchema.safeParse({ id: "cat_1", name: "Hair", channelMappings: [{ channelId: "yelp", externalCategoryId: "y_1" }] }).success)
            .toBe(false);
    });
});

describe("BusinessServiceConfigSchema", () => {
    const upstreamService = {
        ...upstreamInternals,
        id: "svc_1",
        serviceRevisionId: "rev_1",
        name: "Haircut",
        description: null,
        imageUrl: null,
        categoryId: "cat_1",
        bookingCode: null,
        duration: 45,
        bufferTime: 10,
        durationSegments: null,
        bufferBefore: 0,
        bufferAfter: 5,
        isBookable: true,
        allowsProcessingChairSwap: null,
        schedulingMode: ServiceSchedulingMode.RECURRING_TIMETABLE,
        serviceAvailability: null,
        maxConcurrentBookings: null,
        price: null,
        basePrice: 40,
        priceMode: null,
        gratuityMode: null,
        isActive: true,
        displayOrder: 2,
        channelMappings: [{ ...integration, externalServiceId: "sq_svc_1", externalCategoryId: null }],
        primaryServiceUserAccountId: null,
        requiredResources: [],
        bookingRules: null,
        depositStrategy: null,
        depositValue: null,
        lateCancelFeePercent: 0,
        noShowFeePercent: 0,
        requiredDatafieldConfig: null,
        metadata: { source: "import" },
        isPropertyInquiry: null,
        draft: { revisionId: "rev_1", state: CatalogItemDraftState.CREATED },
    };

    test("parses an upstream record with the new scheduling, pricing, and draft fields", () => {
        const service = BusinessServiceConfigSchema.parse(upstreamService);

        expect(service).toMatchObject({
            bufferTime: 10,
            schedulingMode: ServiceSchedulingMode.RECURRING_TIMETABLE,
            price: null,
            metadata: { source: "import" },
            isPropertyInquiry: null,
            draft: { state: CatalogItemDraftState.CREATED },
        });
        expect(service).not.toHaveProperty("serviceRevisionId");
        expect(service).not.toHaveProperty("organizationId");
        expect(service).not.toHaveProperty("version");
    });

    test("defaults a legacy record to flexible appointment scheduling", () => {
        const service = BusinessServiceConfigSchema.parse({ id: "svc_2", name: "Consult" });
        expect(service.schedulingMode).toBe(ServiceSchedulingMode.FLEXIBLE_APPOINTMENT);
        expect(service.bufferTime).toBe(0);
    });

    test("create accepts merchant fields and drops server-managed ones", () => {
        const created = CreateBusinessServiceSchema.parse({
            name: "Yoga Class",
            schedulingMode: ServiceSchedulingMode.SINGLE_EVENT,
            price: 25,
            bufferTime: 5,
            metadata: { level: "beginner" },
            channelMappings: [{ ...integration, externalServiceId: "sq_svc_2" }],
            isPropertyInquiry: true,
            draft: { state: "CREATED" },
        });

        expect(created).toMatchObject({ schedulingMode: ServiceSchedulingMode.SINGLE_EVENT, price: 25, bufferTime: 5 });
        expect(created).not.toHaveProperty("isPropertyInquiry");
        expect(created).not.toHaveProperty("draft");
    });

    test("update leaves omitted fields untouched", () => {
        expect(UpdateBusinessServiceSchema.parse({ id: "svc_1", price: null })).toEqual({ id: "svc_1", price: null });
    });

    test("parses tax rules and check-in settings, applying check-in defaults", () => {
        const service = BusinessServiceConfigSchema.parse({
            ...upstreamService,
            translationKey: "service.haircut",
            taxRuleIds: ["tax_1", "tax_2"],
            checkInSettings: { opensMinutesBefore: 15 },
        });

        expect(service.taxRuleIds).toEqual(["tax_1", "tax_2"]);
        expect(service.checkInSettings).toEqual({
            requireConfirmedBooking: false,
            opensMinutesBefore: 15,
            closesMinutesAfterEnd: 0,
            attendance: ServiceCheckInAttendance.BOOKING_REQUIRED,
        });
        expect(service).not.toHaveProperty("translationKey");
        expect(BusinessServiceConfigSchema.parse({ ...upstreamService, taxRuleIds: null, checkInSettings: null }))
            .toMatchObject({ taxRuleIds: null, checkInSettings: null });
    });

    test("requests accept tax rules and check-in settings", () => {
        const checkInSettings = {
            requireConfirmedBooking: true,
            opensMinutesBefore: 30,
            closesMinutesAfterEnd: 10,
            attendance: ServiceCheckInAttendance.OPEN,
        };
        expect(CreateBusinessServiceSchema.parse({ name: "Spin Class", taxRuleIds: ["tax_1"], checkInSettings }))
            .toMatchObject({ taxRuleIds: ["tax_1"], checkInSettings });
        expect(UpdateBusinessServiceSchema.parse({ id: "svc_1", taxRuleIds: null, checkInSettings: null }))
            .toEqual({ id: "svc_1", taxRuleIds: null, checkInSettings: null });
        expect(UpdateBusinessServiceSchema.parse({ id: "svc_1", checkInSettings }))
            .toEqual({ id: "svc_1", checkInSettings });
    });

    test("check-in windows are bounded to a day", () => {
        expect(ServiceCheckInSettingsSchema.safeParse({ opensMinutesBefore: 1441 }).success).toBe(false);
        expect(ServiceCheckInSettingsSchema.safeParse({ closesMinutesAfterEnd: -1 }).success).toBe(false);
        expect(ServiceCheckInSettingsSchema.safeParse({ attendance: "walk_in" }).success).toBe(false);
        expect(CreateBusinessServiceSchema.safeParse({ name: "Spin", checkInSettings: { opensMinutesBefore: 1.5 } }).success).toBe(false);
    });
});

describe("ServiceAppointmentSchema", () => {
    const venueAddress = { street: "12 River Rd", city: "Austin", state: "TX", postalCode: "78701", country: "US" };

    const upstreamAppointment = {
        ...upstreamInternals,
        id: "appt_1",
        creationOrigin: CatalogTransactionCreationOrigin.EXTERNAL,
        paymentLinkRequested: true,
        paymentScheduleSnapshot: null,
        businessServiceId: "svc_1",
        locationId: null,
        channelId: null,
        customerId: "cust_1",
        customerMembershipId: "6f1c2a7e-3b9d-4c2e-9a51-1d2f3e4a5b6c",
        startTime: 1_760_000_000.5,
        endTime: 1_760_003_600,
        duration: 60,
        totalPrice: 40,
        depositPaid: 0,
        paymentStatus: PaymentStatus.NOT_REQUIRED,
        status: AppointmentStatus.CONFIRMED,
        providerId: "org_1",
        serviceProviderId: null,
        slotIndex: null,
        scheduleEntryId: "entry_morning",
        occurrenceKey: "entry_morning:2026-10-10",
        assignedUserAccountId: null,
        calendarId: null,
        calendarEventId: null,
        calendarProvider: CalendarProvider.YANDEX,
        cancelReason: null,
        serviceConversationConfigId: null,
        externalRef: { ...integration, externalId: "ext_appt_1", url: null, syncedAt: null },
        metadata: { note: "window seat" },
    };

    test("parses an upstream record with timetable, membership, and payment fields", () => {
        const appointment = ServiceAppointmentSchema.parse(upstreamAppointment);

        expect(appointment).toMatchObject({
            customerMembershipId: upstreamAppointment.customerMembershipId,
            paymentStatus: PaymentStatus.NOT_REQUIRED,
            scheduleEntryId: "entry_morning",
            occurrenceKey: "entry_morning:2026-10-10",
            calendarProvider: CalendarProvider.YANDEX,
            metadata: { note: "window seat" },
        });
        expect(appointment.externalRef).toEqual({ ...integration, externalId: "ext_appt_1", url: null, syncedAt: null });
        expect(appointment).toMatchObject({ creationOrigin: CatalogTransactionCreationOrigin.EXTERNAL, paymentLinkRequested: true });
        expect(appointment).not.toHaveProperty("organizationId");
        expect(appointment).not.toHaveProperty("paymentScheduleSnapshot");
    });

    test("parses the read-only check-in, event venue and estimated pricing", () => {
        const checkIn = {
            checkedInAt: 1_760_000_100_000,
            checkedInBy: "ua_staff_1",
            method: ServiceAppointmentCheckInMethod.QR_PASS,
            accessEventId: "access_evt_1",
        };
        const appointment = ServiceAppointmentSchema.parse({
            ...upstreamAppointment,
            checkIn,
            eventVenue: { name: "Riverside Hall", address: venueAddress },
            pricing: { subtotal: 40, total: 43.2, isEstimate: true },
        });

        expect(appointment.checkIn).toEqual(checkIn);
        expect(appointment.eventVenue).toEqual({ name: "Riverside Hall", address: venueAddress });
        expect(appointment.pricing).toMatchObject({ subtotal: 40, total: 43.2, isEstimate: true, currency: "USD" });
        expect(ServiceAppointmentSchema.parse({ ...upstreamAppointment, checkIn: null }).checkIn).toBeNull();
        expect(ServiceAppointmentSchema.parse({ id: "appt_2", businessServiceId: "svc_1", customerId: "c", startTime: 1 }).paymentLinkRequested)
            .toBe(false);
    });

    test("rejects malformed check-ins, venues and creation origins", () => {
        expect(ServiceAppointmentCheckInSchema.safeParse({ checkedInAt: 1, checkedInBy: "ua_1", method: "door", accessEventId: null }).success)
            .toBe(false);
        expect(ServiceAppointmentCheckInSchema.safeParse({ checkedInAt: 1, checkedInBy: "ua_1", method: ServiceAppointmentCheckInMethod.STAFF }).success)
            .toBe(false);
        expect(ServiceAppointmentSchema.safeParse({ ...upstreamAppointment, eventVenue: { name: " ", address: venueAddress } }).success).toBe(false);
        expect(ServiceAppointmentSchema.safeParse({ ...upstreamAppointment, eventVenue: { name: "Hall", address: venueAddress, note: "x" } }).success)
            .toBe(false);
        expect(ServiceAppointmentSchema.safeParse({ ...upstreamAppointment, creationOrigin: { kind: "agent" } }).success).toBe(false);
    });

    test("appointment pricing is the order pricing plus the estimate flag", () => {
        expect(AppointmentPricingSchema.parse({ subtotal: 10, total: 10 })).not.toHaveProperty("isEstimate");
        expect(AppointmentPricingSchema.safeParse({ subtotal: 10, total: 10, isEstimate: "yes" }).success).toBe(false);
    });

    test("create never accepts the payment status or cancel reason", () => {
        const created = CreateServiceAppointmentSchema.parse({
            businessServiceId: "svc_1",
            customerId: "cust_1",
            startTime: 1_760_000_000,
            scheduleEntryId: "entry_morning",
            occurrenceKey: "entry_morning:2026-10-10",
            paymentStatus: PaymentStatus.PAID,
            cancelReason: "n/a",
            creationOrigin: CatalogTransactionCreationOrigin.WIIL,
            eventVenue: { name: "Riverside Hall", address: venueAddress },
            checkIn: { checkedInAt: 1, checkedInBy: "ua_1", method: ServiceAppointmentCheckInMethod.STAFF, accessEventId: null },
        });

        expect(created).not.toHaveProperty("paymentStatus");
        expect(created).not.toHaveProperty("cancelReason");
        for (const key of ["creationOrigin", "eventVenue", "checkIn"]) expect(created).not.toHaveProperty(key);
        expect(created).toMatchObject({
            depositPaid: 0,
            status: AppointmentStatus.PENDING,
            occurrenceKey: "entry_morning:2026-10-10",
            paymentLinkRequested: false,
        });
    });

    test("create accepts a payment link request", () => {
        expect(CreateServiceAppointmentSchema.parse({ businessServiceId: "svc_1", customerId: "c", startTime: 1, paymentLinkRequested: true }).paymentLinkRequested)
            .toBe(true);
    });

    test("update carries only the supplied fields", () => {
        expect(UpdateServiceAppointmentSchema.parse({ id: "appt_1", cancelReason: "Client request", status: AppointmentStatus.CANCELLED }))
            .toEqual({ id: "appt_1", cancelReason: "Client request", status: AppointmentStatus.CANCELLED });
    });

    test("update never carries the payment link request or read-only fields", () => {
        expect(UpdateServiceAppointmentSchema.parse({
            id: "appt_1",
            paymentLinkRequested: true,
            creationOrigin: CatalogTransactionCreationOrigin.WIIL,
            eventVenue: { name: "Riverside Hall", address: venueAddress },
            checkIn: null,
        })).toEqual({ id: "appt_1" });
        expect(UpdateServiceAppointmentSchema.shape).not.toHaveProperty("paymentLinkRequested");
    });
});

describe("service providers", () => {
    test("service person exposes catalog visibility and channel mappings", () => {
        const person = ServicePersonSchema.parse({
            ...upstreamInternals,
            id: "sp_1",
            name: "Alex",
            showInCatalog: null,
            channelMappings: [{ ...integration, externalServicePersonId: "sq_team_1" }],
        });

        expect(person).toMatchObject({ showInCatalog: null, bookableOnline: true, isActive: true });
        expect(person.channelMappings).toEqual([{ ...integration, externalServicePersonId: "sq_team_1" }]);
        expect(CreateServicePersonSchema.parse({ name: "Sam", showInCatalog: false }).showInCatalog).toBe(false);
        expect(UpdateServicePersonSchema.parse({ id: "sp_1", showInCatalog: true })).toEqual({ id: "sp_1", showInCatalog: true });
    });

    test("service person carries working hours with breaks", () => {
        const workingHours = {
            "1": { isOpen: true, startTime: "09:00", endTime: "17:00", breakTimes: [{ start: "12:00", end: "12:30" }] },
            "0": { isOpen: false, startTime: "00:00", endTime: "00:00" },
        };

        expect(ServicePersonSchema.parse({ ...upstreamInternals, id: "sp_1", name: "Alex", workingHours }).workingHours).toEqual(workingHours);
        expect(ServicePersonSchema.parse({ id: "sp_1", name: "Alex", workingHours: null }).workingHours).toBeNull();
        expect(ServicePersonSchema.parse({ id: "sp_1", name: "Alex", workingHours: {} }).workingHours).toEqual({});
        expect(CreateServicePersonSchema.parse({ name: "Sam", workingHours }).workingHours).toEqual(workingHours);
        expect(UpdateServicePersonSchema.parse({ id: "sp_1", workingHours: null })).toEqual({ id: "sp_1", workingHours: null });
        expect(ServicePersonSchema.safeParse({ id: "sp_1", name: "Alex", workingHours: { "7": workingHours["1"] } }).success).toBe(false);
        expect(CreateServicePersonSchema.safeParse({ name: "Sam", workingHours: { "1": { isOpen: true, startTime: "9am", endTime: "17:00" } } }).success)
            .toBe(false);
    });

    test("service provider overrides default to null and stay untouched on update", () => {
        expect(ServiceProviderSchema.parse({ ...upstreamInternals, id: "bind_1", serviceId: "svc_1", providerId: "sp_1" }))
            .toEqual({ id: "bind_1", createdAt: upstreamInternals.createdAt, updatedAt: upstreamInternals.updatedAt, serviceId: "svc_1", providerId: "sp_1", priceOverride: null, durationOverride: null, active: true });
        expect(CreateServiceProviderSchema.parse({ serviceId: "svc_1", providerId: "sp_1" })).toMatchObject({ priceOverride: null, durationOverride: null });
        expect(UpdateServiceProviderSchema.parse({ id: "bind_1", priceOverride: 55 })).toEqual({ id: "bind_1", priceOverride: 55 });
    });

    test("time off parses any upstream timestamp", () => {
        const timeOff = ServiceProviderTimeOffSchema.parse({
            ...upstreamInternals,
            id: "to_1",
            providerId: "sp_1",
            type: ServiceProviderTimeOffType.SPECIFIC,
            startDate: 1_760_000_000,
            endDate: 1_760_086_400,
            reason: null,
            status: ServiceProviderTimeOffStatus.APPROVED,
            recurrence: null,
        });
        expect(timeOff.status).toBe(ServiceProviderTimeOffStatus.APPROVED);
    });
});

describe("ServicePricingRuleSchema", () => {
    const action = { adjustmentType: PricingRuleAdjustmentType.PERCENTAGE, adjustmentValue: 10, currency: "USD" };

    test("parses null effective dates and exposes only the draft state", () => {
        const rule = ServicePricingRuleSchema.parse({
            ...upstreamInternals,
            id: "rule_1",
            serviceRevisionId: "rev_1",
            name: "Happy hour",
            action,
            effectiveFrom: null,
            effectiveTo: null,
            channelMappings: [{ ...integration, externalPricingRuleId: "sq_disc_1" }],
            draft: { revisionId: "rev_1", state: CatalogItemDraftState.DELETED },
        });

        expect(rule).toMatchObject({ effectiveFrom: null, effectiveTo: null, priority: 0, draft: { state: CatalogItemDraftState.DELETED } });
        expect(rule.channelMappings).toEqual([{ ...integration, externalPricingRuleId: "sq_disc_1" }]);
        expect(rule).not.toHaveProperty("serviceRevisionId");
    });

    test("effective dates are Unix seconds", () => {
        const rule = ServicePricingRuleSchema.parse({ id: "r", name: "x", action, effectiveFrom: 1_760_000_000, effectiveTo: 1_760_086_400 });
        expect(rule).toMatchObject({ effectiveFrom: 1_760_000_000, effectiveTo: 1_760_086_400 });
        expect(ServicePricingRuleSchema.shape.effectiveFrom.description).toContain("Unix seconds");
        expect(ServicePricingRuleSchema.shape.effectiveTo.description).toContain("Unix seconds");
    });

    test("rejects an end before the start only when both are set", () => {
        expect(ServicePricingRuleSchema.safeParse({ id: "r", name: "x", action, effectiveFrom: 2_000, effectiveTo: 1_000 }).success).toBe(false);
        expect(ServicePricingRuleSchema.safeParse({ id: "r", name: "x", action, effectiveFrom: 2_000, effectiveTo: null }).success).toBe(true);
    });

    test("requests accept null effective dates and never carry the draft", () => {
        const created = CreateServicePricingRuleSchema.parse({ name: "Weekend", action, effectiveTo: null, draft: { state: "CREATED" } });
        expect(created.effectiveTo).toBeNull();
        expect(created).not.toHaveProperty("draft");
        expect(UpdateServicePricingRuleSchema.parse({ id: "rule_1", priority: 1 })).toEqual({ id: "rule_1", priority: 1 });
    });
});

describe("AppointmentFieldConfigSchema", () => {
    test("parses reservation support services and channel mappings", () => {
        const config = AppointmentFieldConfigSchema.parse({
            ...upstreamInternals,
            id: "afc_1",
            supportService: BusinessSupportServices.RENTAL_RESERVATION_MANAGEMENT,
            channelMappings: [{ ...integration, externalFieldConfigId: "sq_form_1" }],
        });

        expect(config).toMatchObject({ fields: [], groups: [], supportService: BusinessSupportServices.RENTAL_RESERVATION_MANAGEMENT });
        expect(config.channelMappings).toEqual([{ ...integration, externalFieldConfigId: "sq_form_1" }]);
        expect(CreateAppointmentFieldConfigSchema.parse({ supportService: BusinessSupportServices.TABLE_RESERVATION_MANAGEMENT }).supportService)
            .toBe(BusinessSupportServices.TABLE_RESERVATION_MANAGEMENT);
    });
});
