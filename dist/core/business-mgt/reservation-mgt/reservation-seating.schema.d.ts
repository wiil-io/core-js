import { z } from "zod";
export declare enum TableStatusState {
    OUT_OF_SERVICE = "out_of_service"
}
export declare const TableStatusSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    locationId: z.ZodString;
    tablePlacementId: z.ZodString;
    state: z.ZodEnum<typeof TableStatusState>;
    since: z.ZodNumber;
    reason: z.ZodDefault<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export declare const SeatWalkInSchema: z.ZodObject<{
    partySize: z.ZodNumber;
    partyName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    customerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strict>;
export declare const SeatPartySchema: z.ZodUnion<readonly [z.ZodObject<{
    reservationId: z.ZodString;
}, z.core.$strict>, z.ZodObject<{
    walkIn: z.ZodObject<{
        partySize: z.ZodNumber;
        partyName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        customerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
}, z.core.$strict>]>;
export declare const SeatPartyRequestSchema: z.ZodObject<{
    party: z.ZodUnion<readonly [z.ZodObject<{
        reservationId: z.ZodString;
    }, z.core.$strict>, z.ZodObject<{
        walkIn: z.ZodObject<{
            partySize: z.ZodNumber;
            partyName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            customerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strict>;
    }, z.core.$strict>]>;
    tablePlacementIds: z.ZodArray<z.ZodString>;
    serverId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strict>;
export declare const SeatedTabSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    tableId: z.ZodNullable<z.ZodString>;
    tableNumber: z.ZodNullable<z.ZodString>;
    status: z.ZodLiteral<"open">;
    serviceMode: z.ZodLiteral<"dine_in">;
    guestCount: z.ZodNullable<z.ZodNumber>;
    serverId: z.ZodNullable<z.ZodString>;
    reservationId: z.ZodNullable<z.ZodString>;
    openedAt: z.ZodNumber;
}, z.core.$strip>;
export declare const SeatPartyResultSchema: z.ZodObject<{
    reservation: z.ZodObject<{
        id: z.ZodString;
        createdAt: z.ZodOptional<z.ZodNumber>;
        updatedAt: z.ZodOptional<z.ZodNumber>;
        creationOrigin: z.ZodOptional<z.ZodEnum<typeof import("../..").CatalogTransactionCreationOrigin>>;
        paymentLinkRequested: z.ZodDefault<z.ZodBoolean>;
        locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        channelId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        resourceId: z.ZodString;
        customerId: z.ZodString;
        floorPlanId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        floorPlanSectionId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        personsNumber: z.ZodNumber;
        partyName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        time: z.ZodNumber;
        duration: z.ZodNumber;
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
        }, z.core.$strip>>;
        paymentStatus: z.ZodDefault<z.ZodEnum<typeof import("../..").PaymentStatus>>;
        status: z.ZodDefault<z.ZodEnum<typeof import("../..").ReservationStatus>>;
        source: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        notes: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        isVip: z.ZodDefault<z.ZodBoolean>;
        specialRequests: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        externalRef: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            businessIntegrationConfigurationId: z.ZodString;
            businessIntegrationProvider: z.ZodEnum<typeof import("../..").BusinessIntegrationProvider>;
            externalId: z.ZodString;
            url: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
            syncedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strip>>>;
        metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
        seatedTabId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>;
    tab: z.ZodObject<{
        id: z.ZodString;
        createdAt: z.ZodOptional<z.ZodNumber>;
        updatedAt: z.ZodOptional<z.ZodNumber>;
        tableId: z.ZodNullable<z.ZodString>;
        tableNumber: z.ZodNullable<z.ZodString>;
        status: z.ZodLiteral<"open">;
        serviceMode: z.ZodLiteral<"dine_in">;
        guestCount: z.ZodNullable<z.ZodNumber>;
        serverId: z.ZodNullable<z.ZodString>;
        reservationId: z.ZodNullable<z.ZodString>;
        openedAt: z.ZodNumber;
    }, z.core.$strip>;
    tablePlacementIds: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export declare const JoinWaitlistRequestSchema: z.ZodObject<{
    locationId: z.ZodString;
    partySize: z.ZodNumber;
    partyName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    customerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    time: z.ZodOptional<z.ZodNumber>;
    notes: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strict>;
export declare const TableOutOfServiceRequestSchema: z.ZodObject<{
    reason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strict>;
export declare const RestoreTableResultSchema: z.ZodObject<{
    restored: z.ZodBoolean;
}, z.core.$strip>;
export declare enum FloorTableState {
    FREE = "free",
    HELD = "held",
    SEATED = "seated",
    OUT_OF_SERVICE = "out_of_service"
}
export declare const FloorTableViewSchema: z.ZodObject<{
    tablePlacementId: z.ZodString;
    number: z.ZodString;
    sectionId: z.ZodString;
    minParty: z.ZodNumber;
    maxParty: z.ZodNumber;
    combinableWith: z.ZodArray<z.ZodString>;
    serverSectionId: z.ZodNullable<z.ZodString>;
    state: z.ZodEnum<typeof FloorTableState>;
    hold: z.ZodNullable<z.ZodObject<{
        reservationId: z.ZodString;
        partyName: z.ZodNullable<z.ZodString>;
        partySize: z.ZodNumber;
        at: z.ZodNumber;
    }, z.core.$strip>>;
    tab: z.ZodNullable<z.ZodObject<{
        tabId: z.ZodString;
        guestCount: z.ZodNullable<z.ZodNumber>;
        openedAt: z.ZodNumber;
        serverId: z.ZodNullable<z.ZodString>;
        reservationId: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
    since: z.ZodNullable<z.ZodNumber>;
    reason: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export declare const FloorSectionViewSchema: z.ZodObject<{
    sectionId: z.ZodString;
    name: z.ZodString;
    color: z.ZodNullable<z.ZodString>;
    isActive: z.ZodBoolean;
    tables: z.ZodArray<z.ZodObject<{
        tablePlacementId: z.ZodString;
        number: z.ZodString;
        sectionId: z.ZodString;
        minParty: z.ZodNumber;
        maxParty: z.ZodNumber;
        combinableWith: z.ZodArray<z.ZodString>;
        serverSectionId: z.ZodNullable<z.ZodString>;
        state: z.ZodEnum<typeof FloorTableState>;
        hold: z.ZodNullable<z.ZodObject<{
            reservationId: z.ZodString;
            partyName: z.ZodNullable<z.ZodString>;
            partySize: z.ZodNumber;
            at: z.ZodNumber;
        }, z.core.$strip>>;
        tab: z.ZodNullable<z.ZodObject<{
            tabId: z.ZodString;
            guestCount: z.ZodNullable<z.ZodNumber>;
            openedAt: z.ZodNumber;
            serverId: z.ZodNullable<z.ZodString>;
            reservationId: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
        since: z.ZodNullable<z.ZodNumber>;
        reason: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const FloorViewSchema: z.ZodObject<{
    locationId: z.ZodString;
    floorPlanId: z.ZodString;
    tableHoldMinutes: z.ZodNumber;
    waitlistEnabled: z.ZodBoolean;
    sections: z.ZodArray<z.ZodObject<{
        sectionId: z.ZodString;
        name: z.ZodString;
        color: z.ZodNullable<z.ZodString>;
        isActive: z.ZodBoolean;
        tables: z.ZodArray<z.ZodObject<{
            tablePlacementId: z.ZodString;
            number: z.ZodString;
            sectionId: z.ZodString;
            minParty: z.ZodNumber;
            maxParty: z.ZodNumber;
            combinableWith: z.ZodArray<z.ZodString>;
            serverSectionId: z.ZodNullable<z.ZodString>;
            state: z.ZodEnum<typeof FloorTableState>;
            hold: z.ZodNullable<z.ZodObject<{
                reservationId: z.ZodString;
                partyName: z.ZodNullable<z.ZodString>;
                partySize: z.ZodNumber;
                at: z.ZodNumber;
            }, z.core.$strip>>;
            tab: z.ZodNullable<z.ZodObject<{
                tabId: z.ZodString;
                guestCount: z.ZodNullable<z.ZodNumber>;
                openedAt: z.ZodNumber;
                serverId: z.ZodNullable<z.ZodString>;
                reservationId: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
            since: z.ZodNullable<z.ZodNumber>;
            reason: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    arriving: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        createdAt: z.ZodOptional<z.ZodNumber>;
        updatedAt: z.ZodOptional<z.ZodNumber>;
        creationOrigin: z.ZodOptional<z.ZodEnum<typeof import("../..").CatalogTransactionCreationOrigin>>;
        paymentLinkRequested: z.ZodDefault<z.ZodBoolean>;
        locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        channelId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        resourceId: z.ZodString;
        customerId: z.ZodString;
        floorPlanId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        floorPlanSectionId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        personsNumber: z.ZodNumber;
        partyName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        time: z.ZodNumber;
        duration: z.ZodNumber;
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
        }, z.core.$strip>>;
        paymentStatus: z.ZodDefault<z.ZodEnum<typeof import("../..").PaymentStatus>>;
        status: z.ZodDefault<z.ZodEnum<typeof import("../..").ReservationStatus>>;
        source: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        notes: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        isVip: z.ZodDefault<z.ZodBoolean>;
        specialRequests: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        externalRef: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            businessIntegrationConfigurationId: z.ZodString;
            businessIntegrationProvider: z.ZodEnum<typeof import("../..").BusinessIntegrationProvider>;
            externalId: z.ZodString;
            url: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
            syncedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strip>>>;
        metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
        seatedTabId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>;
    waiting: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        createdAt: z.ZodOptional<z.ZodNumber>;
        updatedAt: z.ZodOptional<z.ZodNumber>;
        creationOrigin: z.ZodOptional<z.ZodEnum<typeof import("../..").CatalogTransactionCreationOrigin>>;
        paymentLinkRequested: z.ZodDefault<z.ZodBoolean>;
        locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        channelId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        resourceId: z.ZodString;
        customerId: z.ZodString;
        floorPlanId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        floorPlanSectionId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        personsNumber: z.ZodNumber;
        partyName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        time: z.ZodNumber;
        duration: z.ZodNumber;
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
        }, z.core.$strip>>;
        paymentStatus: z.ZodDefault<z.ZodEnum<typeof import("../..").PaymentStatus>>;
        status: z.ZodDefault<z.ZodEnum<typeof import("../..").ReservationStatus>>;
        source: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        notes: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        isVip: z.ZodDefault<z.ZodBoolean>;
        specialRequests: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        externalRef: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            businessIntegrationConfigurationId: z.ZodString;
            businessIntegrationProvider: z.ZodEnum<typeof import("../..").BusinessIntegrationProvider>;
            externalId: z.ZodString;
            url: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
            syncedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strip>>>;
        metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
        seatedTabId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare enum SeatingErrorCode {
    TABLE_NOT_FREE = "SEATING_TABLE_NOT_FREE",
    PARTY_TOO_LARGE = "SEATING_PARTY_TOO_LARGE",
    TABLES_NOT_COMBINABLE = "SEATING_TABLES_NOT_COMBINABLE",
    PARTY_ALREADY_SEATED = "SEATING_PARTY_ALREADY_SEATED",
    RESERVATION_STATE = "SEATING_RESERVATION_STATE",
    WAITLIST_DISABLED = "SEATING_WAITLIST_DISABLED",
    TABLE_NOT_FOUND = "SEATING_TABLE_NOT_FOUND",
    CHANGED = "SEATING_CHANGED"
}
export type TableStatus = z.infer<typeof TableStatusSchema>;
export type SeatWalkIn = z.infer<typeof SeatWalkInSchema>;
export type SeatParty = z.infer<typeof SeatPartySchema>;
export type SeatPartyRequest = z.infer<typeof SeatPartyRequestSchema>;
export type SeatedTab = z.infer<typeof SeatedTabSchema>;
export type SeatPartyResult = z.infer<typeof SeatPartyResultSchema>;
export type JoinWaitlistRequest = z.infer<typeof JoinWaitlistRequestSchema>;
export type TableOutOfServiceRequest = z.infer<typeof TableOutOfServiceRequestSchema>;
export type RestoreTableResult = z.infer<typeof RestoreTableResultSchema>;
export type FloorTableView = z.infer<typeof FloorTableViewSchema>;
export type FloorSectionView = z.infer<typeof FloorSectionViewSchema>;
export type FloorView = z.infer<typeof FloorViewSchema>;
