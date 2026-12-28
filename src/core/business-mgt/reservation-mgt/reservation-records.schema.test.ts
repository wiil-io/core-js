import { describe, expect, test } from "vitest";
import {
    BusinessIntegrationProvider,
    CatalogTransactionCreationOrigin,
    DepositStatus,
    PaymentStatus,
    ReservationStatus,
} from "../../type-definitions";
import {
    CreateTableReservationSchema,
    TableReservationSchema,
    UpdateTableReservationSchema,
} from "./reservation-table.schema";
import {
    CreateRoomReservationSchema,
    RoomReservationSchema,
    UpdateRoomReservationSchema,
} from "./reservation-room.schema";
import {
    CreateRentalReservationSchema,
    RentalReservationSchema,
    RentalReservationStatus,
    UpdateRentalReservationSchema,
} from "./reservation-rental.schema";

const audit = {
    organizationId: "org_1",
    creationOrigin: CatalogTransactionCreationOrigin.WIIL,
    serviceConversationConfigId: "conv_1",
    createdBy: "user_1",
    updatedBy: "user_1",
    deletedAt: null,
    deletedBy: null,
    version: 2,
    createdAt: 1_760_000_000,
    updatedAt: 1_760_000_100,
};

const externalRef = {
    businessIntegrationConfigurationId: "bic_1",
    businessIntegrationProvider: BusinessIntegrationProvider.OPENTABLE,
    externalId: "ot_123",
    url: "https://opentable.example/r/123",
    syncedAt: 1_760_000_050,
};

const pricing = {
    subtotal: 40,
    appliedPricingRules: [],
    totalPricingAdjustmentAmount: 0,
    appliedDiscounts: [],
    totalDiscountAmount: 0,
    appliedTaxes: [],
    totalTaxAmount: 3.2,
    tax: 3.2,
    tip: 0,
    shippingAmount: 0,
    discount: 0,
    total: 43.2,
    currency: "USD",
};

const internalFields = ["organizationId", "serviceConversationConfigId", "createdBy", "updatedBy", "deletedAt", "deletedBy", "version"];

