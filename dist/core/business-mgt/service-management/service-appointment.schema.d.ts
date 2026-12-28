import z from "zod";
import { AppointmentStatus, CalendarProvider, PaymentStatus } from "../../type-definitions";
/**
 * @fileoverview Service Appointment schema definitions.
 * @module business-mgt/service-appointment
 *
 * Service appointments represent scheduled bookings for services.
 * Supports calendar integration, pricing breakdowns, and multi-channel bookings.
 */
/**
 * Appointment pricing schema.
 * The order pricing breakdown plus whether the amount is still an estimate.
 *
 * @typedef {Object} AppointmentPricing
 * @property {boolean} [isEstimate] - Server-owned estimate flag; estimates cannot be collected as payment
 * @see OrderPricing for the remaining breakdown fields
 */
export declare const AppointmentPricingSchema: z.ZodObject<{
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
    isEstimate: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
/**
 * Service Appointment schema.
 * Represents a scheduled appointment for a service.
 *
 * @typedef {Object} ServiceAppointment
 * @property {CatalogTransactionCreationOrigin} [creationOrigin] - Where the appointment was created (read-only)
 * @property {boolean} paymentLinkRequested - Send the customer a payment link automatically when the appointment is created (create only)
 * @property {string} businessServiceId - ID of the service being booked
 * @property {string|null} [locationId] - Business location ID
 * @property {ServiceEventVenue} [eventVenue] - Current published venue of the booked event (read-only)
 * @property {string|null} [channelId] - Channel ID for multi-channel bookings
 * @property {string} customerId - Customer ID
 * @property {string|null} [customerMembershipId] - Customer membership selected to cover this appointment
 * @property {string} [customerName] - Customer's full name
 * @property {string} [customerEmail] - Customer's email address
 * @property {number} startTime - Appointment start time (Unix timestamp)
 * @property {number} [endTime] - Appointment end time (Unix timestamp)
 * @property {number} [duration] - Duration in minutes
 * @property {number} [totalPrice] - Total price for the service
 * @property {AppointmentPricing} [pricing] - Detailed pricing breakdown
 * @property {number} depositPaid - Deposit amount paid
 * @property {PaymentStatus} paymentStatus - Payment state of the appointment charge (read-only)
 * @property {AppointmentStatus} status - Current appointment status
 * @property {string|null} [providerId] - Assigned provider ID (ServicePerson ID)
 * @property {string|null} [serviceProviderId] - Service-provider assignment ID
 * @property {number|null} [slotIndex] - Slot index for concurrent bookings
 * @property {string|null} [scheduleEntryId] - Timetable or event entry selected for this appointment
 * @property {string|null} [occurrenceKey] - Identity of the exact scheduled occurrence
 * @property {string|null} [assignedUserAccountId] - User account managing the appointment
 * @property {string|null} [calendarId] - Calendar ID where appointment is stored
 * @property {string|null} [calendarEventId] - External calendar event ID
 * @property {CalendarProvider|null} [calendarProvider] - Calendar provider type
 * @property {string|null} [cancelReason] - Reason for cancellation
 * @property {string|null} [serviceConversationConfigId] - Configuration ID for service conversation
 * @property {ExternalRef|null} [externalRef] - External system reference
 * @property {Record<string, any>|null} [metadata] - Additional appointment metadata
 * @property {ServiceAppointmentCheckIn|null} [checkIn] - The attendee's check-in; null until checked in (read-only)
 */
export declare const ServiceAppointmentSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    creationOrigin: z.ZodOptional<z.ZodEnum<typeof import("../../type-definitions").CatalogTransactionCreationOrigin>>;
    paymentLinkRequested: z.ZodDefault<z.ZodBoolean>;
    businessServiceId: z.ZodString;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    eventVenue: z.ZodOptional<z.ZodObject<{
        name: z.ZodString;
        address: z.ZodObject<{
            street: z.ZodString;
            street2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            city: z.ZodString;
            state: z.ZodString;
            country: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
            postalCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strict>>;
    channelId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    customerId: z.ZodString;
    customerMembershipId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    customerName: z.ZodOptional<z.ZodString>;
    customerEmail: z.ZodOptional<z.ZodEmail>;
    startTime: z.ZodNumber;
    endTime: z.ZodOptional<z.ZodNumber>;
    duration: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
    totalPrice: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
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
        isEstimate: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    depositPaid: z.ZodDefault<z.ZodNumber>;
    paymentStatus: z.ZodDefault<z.ZodEnum<typeof PaymentStatus>>;
    status: z.ZodDefault<z.ZodEnum<typeof AppointmentStatus>>;
    providerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    serviceProviderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    slotIndex: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    scheduleEntryId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    occurrenceKey: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    assignedUserAccountId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    calendarId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    calendarEventId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    calendarProvider: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof CalendarProvider>>>;
    cancelReason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    serviceConversationConfigId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    externalRef: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalId: z.ZodString;
        url: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
        syncedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    checkIn: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        checkedInAt: z.ZodNumber;
        checkedInBy: z.ZodString;
        method: z.ZodEnum<typeof import("./service-check-in.schema").ServiceAppointmentCheckInMethod>;
        accessEventId: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Schema for creating a new service appointment.
 * Omits auto-generated fields, the platform-managed creation origin, event venue,
 * payment status and check-in, and cancelReason (set during cancellation).
 */
export declare const CreateServiceAppointmentSchema: z.ZodObject<{
    duration: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
    startTime: z.ZodNumber;
    endTime: z.ZodOptional<z.ZodNumber>;
    status: z.ZodDefault<z.ZodEnum<typeof AppointmentStatus>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    customerId: z.ZodString;
    businessServiceId: z.ZodString;
    channelId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    assignedUserAccountId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    totalPrice: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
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
        isEstimate: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    externalRef: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalId: z.ZodString;
        url: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
        syncedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>;
    serviceConversationConfigId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    customerMembershipId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    customerName: z.ZodOptional<z.ZodString>;
    customerEmail: z.ZodOptional<z.ZodEmail>;
    depositPaid: z.ZodDefault<z.ZodNumber>;
    providerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    serviceProviderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    slotIndex: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    scheduleEntryId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    occurrenceKey: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    calendarId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    calendarEventId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    calendarProvider: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof CalendarProvider>>>;
}, z.core.$strip>;
/**
 * Schema for updating an existing service appointment.
 * All fields optional except id (required). Includes cancelReason for cancellation updates.
 * paymentLinkRequested applies only when the appointment is created.
 */
export declare const UpdateServiceAppointmentSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    duration: z.ZodOptional<z.ZodOptional<z.ZodDefault<z.ZodNumber>>>;
    startTime: z.ZodOptional<z.ZodNumber>;
    endTime: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    status: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof AppointmentStatus>>>;
    metadata: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>>;
    locationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    customerId: z.ZodOptional<z.ZodString>;
    businessServiceId: z.ZodOptional<z.ZodString>;
    channelId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    assignedUserAccountId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    totalPrice: z.ZodOptional<z.ZodOptional<z.ZodDefault<z.ZodNumber>>>;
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
        isEstimate: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>>;
    externalRef: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalId: z.ZodString;
        url: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
        syncedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>>;
    serviceConversationConfigId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    customerMembershipId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodUUID>>>;
    customerName: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    customerEmail: z.ZodOptional<z.ZodOptional<z.ZodEmail>>;
    depositPaid: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
    providerId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    serviceProviderId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    slotIndex: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    scheduleEntryId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    occurrenceKey: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    calendarId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    calendarEventId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    calendarProvider: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof CalendarProvider>>>>;
    id: z.ZodString;
    cancelReason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}>, z.core.$strip>;
export type AppointmentPricing = z.infer<typeof AppointmentPricingSchema>;
export type ServiceAppointment = z.infer<typeof ServiceAppointmentSchema>;
export type CreateServiceAppointment = z.input<typeof CreateServiceAppointmentSchema>;
export type UpdateServiceAppointment = z.input<typeof UpdateServiceAppointmentSchema>;
/**
 * Service appointment filter options.
 * @interface ServiceAppointmentFilters
 */
export interface ServiceAppointmentFilters {
    /** Text search across customer name/email */
    search?: string;
    /** Filter by location ID */
    locationId?: string;
    /** Filter by channel ID */
    channelId?: string;
    /** Filter by appointment status(es) */
    status?: AppointmentStatus[];
    /** Filter by service ID */
    businessServiceId?: string;
    /** Filter by customer ID */
    customerId?: string;
    /** Filter by assigned user account ID */
    assignedUserAccountId?: string;
    /** Filter by calendar provider(s) */
    calendarProvider?: CalendarProvider[];
    /** Filter by external source */
    externalSource?: string;
    /** Filter by date range (Unix timestamps) */
    dateRange?: {
        start?: number;
        end?: number;
    };
}
