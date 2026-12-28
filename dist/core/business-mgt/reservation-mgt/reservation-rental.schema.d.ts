import { z } from "zod";
import { DepositStatus, PaymentStatus } from "../../type-definitions";
/**
 * @fileoverview Rental reservation schema definitions.
 * @module business-mgt/reservation-mgt/rental-reservation
 */
/**
 * Rental reservation lifecycle status.
 *
 * @enum {string}
 */
export declare enum RentalReservationStatus {
    UPCOMING = "upcoming",
    PICKUP_SOON = "pickup_soon",
    OUT = "out",
    RETURNED = "returned",
    OVERDUE = "overdue",
    CANCELLED = "cancelled"
}
/**
 * Hourly rental pricing snapshot schema.
 * Captures an hourly-priced rental calculation at booking time.
 *
 * @typedef {Object} RentalHourlyPricingSnapshot
 * @property {string} kind - Snapshot discriminator ("hourly")
 * @property {number} durationMinutes - Authoritative rental duration in minutes
 * @property {number} pricePerHour - Hourly price at booking time
 * @property {number} quantityHours - Billable duration in hours
 * @property {number} rentalCharge - Calculated rental charge
 */
export declare const RentalHourlyPricingSnapshotSchema: z.ZodObject<{
    kind: z.ZodLiteral<"hourly">;
    durationMinutes: z.ZodNumber;
    pricePerHour: z.ZodNumber;
    quantityHours: z.ZodNumber;
    rentalCharge: z.ZodNumber;
}, z.core.$strip>;
/**
 * Fixed-option rental pricing snapshot schema.
 * Captures the fixed-price option selected at booking time.
 *
 * @typedef {Object} RentalFixedPricingSnapshot
 * @property {string} kind - Snapshot discriminator ("fixed")
 * @property {string} optionId - Selected fixed-price option ID
 * @property {string} optionName - Selected option name at booking time
 * @property {number} durationMinutes - Authoritative rental duration in minutes
 * @property {number} rentalCharge - Fixed rental charge
 */
export declare const RentalFixedPricingSnapshotSchema: z.ZodObject<{
    kind: z.ZodLiteral<"fixed">;
    optionId: z.ZodString;
    optionName: z.ZodString;
    durationMinutes: z.ZodNumber;
    rentalCharge: z.ZodNumber;
}, z.core.$strip>;
/**
 * Rental pricing snapshot schema.
 * Discriminated union of the hourly and fixed-option booking-time pricing calculations.
 *
 * @typedef {RentalHourlyPricingSnapshot|RentalFixedPricingSnapshot} RentalPricingSnapshot
 */
export declare const RentalPricingSnapshotSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    kind: z.ZodLiteral<"hourly">;
    durationMinutes: z.ZodNumber;
    pricePerHour: z.ZodNumber;
    quantityHours: z.ZodNumber;
    rentalCharge: z.ZodNumber;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"fixed">;
    optionId: z.ZodString;
    optionName: z.ZodString;
    durationMinutes: z.ZodNumber;
    rentalCharge: z.ZodNumber;
}, z.core.$strip>], "kind">;
/**
 * Rental reservation payment schema.
 * Captures rental charge and security deposit state for a rental booking.
 *
 * @typedef {Object} RentalReservationPayment
 * @property {number} rentalCharge - Rental charge amount
 * @property {number} securityDeposit - Security deposit amount
 * @property {DepositStatus} depositStatus - Security deposit status
 */
export declare const RentalReservationPaymentSchema: z.ZodObject<{
    rentalCharge: z.ZodNumber;
    securityDeposit: z.ZodNumber;
    depositStatus: z.ZodEnum<typeof DepositStatus>;
}, z.core.$strip>;
/**
 * Checklist completion schema.
 * Tracks completion of checklist items defined on Resource.checklistTemplate.
 *
 * @typedef {Object} ChecklistCompletion
 * @property {string} itemId - Checklist template item ID
 * @property {boolean} completed - Whether the item is completed
 * @property {number} [completedAt] - Completion timestamp
 * @property {string} [completedBy] - User ID that completed the item
 */
