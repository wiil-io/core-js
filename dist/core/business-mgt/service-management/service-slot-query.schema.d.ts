import z from "zod";
/**
 * @fileoverview Service Slot Query schemas for availability lookups.
 * @module business-mgt/service-slot-query
 *
 * Request/response schemas for querying available appointment slots.
 * These are transient query objects, not persisted database models.
 */
/**
 * Local date format schema (YYYY-MM-DD).
 */
export declare const LocalDateSchema: z.ZodString;
/**
 * Timezone identifier schema.
 */
export declare const TimezoneSchema: z.ZodString;
/**
 * Time of day value schema (h:mm AM/PM format).
 */
export declare const TimeOfDayValueSchema: z.ZodString;
/**
 * Service slot query request schema.
 * Used to request available appointment slots for a service.
 *
 * Duration, buffers, capacity, and price are resolved by the platform from the
 * service, location, and provider configuration; they are not request parameters.
 *
 * @typedef {Object} ServiceSlotQueryRequest
 * @property {string} serviceId - Service ID to query slots for
 * @property {string} localDate - Business local date (YYYY-MM-DD)
 * @property {string|null} [timezone] - Business timezone for local-date conversion
 * @property {string|null} [locationId] - Optional location filter
 * @property {string|null} [providerId] - Optional provider (ServicePerson) filter
 * @property {string|null} [serviceProviderId] - Optional service-provider assignment used for overrides
 * @property {number} maxResults - Maximum slots to return
 */
export declare const ServiceSlotQueryRequestSchema: z.ZodObject<{
    serviceId: z.ZodString;
    localDate: z.ZodString;
    timezone: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    providerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    serviceProviderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    maxResults: z.ZodDefault<z.ZodNumber>;
}, z.core.$strip>;
/**
 * Service candidate slot schema.
 * Represents an available time slot for booking.
 *
 * Minute-of-day values are relative to the requested local date; a slot that
 * runs past midnight carries a 1440-minute offset for the next day.
 *
 * @typedef {Object} ServiceCandidateSlot
 * @property {string|null} [scheduleEntryId] - Timetable or event entry represented by this slot
 * @property {string|null} [occurrenceKey] - Identity of this exact scheduled occurrence
 * @property {number|null} [capacity] - Maximum bookings for this exact occurrence
 * @property {string|null} [providerId] - Provider that can serve this slot
 * @property {string|null} [serviceProviderId] - Optional service-provider assignment ID
 * @property {string|null} [assignedUserAccountId] - User account used for external calendar operations
 * @property {string|null} [locationId] - Resolved business location
 * @property {string} startTimeOfDay - Local start time (h:mm AM/PM)
 * @property {number} startMinuteOfDay - Local start minute relative to the requested date (0-2879)
 * @property {number} endMinuteOfDay - Local end minute relative to the requested date (1-2880)
 * @property {number} startTimeUtcSec - Slot start UTC timestamp in seconds
 * @property {number} endTimeUtcSec - Slot end UTC timestamp in seconds
 * @property {number} durationMinutes - Effective appointment duration in minutes
 * @property {number|null} [priceQuote] - Effective appointment total including configured SERVICE tax, before customer-specific membership benefits
 * @property {AppointmentPricing} [pricing] - Server-calculated appointment price and SERVICE tax breakdown
 */
