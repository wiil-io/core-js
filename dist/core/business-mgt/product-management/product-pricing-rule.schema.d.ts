import { z } from "zod";
import { PricingChannel } from "../pricing-rule.shared.schema";
/**
 * @fileoverview Product pricing rule schema definitions for promotions and discounts.
 * @module business-mgt/product-pricing-rule
 */
/**
 * Product pricing rule condition schema.
 * Extends common pricing conditions with product set targeting.
 */
export declare const ProductPricingRuleConditionSchema: z.ZodObject<{
    daysOfWeek: z.ZodDefault<z.ZodArray<z.ZodNumber>>;
    startMinute: z.ZodOptional<z.ZodNumber>;
    endMinute: z.ZodOptional<z.ZodNumber>;
    customerSegmentIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    channel: z.ZodDefault<z.ZodEnum<typeof PricingChannel>>;
    productSetId: z.ZodString;
}, z.core.$strip>;
/**
 * Product pricing rule schema.
 * Defines promotional pricing logic applied to product orders.
 *
 * @typedef {Object} ProductPricingRule
 * @property {string} [locationId] - Location restriction; null applies to all locations
 * @property {string} name - Pricing rule name
 * @property {Array} [channelMappings] - Per-channel external pricing rule ID mappings
 * @property {string} discountId - Discount rule applied when the condition matches
 * @property {Object} condition - Product set, schedule, segment, and channel eligibility
 * @property {number} [effectiveFrom] - Inclusive start timestamp
 * @property {number} [effectiveTo] - Inclusive end timestamp
 * @property {boolean} isActive - Whether the rule is eligible for evaluation
 * @property {Object} [metadata] - Additional metadata
 * @property {Object} [draft] - Pending working-draft change, if any
 */
export declare const ProductPricingRuleSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalPricingRuleId: z.ZodString;
    }, z.core.$strip>>>>;
    discountId: z.ZodString;
    condition: z.ZodObject<{
        daysOfWeek: z.ZodDefault<z.ZodArray<z.ZodNumber>>;
        startMinute: z.ZodOptional<z.ZodNumber>;
        endMinute: z.ZodOptional<z.ZodNumber>;
        customerSegmentIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
        channel: z.ZodDefault<z.ZodEnum<typeof PricingChannel>>;
        productSetId: z.ZodString;
    }, z.core.$strip>;
    effectiveFrom: z.ZodOptional<z.ZodNumber>;
    effectiveTo: z.ZodOptional<z.ZodNumber>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    draft: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        state: z.ZodEnum<typeof import("../../type-definitions").CatalogItemDraftState>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Schema for creating a new product pricing rule.
 * Omits auto-generated fields and draft status.
 */
export declare const CreateProductPricingRuleSchema: z.ZodObject<{
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    name: z.ZodString;
    isActive: z.ZodDefault<z.ZodBoolean>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalPricingRuleId: z.ZodString;
    }, z.core.$strip>>>>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    effectiveFrom: z.ZodOptional<z.ZodNumber>;
    effectiveTo: z.ZodOptional<z.ZodNumber>;
    discountId: z.ZodString;
    condition: z.ZodObject<{
        daysOfWeek: z.ZodDefault<z.ZodArray<z.ZodNumber>>;
        startMinute: z.ZodOptional<z.ZodNumber>;
        endMinute: z.ZodOptional<z.ZodNumber>;
        customerSegmentIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
        channel: z.ZodDefault<z.ZodEnum<typeof PricingChannel>>;
        productSetId: z.ZodString;
    }, z.core.$strip>;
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
 * Schema for updating an existing product pricing rule.
 * All fields optional except id (required).
 */
export declare const UpdateProductPricingRuleSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    metadata: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>>;
    name: z.ZodOptional<z.ZodString>;
    isActive: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    channelMappings: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalPricingRuleId: z.ZodString;
    }, z.core.$strip>>>>>;
    locationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    effectiveFrom: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    effectiveTo: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    discountId: z.ZodOptional<z.ZodString>;
    condition: z.ZodOptional<z.ZodObject<{
        daysOfWeek: z.ZodDefault<z.ZodArray<z.ZodNumber>>;
        startMinute: z.ZodOptional<z.ZodNumber>;
        endMinute: z.ZodOptional<z.ZodNumber>;
        customerSegmentIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
        channel: z.ZodDefault<z.ZodEnum<typeof PricingChannel>>;
        productSetId: z.ZodString;
    }, z.core.$strip>>;
    placement: z.ZodOptional<z.ZodOptional<z.ZodObject<{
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
    }, z.core.$strip>>>;
    id: z.ZodString;
}>, z.core.$strip>;
export type ProductPricingRuleCondition = z.infer<typeof ProductPricingRuleConditionSchema>;
export type ProductPricingRule = z.infer<typeof ProductPricingRuleSchema>;
export type CreateProductPricingRule = z.input<typeof CreateProductPricingRuleSchema>;
export type UpdateProductPricingRule = z.input<typeof UpdateProductPricingRuleSchema>;
/**
 * Product pricing rule filter options.
 * @interface ProductPricingRuleFilters
 */
export interface ProductPricingRuleFilters {
    /** Text search across rule name */
    search?: string;
    /** Filter by location ID */
    locationId?: string;
    /** Filter by pricing channel */
    channel?: PricingChannel;
    /** Filter by active status */
    isActive?: boolean;
}
