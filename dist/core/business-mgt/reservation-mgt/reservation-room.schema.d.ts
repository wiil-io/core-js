import { z } from "zod";
import { PaymentStatus, ReservationStatus } from "../../type-definitions";
/**
 * @fileoverview Room reservation schema definitions.
 * @module business-mgt/reservation-mgt/room-reservation
 */
/**
 * Room rate per night schema.
 * Captures the nightly rate snapshot for a room reservation.
 *
 * @typedef {Object} RoomRatePerNight
 * @property {string} date - Business-local rate date in YYYY-MM-DD format
 * @property {number} amount - Nightly rate amount for the date
 */
export declare const RoomRatePerNightSchema: z.ZodObject<{
    date: z.ZodString;
    amount: z.ZodNumber;
}, z.core.$strip>;
/**
 * Room stay price choice schema.
 * What staff set on the price of a booked stay. Never stored: the stay is priced from it.
 *
 * @typedef {Object} RoomStayPriceChoice
 * @property {number} [nightlyRate] - Rate each night of the stay costs, before discount and tax
 * @property {string|null} [discountRuleId] - Discount rule applied to the stay; null for no discount
 */
export declare const RoomStayPriceChoiceSchema: z.ZodObject<{
    nightlyRate: z.ZodOptional<z.ZodNumber>;
    discountRuleId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
/**
 * Room reservation schema.
 * Represents a lodging reservation with check-in/check-out dates and nightly pricing.
 *
 * @typedef {Object} RoomReservation
 * @property {CatalogTransactionCreationOrigin} [creationOrigin] - Where the reservation was created (read-only)
 * @property {boolean} paymentLinkRequested - Whether the guest is sent a payment link when the reservation is created
 * @property {string} [locationId] - Business location where the room reservation is booked
 * @property {string} [channelId] - Channel that created or owns the booking
 * @property {string} resourceId - Room resource or category being reserved
 * @property {string} primaryGuestId - Primary guest or customer who owns the stay
 * @property {number} personsNumber - Number of guests in the party
 * @property {number} checkIn - Check-in timestamp
 * @property {number} checkOut - Check-out timestamp
 * @property {number} nights - Number of nights in the stay
 * @property {ReservationStatus} status - Current room reservation status
 * @property {string} [source] - Source or channel label for the reservation
 * @property {RoomRatePerNight[]} ratePerNight - Nightly pricing breakdown
 * @property {number} totalWithTax - Total reservation amount including tax
 * @property {number} deposit - Deposit amount collected or required
 * @property {OrderPricing} [pricing] - Payable pricing captured for the reservation
 * @property {PaymentStatus} paymentStatus - Payment state for the stay (read-only)
 * @property {number|null} [amountPaid] - Amount payment processing has applied toward the stay (read-only)
 * @property {string} [notes] - Internal staff notes
 * @property {ExternalRef} [externalRef] - External platform reference
 * @property {Object} [metadata] - Additional reservation metadata
 */
export declare const RoomReservationSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    creationOrigin: z.ZodOptional<z.ZodEnum<typeof import("../../type-definitions").CatalogTransactionCreationOrigin>>;
    paymentLinkRequested: z.ZodDefault<z.ZodBoolean>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    channelId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    resourceId: z.ZodString;
    primaryGuestId: z.ZodString;
    personsNumber: z.ZodNumber;
    checkIn: z.ZodNumber;
    checkOut: z.ZodNumber;
    nights: z.ZodNumber;
    status: z.ZodDefault<z.ZodEnum<typeof ReservationStatus>>;
    source: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    ratePerNight: z.ZodDefault<z.ZodArray<z.ZodObject<{
        date: z.ZodString;
        amount: z.ZodNumber;
    }, z.core.$strip>>>;
    totalWithTax: z.ZodNumber;
    deposit: z.ZodDefault<z.ZodNumber>;
    pricing: z.ZodOptional<z.ZodObject<{
        subtotalBeforeTax: z.ZodOptional<z.ZodNumber>;
        subtotal: z.ZodNumber;
        appliedPricingRules: z.ZodDefault<z.ZodArray<z.ZodObject<{
            pricingRuleId: z.ZodOptional<z.ZodString>;
            discountRuleId: z.ZodOptional<z.ZodString>;
            code: z.ZodOptional<z.ZodString>;
            externalPricingRuleId: z.ZodOptional<z.ZodString>;
            name: z.ZodString;
            applyLevel: z.ZodDefault<z.ZodEnum<typeof import("../../type-definitions").PricingRuleApplyLevel>>;
            adjustmentType: z.ZodEnum<typeof import("../../type-definitions").PricingRuleAdjustmentType>;
            adjustmentValue: z.ZodNumber;
            baseAmount: z.ZodNumber;
            adjustedAmount: z.ZodNumber;
            deltaAmount: z.ZodNumber;
            appliedAt: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>>;
        totalPricingAdjustmentAmount: z.ZodDefault<z.ZodNumber>;
        subtotalAfterPricingRules: z.ZodOptional<z.ZodNumber>;
        appliedDiscounts: z.ZodDefault<z.ZodArray<z.ZodObject<{
            discountRuleId: z.ZodOptional<z.ZodString>;
            customerGroupId: z.ZodOptional<z.ZodString>;
            externalDiscountId: z.ZodOptional<z.ZodString>;
            name: z.ZodString;
            code: z.ZodOptional<z.ZodString>;
            scope: z.ZodDefault<z.ZodEnum<typeof import("../../type-definitions").DiscountScope>>;
            type: z.ZodEnum<typeof import("../../type-definitions").DiscountType>;
            value: z.ZodNumber;
            discountableAmount: z.ZodNumber;
            discountAmount: z.ZodNumber;
            lineIndex: z.ZodOptional<z.ZodNumber>;
            quantity: z.ZodOptional<z.ZodNumber>;
            productId: z.ZodOptional<z.ZodString>;
            menuItemId: z.ZodOptional<z.ZodString>;
            variantId: z.ZodOptional<z.ZodString>;
            isStacked: z.ZodDefault<z.ZodBoolean>;
        }, z.core.$strip>>>;
        totalDiscountAmount: z.ZodDefault<z.ZodNumber>;
        subtotalAfterDiscount: z.ZodOptional<z.ZodNumber>;
        appliedTaxes: z.ZodDefault<z.ZodArray<z.ZodObject<{
            taxRuleId: z.ZodOptional<z.ZodString>;
            externalTaxId: z.ZodOptional<z.ZodString>;
            productId: z.ZodOptional<z.ZodString>;
            menuItemId: z.ZodOptional<z.ZodString>;
            businessServiceId: z.ZodOptional<z.ZodString>;
            resourceId: z.ZodOptional<z.ZodString>;
            membershipPlanId: z.ZodOptional<z.ZodString>;
            variantId: z.ZodOptional<z.ZodString>;
            name: z.ZodString;
            scope: z.ZodDefault<z.ZodEnum<typeof import("../../type-definitions").TaxScope>>;
            rateType: z.ZodEnum<typeof import("../../type-definitions").TaxRateType>;
            rateValue: z.ZodNumber;
            taxableAmount: z.ZodNumber;
            taxAmount: z.ZodNumber;
            isInclusive: z.ZodDefault<z.ZodBoolean>;
        }, z.core.$strip>>>;
        totalTaxAmount: z.ZodDefault<z.ZodNumber>;
        tax: z.ZodDefault<z.ZodNumber>;
        tip: z.ZodDefault<z.ZodNumber>;
        shippingAmount: z.ZodDefault<z.ZodNumber>;
        discount: z.ZodDefault<z.ZodNumber>;
        subtotalAfterTax: z.ZodOptional<z.ZodNumber>;
        total: z.ZodNumber;
        currency: z.ZodDefault<z.ZodString>;
    }, z.core.$strip>>;
    paymentStatus: z.ZodDefault<z.ZodEnum<typeof PaymentStatus>>;
    amountPaid: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    notes: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    externalRef: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalId: z.ZodString;
        url: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
        syncedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
}, z.core.$strip>;
/**
 * Schema for creating a new room reservation.
 * Omits auto-generated and server-managed fields (creation origin, payment status, amount paid).
 */
export declare const CreateRoomReservationSchema: z.ZodObject<{
    nights: z.ZodNumber;
    status: z.ZodDefault<z.ZodEnum<typeof ReservationStatus>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    source: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    resourceId: z.ZodString;
    notes: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    channelId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    paymentLinkRequested: z.ZodDefault<z.ZodBoolean>;
    pricing: z.ZodOptional<z.ZodObject<{
        subtotalBeforeTax: z.ZodOptional<z.ZodNumber>;
        subtotal: z.ZodNumber;
        appliedPricingRules: z.ZodDefault<z.ZodArray<z.ZodObject<{
            pricingRuleId: z.ZodOptional<z.ZodString>;
            discountRuleId: z.ZodOptional<z.ZodString>;
            code: z.ZodOptional<z.ZodString>;
            externalPricingRuleId: z.ZodOptional<z.ZodString>;
            name: z.ZodString;
            applyLevel: z.ZodDefault<z.ZodEnum<typeof import("../../type-definitions").PricingRuleApplyLevel>>;
            adjustmentType: z.ZodEnum<typeof import("../../type-definitions").PricingRuleAdjustmentType>;
            adjustmentValue: z.ZodNumber;
            baseAmount: z.ZodNumber;
            adjustedAmount: z.ZodNumber;
            deltaAmount: z.ZodNumber;
            appliedAt: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>>;
        totalPricingAdjustmentAmount: z.ZodDefault<z.ZodNumber>;
        subtotalAfterPricingRules: z.ZodOptional<z.ZodNumber>;
        appliedDiscounts: z.ZodDefault<z.ZodArray<z.ZodObject<{
            discountRuleId: z.ZodOptional<z.ZodString>;
            customerGroupId: z.ZodOptional<z.ZodString>;
            externalDiscountId: z.ZodOptional<z.ZodString>;
            name: z.ZodString;
            code: z.ZodOptional<z.ZodString>;
            scope: z.ZodDefault<z.ZodEnum<typeof import("../../type-definitions").DiscountScope>>;
            type: z.ZodEnum<typeof import("../../type-definitions").DiscountType>;
            value: z.ZodNumber;
            discountableAmount: z.ZodNumber;
            discountAmount: z.ZodNumber;
            lineIndex: z.ZodOptional<z.ZodNumber>;
            quantity: z.ZodOptional<z.ZodNumber>;
            productId: z.ZodOptional<z.ZodString>;
            menuItemId: z.ZodOptional<z.ZodString>;
            variantId: z.ZodOptional<z.ZodString>;
            isStacked: z.ZodDefault<z.ZodBoolean>;
        }, z.core.$strip>>>;
        totalDiscountAmount: z.ZodDefault<z.ZodNumber>;
        subtotalAfterDiscount: z.ZodOptional<z.ZodNumber>;
        appliedTaxes: z.ZodDefault<z.ZodArray<z.ZodObject<{
            taxRuleId: z.ZodOptional<z.ZodString>;
            externalTaxId: z.ZodOptional<z.ZodString>;
            productId: z.ZodOptional<z.ZodString>;
            menuItemId: z.ZodOptional<z.ZodString>;
            businessServiceId: z.ZodOptional<z.ZodString>;
            resourceId: z.ZodOptional<z.ZodString>;
            membershipPlanId: z.ZodOptional<z.ZodString>;
            variantId: z.ZodOptional<z.ZodString>;
            name: z.ZodString;
            scope: z.ZodDefault<z.ZodEnum<typeof import("../../type-definitions").TaxScope>>;
            rateType: z.ZodEnum<typeof import("../../type-definitions").TaxRateType>;
            rateValue: z.ZodNumber;
            taxableAmount: z.ZodNumber;
            taxAmount: z.ZodNumber;
            isInclusive: z.ZodDefault<z.ZodBoolean>;
        }, z.core.$strip>>>;
        totalTaxAmount: z.ZodDefault<z.ZodNumber>;
        tax: z.ZodDefault<z.ZodNumber>;
        tip: z.ZodDefault<z.ZodNumber>;
        shippingAmount: z.ZodDefault<z.ZodNumber>;
        discount: z.ZodDefault<z.ZodNumber>;
        subtotalAfterTax: z.ZodOptional<z.ZodNumber>;
        total: z.ZodNumber;
        currency: z.ZodDefault<z.ZodString>;
    }, z.core.$strip>>;
    externalRef: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalId: z.ZodString;
        url: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
        syncedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>;
    personsNumber: z.ZodNumber;
    checkOut: z.ZodNumber;
    primaryGuestId: z.ZodString;
    checkIn: z.ZodNumber;
    ratePerNight: z.ZodDefault<z.ZodArray<z.ZodObject<{
        date: z.ZodString;
        amount: z.ZodNumber;
    }, z.core.$strip>>>;
    totalWithTax: z.ZodNumber;
    deposit: z.ZodDefault<z.ZodNumber>;
}, z.core.$strip>;
/**
 * Schema for updating an existing room reservation.
 * All fields optional except id; omitted fields are left unchanged.
 * A payment link is requested only when the reservation is created, so paymentLinkRequested is not accepted.
 * nightlyRate and discountRuleId set the price of the booked stay and are not returned as fields; the
 * reservation's ratePerNight and pricing carry the result. The API refuses them once the stay has a payment,
 * where an external system manages room prices, and for a discount the stay does not qualify for.
 */
export declare const UpdateRoomReservationSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    nights: z.ZodOptional<z.ZodNumber>;
    status: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof ReservationStatus>>>;
    metadata: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>>;
    source: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    locationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    resourceId: z.ZodOptional<z.ZodString>;
    notes: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    channelId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    pricing: z.ZodOptional<z.ZodOptional<z.ZodObject<{
        subtotalBeforeTax: z.ZodOptional<z.ZodNumber>;
        subtotal: z.ZodNumber;
        appliedPricingRules: z.ZodDefault<z.ZodArray<z.ZodObject<{
            pricingRuleId: z.ZodOptional<z.ZodString>;
            discountRuleId: z.ZodOptional<z.ZodString>;
            code: z.ZodOptional<z.ZodString>;
            externalPricingRuleId: z.ZodOptional<z.ZodString>;
            name: z.ZodString;
            applyLevel: z.ZodDefault<z.ZodEnum<typeof import("../../type-definitions").PricingRuleApplyLevel>>;
            adjustmentType: z.ZodEnum<typeof import("../../type-definitions").PricingRuleAdjustmentType>;
            adjustmentValue: z.ZodNumber;
            baseAmount: z.ZodNumber;
            adjustedAmount: z.ZodNumber;
            deltaAmount: z.ZodNumber;
            appliedAt: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>>;
        totalPricingAdjustmentAmount: z.ZodDefault<z.ZodNumber>;
        subtotalAfterPricingRules: z.ZodOptional<z.ZodNumber>;
        appliedDiscounts: z.ZodDefault<z.ZodArray<z.ZodObject<{
            discountRuleId: z.ZodOptional<z.ZodString>;
            customerGroupId: z.ZodOptional<z.ZodString>;
            externalDiscountId: z.ZodOptional<z.ZodString>;
            name: z.ZodString;
            code: z.ZodOptional<z.ZodString>;
            scope: z.ZodDefault<z.ZodEnum<typeof import("../../type-definitions").DiscountScope>>;
            type: z.ZodEnum<typeof import("../../type-definitions").DiscountType>;
            value: z.ZodNumber;
            discountableAmount: z.ZodNumber;
            discountAmount: z.ZodNumber;
            lineIndex: z.ZodOptional<z.ZodNumber>;
            quantity: z.ZodOptional<z.ZodNumber>;
            productId: z.ZodOptional<z.ZodString>;
            menuItemId: z.ZodOptional<z.ZodString>;
            variantId: z.ZodOptional<z.ZodString>;
            isStacked: z.ZodDefault<z.ZodBoolean>;
        }, z.core.$strip>>>;
        totalDiscountAmount: z.ZodDefault<z.ZodNumber>;
        subtotalAfterDiscount: z.ZodOptional<z.ZodNumber>;
        appliedTaxes: z.ZodDefault<z.ZodArray<z.ZodObject<{
            taxRuleId: z.ZodOptional<z.ZodString>;
            externalTaxId: z.ZodOptional<z.ZodString>;
            productId: z.ZodOptional<z.ZodString>;
            menuItemId: z.ZodOptional<z.ZodString>;
            businessServiceId: z.ZodOptional<z.ZodString>;
            resourceId: z.ZodOptional<z.ZodString>;
            membershipPlanId: z.ZodOptional<z.ZodString>;
            variantId: z.ZodOptional<z.ZodString>;
            name: z.ZodString;
            scope: z.ZodDefault<z.ZodEnum<typeof import("../../type-definitions").TaxScope>>;
            rateType: z.ZodEnum<typeof import("../../type-definitions").TaxRateType>;
            rateValue: z.ZodNumber;
            taxableAmount: z.ZodNumber;
            taxAmount: z.ZodNumber;
            isInclusive: z.ZodDefault<z.ZodBoolean>;
        }, z.core.$strip>>>;
        totalTaxAmount: z.ZodDefault<z.ZodNumber>;
        tax: z.ZodDefault<z.ZodNumber>;
        tip: z.ZodDefault<z.ZodNumber>;
        shippingAmount: z.ZodDefault<z.ZodNumber>;
        discount: z.ZodDefault<z.ZodNumber>;
        subtotalAfterTax: z.ZodOptional<z.ZodNumber>;
        total: z.ZodNumber;
        currency: z.ZodDefault<z.ZodString>;
    }, z.core.$strip>>>;
    externalRef: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalId: z.ZodString;
        url: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
        syncedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>>;
    personsNumber: z.ZodOptional<z.ZodNumber>;
    checkOut: z.ZodOptional<z.ZodNumber>;
    primaryGuestId: z.ZodOptional<z.ZodString>;
    checkIn: z.ZodOptional<z.ZodNumber>;
    ratePerNight: z.ZodOptional<z.ZodDefault<z.ZodArray<z.ZodObject<{
        date: z.ZodString;
        amount: z.ZodNumber;
    }, z.core.$strip>>>>;
    totalWithTax: z.ZodOptional<z.ZodNumber>;
    deposit: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
    nightlyRate: z.ZodOptional<z.ZodNumber>;
    discountRuleId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    id: z.ZodString;
}>, z.core.$strip>;
/**
 * Schema for reassigning a room reservation to a different room instance.
 */
export declare const RoomReAssignmentSchema: z.ZodObject<{
    reservationId: z.ZodString;
    fromRoomInstanceId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    toRoomInstanceId: z.ZodString;
    reason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export type RoomRatePerNight = z.infer<typeof RoomRatePerNightSchema>;
export type RoomStayPriceChoice = z.infer<typeof RoomStayPriceChoiceSchema>;
export type RoomReservation = z.infer<typeof RoomReservationSchema>;
export type CreateRoomReservation = z.input<typeof CreateRoomReservationSchema>;
export type UpdateRoomReservation = z.input<typeof UpdateRoomReservationSchema>;
export type RoomReAssignment = z.infer<typeof RoomReAssignmentSchema>;
/**
 * Room reservation filter options.
 * @interface RoomReservationFilters
 */
export interface RoomReservationFilters {
    /** Text search across room reservation fields */
    search?: string;
    /** Filter by business location ID */
    locationId?: string;
    /** Filter by booking channel ID */
    channelId?: string;
    /** Filter by room resource ID */
    resourceId?: string;
    /** Filter by primary guest/customer ID */
    primaryGuestId?: string;
    /** Filter by reservation statuses */
    status?: ReservationStatus[];
    /** Filter by payment statuses */
    paymentStatus?: PaymentStatus[];
    /** Filter by check-in timestamp range */
    dateRange?: {
        start?: number;
        end?: number;
    };
    /** Filter by scheduled check-out timestamp range (inclusive), independent of the check-in dateRange */
    endDateRange?: {
        start?: number;
        end?: number;
    };
    /** Filter by external source platform */
    externalSource?: string;
}