describe("TableReservationSchema", () => {
    test("parses an upstream waitlisted walk-in party with pricing and a seated tab", () => {
        const reservation = TableReservationSchema.parse({
            ...audit,
            id: "tr_1",
            resourceId: "res_table",
            customerId: "cust_1",
            personsNumber: 3,
            partyName: "Rivera",
            time: 1_760_010_000,
            duration: 90,
            pricing,
            paymentStatus: PaymentStatus.NOT_REQUIRED,
            status: ReservationStatus.WAITLISTED,
            isVip: false,
            externalRef,
            metadata: null,
            seatedTabId: null,
        });

        expect(reservation.status).toBe(ReservationStatus.WAITLISTED);
        expect(reservation.paymentStatus).toBe(PaymentStatus.NOT_REQUIRED);
        expect(reservation.partyName).toBe("Rivera");
        expect(reservation.externalRef).toEqual(externalRef);
        expect(reservation.pricing?.total).toBe(43.2);
        for (const internal of internalFields) expect(reservation).not.toHaveProperty(internal);
    });

    test.each([ReservationStatus.ARRIVED, ReservationStatus.SEATED, ReservationStatus.FINISHING])("accepts the %s status", (status) => {
        expect(TableReservationSchema.parse({
            id: "tr_1", resourceId: "res", customerId: "c", personsNumber: 2, time: 1, duration: 60, status,
        }).status).toBe(status);
    });

    test("defaults payment status on records stored before payment tracking", () => {
        expect(TableReservationSchema.parse({
            id: "tr_1", resourceId: "res", customerId: "c", personsNumber: 2, time: 1, duration: 60,
        }).paymentStatus).toBe(PaymentStatus.PENDING);
    });

    test("create omits server-managed fields and validates the party name", () => {
        const create = CreateTableReservationSchema.parse({
            resourceId: "res_table",
            customerId: "cust_1",
            personsNumber: 2,
            partyName: "  Chen  ",
            time: 1_760_010_000,
            duration: 60,
            paymentStatus: PaymentStatus.PAID,
            seatedTabId: "tab_1",
            metadata: { source: "kiosk" },
        });
        expect(create.partyName).toBe("Chen");
        expect(create).not.toHaveProperty("paymentStatus");
        expect(create).not.toHaveProperty("seatedTabId");
        expect(CreateTableReservationSchema.safeParse({
            resourceId: "r", customerId: "c", personsNumber: 2, partyName: "x".repeat(121), time: 1, duration: 60,
        }).success).toBe(false);
    });

    test("update applies no defaults", () => {
        expect(UpdateTableReservationSchema.parse({ id: "tr_1", partyName: "Kim" })).toEqual({ id: "tr_1", partyName: "Kim" });
    });

    test("exposes creation origin and defaults the payment link request and seated tab", () => {
        const minimal = { id: "tr_1", resourceId: "res", customerId: "c", personsNumber: 2, time: 1, duration: 60 };
        const reservation = TableReservationSchema.parse({ ...minimal, creationOrigin: CatalogTransactionCreationOrigin.EXTERNAL });
        expect(reservation.creationOrigin).toBe(CatalogTransactionCreationOrigin.EXTERNAL);
        expect(reservation.paymentLinkRequested).toBe(false);
        expect(reservation.seatedTabId).toBeNull();
        expect(TableReservationSchema.parse(minimal)).not.toHaveProperty("creationOrigin");
        expect(TableReservationSchema.safeParse({ ...minimal, creationOrigin: "api" }).success).toBe(false);
    });

    test("payment link request is accepted on create only and creation origin is read-only", () => {
        const payload = { resourceId: "r", customerId: "c", personsNumber: 2, time: 1, duration: 60 };
        expect(CreateTableReservationSchema.parse(payload).paymentLinkRequested).toBe(false);
        const create = CreateTableReservationSchema.parse({
            ...payload,
            paymentLinkRequested: true,
            creationOrigin: CatalogTransactionCreationOrigin.WIIL,
        });
        expect(create.paymentLinkRequested).toBe(true);
        expect(create).not.toHaveProperty("creationOrigin");

        expect(UpdateTableReservationSchema.parse({
            id: "tr_1",
            paymentLinkRequested: true,
            creationOrigin: CatalogTransactionCreationOrigin.WIIL,
            seatedTabId: "tab_1",
        })).toEqual({ id: "tr_1" });
    });
});