export declare const ServiceCandidateSlotSchema: z.ZodObject<{
    scheduleEntryId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    occurrenceKey: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    capacity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    providerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    serviceProviderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    assignedUserAccountId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    startTimeOfDay: z.ZodString;
    startMinuteOfDay: z.ZodNumber;
    endMinuteOfDay: z.ZodNumber;
    startTimeUtcSec: z.ZodNumber;
    endTimeUtcSec: z.ZodNumber;
    durationMinutes: z.ZodNumber;
    priceQuote: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    pricing: z.ZodOptional<z.ZodObject<{
        subtotalBeforeTax: z.ZodOptional<z.ZodNumber>;
        subtotal: z.ZodNumber;
        appliedPricingRules: z.ZodDefault<z.ZodArray<z.ZodObject<{
            pricingRuleId: z.ZodOptional<z.ZodString>;
            discountRuleId: z.ZodOptional<z.ZodString>;
            code: z.ZodOptional<z.ZodString>;
            externalPricingRuleId: z.ZodOptional<z.ZodString>;
            name: z.ZodString;
            applyLevel: z.ZodDefault<z.ZodEnum<typeof import("..").PricingRuleApplyLevel>>;
            adjustmentType: z.ZodEnum<typeof import("..").PricingRuleAdjustmentType>;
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
            scope: z.ZodDefault<z.ZodEnum<typeof import("../..").DiscountScope>>;
            type: z.ZodEnum<typeof import("../..").DiscountType>;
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
            scope: z.ZodDefault<z.ZodEnum<typeof import("../..").TaxScope>>;
            rateType: z.ZodEnum<typeof import("../..").TaxRateType>;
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
}, z.core.$strip>;
/**
 * Service slot query response schema.
 * Contains available slots for the requested date.
 *
 * @typedef {Object} ServiceSlotQueryResponse
 * @property {string} localDate - The queried local date
 * @property {string} timezone - Timezone used for the response
 * @property {number} generatedAt - Generation timestamp (UTC seconds)
 * @property {string} availabilityId - Correlation ID for this availability result
 * @property {Array} slots - Available candidate slots
 */
export declare const ServiceSlotQueryResponseSchema: z.ZodObject<{
    localDate: z.ZodString;
    timezone: z.ZodString;
    generatedAt: z.ZodNumber;
    availabilityId: z.ZodString;
    slots: z.ZodArray<z.ZodObject<{
        scheduleEntryId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        occurrenceKey: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        capacity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        providerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        serviceProviderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        assignedUserAccountId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        startTimeOfDay: z.ZodString;
        startMinuteOfDay: z.ZodNumber;
        endMinuteOfDay: z.ZodNumber;
        startTimeUtcSec: z.ZodNumber;
        endTimeUtcSec: z.ZodNumber;
        durationMinutes: z.ZodNumber;
        priceQuote: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        pricing: z.ZodOptional<z.ZodObject<{
            subtotalBeforeTax: z.ZodOptional<z.ZodNumber>;
            subtotal: z.ZodNumber;
            appliedPricingRules: z.ZodDefault<z.ZodArray<z.ZodObject<{
                pricingRuleId: z.ZodOptional<z.ZodString>;
                discountRuleId: z.ZodOptional<z.ZodString>;
                code: z.ZodOptional<z.ZodString>;
                externalPricingRuleId: z.ZodOptional<z.ZodString>;
                name: z.ZodString;
                applyLevel: z.ZodDefault<z.ZodEnum<typeof import("..").PricingRuleApplyLevel>>;
                adjustmentType: z.ZodEnum<typeof import("..").PricingRuleAdjustmentType>;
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
                scope: z.ZodDefault<z.ZodEnum<typeof import("../..").DiscountScope>>;
                type: z.ZodEnum<typeof import("../..").DiscountType>;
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
                scope: z.ZodDefault<z.ZodEnum<typeof import("../..").TaxScope>>;
                rateType: z.ZodEnum<typeof import("../..").TaxRateType>;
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
    }, z.core.$strip>>;
}, z.core.$strip>;
export type LocalDate = z.infer<typeof LocalDateSchema>;
export type Timezone = z.infer<typeof TimezoneSchema>;
export type TimeOfDayValue = z.infer<typeof TimeOfDayValueSchema>;
export type ServiceSlotQueryRequest = z.infer<typeof ServiceSlotQueryRequestSchema>;
export type ServiceCandidateSlot = z.infer<typeof ServiceCandidateSlotSchema>;
export type ServiceSlotQueryResponse = z.infer<typeof ServiceSlotQueryResponseSchema>;
