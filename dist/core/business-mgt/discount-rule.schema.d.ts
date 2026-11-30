import { z } from "zod";
import { DiscountCatalogScope, DiscountScope, DiscountType } from "../type-definitions";
/**
 * @fileoverview Discount rule schema definitions for order pricing.
 * @module business-mgt/discount-rule
 */
/**
 * Discount rule channel mapping schema.
 * Maps discount rules to external platform discount IDs.
 *
 * @typedef {Object} DiscountRuleChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider
 * @property {string} externalDiscountId - Discount ID in external platform
 */
export declare const DiscountRuleChannelMappingSchema: z.ZodObject<{
    businessIntegrationConfigurationId: z.ZodString;
    businessIntegrationProvider: z.ZodEnum<typeof import("../type-definitions").BusinessIntegrationProvider>;
    externalDiscountId: z.ZodString;
}, z.core.$strip>;
/**
 * Discount rule schema.
 * Defines discount configurations for orders including percentage and fixed amount discounts.
 *
 * @typedef {Object} DiscountRule
 * @property {string} [locationId] - Business location where this discount applies
 * @property {string} name - Discount display name
 * @property {string} [code] - Discount code for promo codes
 * @property {DiscountScope} scope - Discount scope (order, item, shipping, set)
 * @property {DiscountType} type - Discount type (percentage, fixed)
 * @property {number} value - Discount value (percentage or fixed amount)
 * @property {string} currency - Currency code for fixed discounts
 * @property {DiscountCatalogScope} catalogScope - Catalog family eligible for the discount
 * @property {string} [externalDiscountId] - Legacy external system discount ID
 * @property {number} [minSubtotal] - Minimum order subtotal required
 * @property {string} [customerSegment] - Target customer segment
 * @property {boolean} firstOrderOnly - Whether discount is for first orders only
 * @property {number} [maxUses] - Maximum total uses allowed
 * @property {number} [maxUsesPerCustomer] - Maximum uses per customer
 * @property {boolean} isStackable - Whether discount can stack with others
 * @property {number} priority - Priority for discount application order
 * @property {number} [effectiveFrom] - Start timestamp for discount validity
 * @property {number} [effectiveTo] - End timestamp for discount validity
 * @property {boolean} isActive - Whether discount is currently active
 * @property {Array} [channelMappings] - Per-channel external discount ID mappings
 */
export declare const DiscountRuleSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    code: z.ZodOptional<z.ZodString>;
    scope: z.ZodDefault<z.ZodEnum<typeof DiscountScope>>;
    type: z.ZodDefault<z.ZodEnum<typeof DiscountType>>;
    value: z.ZodNumber;
    currency: z.ZodDefault<z.ZodString>;
    catalogScope: z.ZodDefault<z.ZodEnum<typeof DiscountCatalogScope>>;
    externalDiscountId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    minSubtotal: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    customerSegment: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    firstOrderOnly: z.ZodDefault<z.ZodBoolean>;
    maxUses: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    maxUsesPerCustomer: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    isStackable: z.ZodDefault<z.ZodBoolean>;
    priority: z.ZodDefault<z.ZodNumber>;
    effectiveFrom: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    effectiveTo: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../type-definitions").BusinessIntegrationProvider>;
        externalDiscountId: z.ZodString;
    }, z.core.$strip>>>>;
}, z.core.$strip>;
/**
 * Schema for creating a new discount rule.
 * Omits auto-generated fields.
 */
export declare const CreateDiscountRuleSchema: z.ZodObject<{
    type: z.ZodDefault<z.ZodEnum<typeof DiscountType>>;
    code: z.ZodOptional<z.ZodString>;
    value: z.ZodNumber;
    name: z.ZodString;
    isActive: z.ZodDefault<z.ZodBoolean>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../type-definitions").BusinessIntegrationProvider>;
        externalDiscountId: z.ZodString;
    }, z.core.$strip>>>>;
    externalDiscountId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    scope: z.ZodDefault<z.ZodEnum<typeof DiscountScope>>;
    currency: z.ZodDefault<z.ZodString>;
    catalogScope: z.ZodDefault<z.ZodEnum<typeof DiscountCatalogScope>>;
    minSubtotal: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    customerSegment: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    firstOrderOnly: z.ZodDefault<z.ZodBoolean>;
    maxUses: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    maxUsesPerCustomer: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    isStackable: z.ZodDefault<z.ZodBoolean>;
    priority: z.ZodDefault<z.ZodNumber>;
    effectiveFrom: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    effectiveTo: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    placement: z.ZodOptional<z.ZodObject<{
        placementIntent: z.ZodObject<{
            mode: z.ZodEnum<{
                BEGINNING: "BEGINNING";
                END: "END";
                KEEP_CURRENT: "KEEP_CURRENT";
                BEFORE_ITEM: "BEFORE_ITEM";
                AFTER_ITEM: "AFTER_ITEM";
                ABSOLUTE_INDEX: "ABSOLUTE_INDEX";
            }>;
        }, z.core.$strip>;
        anchorItemId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        absoluteIndex: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
/**
 * Schema for updating an existing discount rule.
 * All fields optional except id. Fields that carry a default on create
 * (scope, type, currency, catalogScope, firstOrderOnly, isStackable, priority,
 * isActive) accept a value but not null. Display placement is set on create only.
 */
export declare const UpdateDiscountRuleSchema: z.ZodObject<import("../utils/update-schema.utils").WithoutUpdateDefaults<{
    type: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof DiscountType>>>;
    code: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    value: z.ZodOptional<z.ZodNumber>;
    name: z.ZodOptional<z.ZodString>;
    isActive: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    channelMappings: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../type-definitions").BusinessIntegrationProvider>;
        externalDiscountId: z.ZodString;
    }, z.core.$strip>>>>>;
    externalDiscountId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    locationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    scope: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof DiscountScope>>>;
    currency: z.ZodOptional<z.ZodDefault<z.ZodString>>;
    catalogScope: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof DiscountCatalogScope>>>;
    minSubtotal: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    customerSegment: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    firstOrderOnly: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    maxUses: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    maxUsesPerCustomer: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    isStackable: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    priority: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
    effectiveFrom: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    effectiveTo: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    id: z.ZodString;
}>, z.core.$strip>;
export type DiscountRuleChannelMapping = z.infer<typeof DiscountRuleChannelMappingSchema>;
export type DiscountRule = z.infer<typeof DiscountRuleSchema>;
export type CreateDiscountRule = z.input<typeof CreateDiscountRuleSchema>;
export type UpdateDiscountRule = z.input<typeof UpdateDiscountRuleSchema>;
/**
 * Discount rule filter options.
 * @interface DiscountRuleFilters
 */
export interface DiscountRuleFilters {
    /** Text search across discount name and code */
    search?: string;
    /** Filter by business location ID */
    locationId?: string;
    /** Filter by discount code */
    code?: string;
    /** Filter by discount scope */
    scope?: DiscountScope;
    /** Filter by discount type */
    type?: DiscountType;
    /** Filter by catalog scope */
    catalogScope?: DiscountCatalogScope;
    /** Filter by stackable status */
    isStackable?: boolean;
    /** Filter by active status */
    isActive?: boolean;
}