describe("RoomReservationSchema", () => {
    const room = {
        ...audit,
        id: "rr_1",
        resourceId: "res_king",
        primaryGuestId: "cust_2",
        personsNumber: 2,
        checkIn: 1_760_100_000,
        checkOut: 1_760_272_800,
        nights: 2,
        status: ReservationStatus.CONFIRMED,
        ratePerNight: [{ date: "2026-10-12", amount: 220 }, { date: "2026-10-13", amount: 240 }],
        totalWithTax: 501.4,
        deposit: 100,
        pricing,
        paymentStatus: PaymentStatus.PARTIAL,
        externalRef,
        metadata: { roomPreference: "high floor" },
    };

    test("parses an upstream room reservation with pricing and metadata", () => {
        const reservation = RoomReservationSchema.parse(room);
        expect(reservation.paymentStatus).toBe(PaymentStatus.PARTIAL);
        expect(reservation.metadata).toEqual({ roomPreference: "high floor" });
        for (const internal of internalFields) expect(reservation).not.toHaveProperty(internal);
    });

    test("payment status is not nullable and defaults to pending", () => {
        expect(RoomReservationSchema.safeParse({ ...room, paymentStatus: null }).success).toBe(false);
        const { paymentStatus: _status, ...withoutStatus } = room;
        expect(RoomReservationSchema.parse(withoutStatus).paymentStatus).toBe(PaymentStatus.PENDING);
    });

    test("exposes the server-owned creation origin and amount paid", () => {
        const reservation = RoomReservationSchema.parse({ ...room, amountPaid: 100 });
        expect(reservation.creationOrigin).toBe(CatalogTransactionCreationOrigin.WIIL);
        expect(reservation.amountPaid).toBe(100);
        expect(reservation.paymentLinkRequested).toBe(false);
        expect(RoomReservationSchema.parse({ ...room, amountPaid: null }).amountPaid).toBeNull();
        expect(RoomReservationSchema.safeParse({ ...room, amountPaid: -1 }).success).toBe(false);
    });

    test("create omits server-managed fields, accepts a payment link request, and requires checkOut after checkIn", () => {
        const { id: _id, organizationId: _org, ...payload } = room;
        const create = CreateRoomReservationSchema.parse({ ...payload, amountPaid: 100, paymentLinkRequested: true });
        expect(create).not.toHaveProperty("paymentStatus");
        expect(create).not.toHaveProperty("creationOrigin");
        expect(create).not.toHaveProperty("amountPaid");
        expect(create.paymentLinkRequested).toBe(true);
        expect(CreateRoomReservationSchema.safeParse({ ...payload, checkOut: payload.checkIn }).success).toBe(false);
    });

    test("update applies no defaults and accepts no read-only or create-only fields", () => {
        expect(UpdateRoomReservationSchema.parse({ id: "rr_1", notes: "Late arrival" })).toEqual({ id: "rr_1", notes: "Late arrival" });
        expect(UpdateRoomReservationSchema.parse({
            id: "rr_1",
            paymentLinkRequested: true,
            amountPaid: 50,
            creationOrigin: CatalogTransactionCreationOrigin.WIIL,
            paymentStatus: PaymentStatus.PAID,
        })).toEqual({ id: "rr_1" });
    });

    test("only update takes the staff price choice, and null removes the discount", () => {
        expect(UpdateRoomReservationSchema.parse({ id: "rr_1", nightlyRate: 0, discountRuleId: null }))
            .toEqual({ id: "rr_1", nightlyRate: 0, discountRuleId: null });
        expect(UpdateRoomReservationSchema.safeParse({ id: "rr_1", nightlyRate: -1 }).success).toBe(false);
        expect(UpdateRoomReservationSchema.safeParse({ id: "rr_1", discountRuleId: " " }).success).toBe(false);

        const choice = { nightlyRate: 180, discountRuleId: "disc_1" };
        const { id: _id, organizationId: _org, ...payload } = room;
        for (const parsed of [CreateRoomReservationSchema.parse({ ...payload, ...choice }), RoomReservationSchema.parse({ ...room, ...choice })]) {
            expect(parsed).not.toHaveProperty("nightlyRate");
            expect(parsed).not.toHaveProperty("discountRuleId");
        }
    });
});