export declare const ChecklistCompletionSchema: z.ZodObject<{
    itemId: z.ZodString;
    completed: z.ZodDefault<z.ZodBoolean>;
    completedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    completedBy: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
/**
 * Waiver reference schema.
 * Captures waiver document status for rental reservations that require signed waivers.
 *
 * @typedef {Object} WaiverRef
 * @property {string} waiverId - Waiver document ID
 * @property {number} [signedAt] - Waiver signature timestamp
 * @property {string} status - Waiver status
 */
export declare const WaiverRefSchema: z.ZodObject<{
    waiverId: z.ZodString;
    signedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    status: z.ZodDefault<z.ZodEnum<{
        required: "required";
        signed: "signed";
        waived: "waived";
    }>>;
}, z.core.$strip>;
/**
 * Identity verification reference schema.
 * Captures the external identity verification record for a rental reservation.
 *
 * @typedef {Object} IDRef
 * @property {string} verificationId - Identity verification reference ID
 * @property {string} [provider] - Verification provider
 * @property {number} [verifiedAt] - Verification timestamp
 * @property {string} status - Identity verification status
 */
export declare const IDRefSchema: z.ZodObject<{
    verificationId: z.ZodString;
    provider: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    verifiedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    status: z.ZodDefault<z.ZodEnum<{
        required: "required";
        rejected: "rejected";
        verified: "verified";
    }>>;
}, z.core.$strip>;
/**
 * Rental reservation schema.
 * Represents a time-bounded rental booking with pricing, payment, waiver, and inspection state.
 *
 * @typedef {Object} RentalReservation
 * @property {CatalogTransactionCreationOrigin} [creationOrigin] - Where the reservation was created (read-only)
 * @property {boolean} paymentLinkRequested - Whether the customer is sent a payment link when the reservation is created
 * @property {string} [locationId] - Business location where the rental reservation is booked
 * @property {string} [channelId] - Channel that created or owns the booking
 * @property {string} customerId - Customer who owns the rental reservation
 * @property {string} resourceId - Rental resource being reserved
 * @property {number} startAt - Rental start timestamp (seconds)
 * @property {number} endAt - Rental end timestamp (seconds)
 * @property {number} [actualReturnAt] - Actual return timestamp
 * @property {string} [pricingOptionId] - Selected fixed-price option ID (fixed pricing only)
 * @property {RentalPricingSnapshot} [pricingSnapshot] - Pricing calculation captured at booking time
 * @property {RentalReservationStatus} status - Current rental reservation status
 * @property {RentalReservationPayment} payment - Rental payment and deposit details
 * @property {OrderPricing} [pricing] - Payable pricing captured for the rental
 * @property {PaymentStatus} paymentStatus - Payment state for the rental charge (read-only)
 * @property {number|null} [amountPaid] - Amount payment processing has applied toward the rental (read-only)
 * @property {ChecklistCompletion[]} checklistCompletions - Completed checklist items
 * @property {WaiverRef} [waiver] - Waiver reference and status
 * @property {IDRef} [idVerification] - Identity verification reference and status
 * @property {string} [notes] - Internal staff notes
 * @property {ExternalRef} [externalRef] - External platform reference
 * @property {Object} [metadata] - Additional reservation metadata
 */
export declare const RentalReservationSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    creationOrigin: z.ZodOptional<z.ZodEnum<typeof import("../../type-definitions").CatalogTransactionCreationOrigin>>;
    paymentLinkRequested: z.ZodDefault<z.ZodBoolean>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    channelId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    customerId: z.ZodString;
    resourceId: z.ZodString;
    startAt: z.ZodNumber;
    endAt: z.ZodNumber;
    actualReturnAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    pricingOptionId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    pricingSnapshot: z.ZodOptional<z.ZodNullable<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"hourly">;
        durationMinutes: z.ZodNumber;
        pricePerHour: z.ZodNumber;
        quantityHours: z.ZodNumber;
        rentalCharge: z.ZodNumber;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"fixed">;
        optionId: z.ZodString;
        optionName: z.ZodString;
        durationMinutes: z.ZodNumber;
        rentalCharge: z.ZodNumber;
    }, z.core.$strip>], "kind">>>;
    status: z.ZodDefault<z.ZodEnum<typeof RentalReservationStatus>>;
    payment: z.ZodObject<{
        rentalCharge: z.ZodNumber;
        securityDeposit: z.ZodNumber;
        depositStatus: z.ZodEnum<typeof DepositStatus>;
    }, z.core.$strip>;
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
    checklistCompletions: z.ZodDefault<z.ZodArray<z.ZodObject<{
        itemId: z.ZodString;
        completed: z.ZodDefault<z.ZodBoolean>;
        completedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        completedBy: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>;
    waiver: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        waiverId: z.ZodString;
        signedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        status: z.ZodDefault<z.ZodEnum<{
            required: "required";
            signed: "signed";
            waived: "waived";
        }>>;
    }, z.core.$strip>>>;
    idVerification: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        verificationId: z.ZodString;
        provider: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        verifiedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        status: z.ZodDefault<z.ZodEnum<{
            required: "required";
            rejected: "rejected";
            verified: "verified";
        }>>;
    }, z.core.$strip>>>;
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
 * Schema for creating a new rental reservation.
 * Omits auto-generated and server-managed fields (creation origin, payment status, amount paid)
 * and requires a pricing snapshot.
 */
export declare const CreateRentalReservationSchema: z.ZodObject<{
    status: z.ZodDefault<z.ZodEnum<typeof RentalReservationStatus>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    customerId: z.ZodString;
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
    endAt: z.ZodNumber;
    actualReturnAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    pricingOptionId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    startAt: z.ZodNumber;
    payment: z.ZodObject<{
        rentalCharge: z.ZodNumber;
        securityDeposit: z.ZodNumber;
        depositStatus: z.ZodEnum<typeof DepositStatus>;
    }, z.core.$strip>;
    checklistCompletions: z.ZodDefault<z.ZodArray<z.ZodObject<{
        itemId: z.ZodString;
        completed: z.ZodDefault<z.ZodBoolean>;
        completedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        completedBy: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>;
    waiver: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        waiverId: z.ZodString;
        signedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        status: z.ZodDefault<z.ZodEnum<{
            required: "required";
            signed: "signed";
            waived: "waived";
        }>>;
    }, z.core.$strip>>>;
    idVerification: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        verificationId: z.ZodString;
        provider: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        verifiedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        status: z.ZodDefault<z.ZodEnum<{
            required: "required";
            rejected: "rejected";
            verified: "verified";
        }>>;
    }, z.core.$strip>>>;
    pricingSnapshot: z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"hourly">;
        durationMinutes: z.ZodNumber;
        pricePerHour: z.ZodNumber;
        quantityHours: z.ZodNumber;
        rentalCharge: z.ZodNumber;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"fixed">;
        optionId: z.ZodString;
        optionName: z.ZodString;
        durationMinutes: z.ZodNumber;
        rentalCharge: z.ZodNumber;
    }, z.core.$strip>], "kind">;
}, z.core.$strip>;
/**
 * Schema for updating an existing rental reservation.
 * All fields optional except id; omitted fields are left unchanged.
 * A payment link is requested only when the reservation is created, so paymentLinkRequested is not accepted.
 */