describe("RentalReservationSchema", () => {
    const startAt = 1_760_200_000;
    const fixedSnapshot = { kind: "fixed", optionId: "half_day", optionName: "Half Day", durationMinutes: 240, rentalCharge: 45 };
    const rental = {
        ...audit,
        id: "rent_1",
        customerId: "cust_3",
        resourceId: "res_ebike",
        startAt,
        endAt: startAt + 240 * 60,
        pricingOptionId: "half_day",
        pricingSnapshot: fixedSnapshot,
        status: RentalReservationStatus.UPCOMING,
        payment: { rentalCharge: 45, securityDeposit: 100, depositStatus: DepositStatus.PENDING },
        pricing,
        paymentStatus: PaymentStatus.PENDING,
        checklistCompletions: [],
        externalRef,
        metadata: null,
    };

    test("parses an upstream fixed-option rental and drops the deprecated tierId", () => {
        const reservation = RentalReservationSchema.parse({ ...rental, tierId: null });
        expect(reservation.pricingSnapshot).toEqual(fixedSnapshot);
        expect(reservation).not.toHaveProperty("tierId");
        for (const internal of internalFields) expect(reservation).not.toHaveProperty(internal);
    });

    test("parses an hourly rental and a legacy rental without a snapshot", () => {
        const hourly = RentalReservationSchema.parse({
            ...rental,
            pricingOptionId: null,
            endAt: startAt + 90 * 60,
            pricingSnapshot: { kind: "hourly", durationMinutes: 90, pricePerHour: 20, quantityHours: 1.5, rentalCharge: 30 },
        });
        expect(hourly.pricingSnapshot?.kind).toBe("hourly");

        const legacy = RentalReservationSchema.parse({ ...rental, pricingOptionId: undefined, pricingSnapshot: undefined, tierId: "tier_half_day" });
        expect(legacy.pricingSnapshot).toBeUndefined();
    });

    test("rejects a snapshot whose duration does not match the booked period", () => {
        expect(RentalReservationSchema.safeParse({ ...rental, endAt: startAt + 120 * 60 }).success).toBe(false);
    });

    test("create requires a pricing snapshot consistent with the period and option", () => {
        const { id: _id, organizationId: _org, paymentStatus: _status, ...payload } = rental;
        const create = CreateRentalReservationSchema.parse({ ...payload, paymentStatus: PaymentStatus.PAID });
        expect(create).not.toHaveProperty("paymentStatus");
        expect(create.pricingSnapshot).toEqual(fixedSnapshot);

        expect(CreateRentalReservationSchema.safeParse({ ...payload, pricingSnapshot: undefined }).success).toBe(false);
        expect(CreateRentalReservationSchema.safeParse({ ...payload, pricingOptionId: "full_day" }).success).toBe(false);
        expect(CreateRentalReservationSchema.safeParse({ ...payload, endAt: startAt + 60 }).success).toBe(false);
    });

    test("update applies no defaults", () => {
        expect(UpdateRentalReservationSchema.parse({ id: "rent_1", notes: "Child seat" })).toEqual({ id: "rent_1", notes: "Child seat" });
    });

    test("exposes the server-owned creation origin and amount paid and drops internal booking snapshots", () => {
        const reservation = RentalReservationSchema.parse({
            ...rental,
            amountPaid: 45,
            paymentLinkRequested: true,
            lateFeePolicySnapshot: { enabled: true, graceMinutes: 15, amountMinor: 2500, currency: "USD" },
            paymentScheduleSnapshot: null,
        });
        expect(reservation.creationOrigin).toBe(CatalogTransactionCreationOrigin.WIIL);
        expect(reservation.amountPaid).toBe(45);
        expect(reservation.paymentLinkRequested).toBe(true);
        expect(reservation).not.toHaveProperty("lateFeePolicySnapshot");
        expect(reservation).not.toHaveProperty("paymentScheduleSnapshot");
    });

    test("payment link request is accepted on create only", () => {
        const { id: _id, organizationId: _org, paymentStatus: _status, creationOrigin: _origin, ...payload } = rental;
        expect(CreateRentalReservationSchema.parse(payload).paymentLinkRequested).toBe(false);
        const create = CreateRentalReservationSchema.parse({
            ...payload,
            paymentLinkRequested: true,
            amountPaid: 10,
            creationOrigin: CatalogTransactionCreationOrigin.EXTERNAL,
        });
        expect(create.paymentLinkRequested).toBe(true);
        expect(create).not.toHaveProperty("amountPaid");
        expect(create).not.toHaveProperty("creationOrigin");

        expect(UpdateRentalReservationSchema.parse({
            id: "rent_1",
            paymentLinkRequested: true,
            amountPaid: 10,
            creationOrigin: CatalogTransactionCreationOrigin.WIIL,
        })).toEqual({ id: "rent_1" });
    });
});