export declare const UpdateRentalReservationSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    status: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof RentalReservationStatus>>>;
    metadata: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>>;
    locationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    customerId: z.ZodOptional<z.ZodString>;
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
    endAt: z.ZodOptional<z.ZodNumber>;
    actualReturnAt: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    pricingSnapshot: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"hourly">;
        durationMinutes: z.ZodNumber;
        pricePerHour: z.ZodNumber;
        quantityHours: z.ZodNumber;
        rentalCharge: z.ZodNumber;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"fixed">;
        optionId: z.ZodString;
        optionName: z.ZodString;
        durationMinutes: z.ZodNumber;
        rentalCharge: z.ZodNumber;
    }, z.core.$strip>], "kind">>;
    pricingOptionId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    startAt: z.ZodOptional<z.ZodNumber>;
    payment: z.ZodOptional<z.ZodObject<{
        rentalCharge: z.ZodNumber;
        securityDeposit: z.ZodNumber;
        depositStatus: z.ZodEnum<typeof DepositStatus>;
    }, z.core.$strip>>;
    checklistCompletions: z.ZodOptional<z.ZodDefault<z.ZodArray<z.ZodObject<{
        itemId: z.ZodString;
        completed: z.ZodDefault<z.ZodBoolean>;
        completedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        completedBy: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>>;
    waiver: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodObject<{
        waiverId: z.ZodString;
        signedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        status: z.ZodDefault<z.ZodEnum<{
            required: "required";
            signed: "signed";
            waived: "waived";
        }>>;
    }, z.core.$strip>>>>;
    idVerification: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodObject<{
        verificationId: z.ZodString;
        provider: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        verifiedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        status: z.ZodDefault<z.ZodEnum<{
            required: "required";
            rejected: "rejected";
            verified: "verified";
        }>>;
    }, z.core.$strip>>>>;
    id: z.ZodString;
}>, z.core.$strip>;
/**
 * Schema for reassigning a rental reservation to a different rental instance.
 */
export declare const RentalReAssignmentSchema: z.ZodObject<{
    reservationId: z.ZodString;
    toRentalInstanceId: z.ZodString;
    fromRentalInstanceId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    reason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export type RentalReservationPayment = z.infer<typeof RentalReservationPaymentSchema>;
export type RentalHourlyPricingSnapshot = z.infer<typeof RentalHourlyPricingSnapshotSchema>;
export type RentalFixedPricingSnapshot = z.infer<typeof RentalFixedPricingSnapshotSchema>;
export type RentalPricingSnapshot = z.infer<typeof RentalPricingSnapshotSchema>;
export type ChecklistCompletion = z.infer<typeof ChecklistCompletionSchema>;
export type WaiverRef = z.infer<typeof WaiverRefSchema>;
export type IDRef = z.infer<typeof IDRefSchema>;
export type RentalReservation = z.infer<typeof RentalReservationSchema>;
export type CreateRentalReservation = z.input<typeof CreateRentalReservationSchema>;
export type UpdateRentalReservation = z.input<typeof UpdateRentalReservationSchema>;
export type RentalReAssignment = z.infer<typeof RentalReAssignmentSchema>;
/**
 * Rental reservation filter options.
 * @interface RentalReservationFilters
 */
export interface RentalReservationFilters {
    /** Text search across rental reservation fields */
    search?: string;
    /** Filter by business location ID */
    locationId?: string;
    /** Filter by booking channel ID */
    channelId?: string;
    /** Filter by customer ID */
    customerId?: string;
    /** Filter by rental resource ID */
    resourceId?: string;
    /** Filter by selected fixed-price option IDs */
    pricingOptionId?: string[];
    /** Filter by rental reservation statuses */
    status?: RentalReservationStatus[];
    /** Filter by security deposit statuses */
    depositStatus?: DepositStatus[];
    /** Filter by rental start timestamp range */
    dateRange?: {
        start?: number;
        end?: number;
    };
    /** Filter by scheduled return (endAt) timestamp range, inclusive; not actualReturnAt */
    endDateRange?: {
        start?: number;
        end?: number;
    };
    /** true: actualReturnAt is recorded; false: actualReturnAt is absent. Omit for both. */
    returned?: boolean;
    /** Filter by external source platform */
    externalSource?: string;
}
