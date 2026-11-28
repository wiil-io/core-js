import { z } from "zod";
import { BaseModelSchema } from "../../base.schema";
import { CreateDisplayOrderPlacementSchema } from "../../type-definitions/display-order";
import { CatalogItemDraftStatusSchema } from "../../type-definitions";
import { PricingChannel, PricingRuleChannelMappingSchema, PricingRuleCommonConditionSchema } from "../pricing-rule.shared.schema";
import { withoutUpdateDefaults } from "../../utils/update-schema.utils";

/**
 * @fileoverview Product pricing rule schema definitions for promotions and discounts.
 * @module business-mgt/product-pricing-rule
 */

// ============================================================================
// CONDITION SCHEMA
// ============================================================================

/**
 * Product pricing rule condition schema.
 * Extends common pricing conditions with product set targeting.
 */
export const ProductPricingRuleConditionSchema = PricingRuleCommonConditionSchema.safeExtend({
    productSetId: z.string().min(1).describe("References ProductSet that defines which products this pricing rule applies to. The rule activates when cart contents match the set criteria."),
}).describe("Eligibility condition for a product pricing rule");

// ============================================================================
// PRICING RULE SCHEMA
// ============================================================================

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
export const ProductPricingRuleSchema = BaseModelSchema.safeExtend({
    locationId: z.string().nullable().optional().describe("Business location ID for location-specific pricing rules. Null applies to all locations."),
    name: z.string().min(1).max(120).describe("Display name for this pricing rule (e.g., 'Summer Sale 20% Off', 'Buy 2 Get 1 Free'). Shown to staff and in reports."),
    channelMappings: z.array(PricingRuleChannelMappingSchema).nullable().optional().describe("Per-channel pricing rule ID mappings for external platform synchronization."),
    discountId: z.string().min(1).describe("References DiscountRule that defines the discount type and value to apply when this rule matches."),
    condition: ProductPricingRuleConditionSchema.describe("Condition criteria that must be met for this pricing rule to apply: product set, schedule, customer segment, and channel eligibility."),
    effectiveFrom: z.number().int().nonnegative().optional().describe("Inclusive start timestamp in Unix milliseconds. Rule is inactive before this time."),
    effectiveTo: z.number().int().nonnegative().optional().describe("Inclusive end timestamp in Unix milliseconds. Rule is inactive after this time."),
    isActive: z.boolean().default(true).describe("Whether this pricing rule is currently active. Inactive rules are not applied even if conditions match. Defaults to true."),
    metadata: z.record(z.string(), z.any()).nullable().optional().describe("Additional metadata for product pricing rule-specific extensions and integrations."),
    draft: CatalogItemDraftStatusSchema.nullable().optional().describe("Pending change of the working draft; absent when the pricing rule has none."),
}).superRefine((data, ctx) => {
    if (data.effectiveFrom !== undefined && data.effectiveTo !== undefined && data.effectiveTo < data.effectiveFrom) {
        ctx.addIssue({
            code: "custom",
            path: ["effectiveTo"],
            message: "effectiveTo must be greater than or equal to effectiveFrom",
        });
    }
});

// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================

/**
 * Schema for creating a new product pricing rule.
 * Omits auto-generated fields and draft status.
 */
export const CreateProductPricingRuleSchema = ProductPricingRuleSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    draft: true,
}).safeExtend({
    placement: CreateDisplayOrderPlacementSchema.optional().describe("Optional placement for display ordering"),
});

/**
 * Schema for updating an existing product pricing rule.
 * All fields optional except id (required).
 */
export const UpdateProductPricingRuleSchema = withoutUpdateDefaults(CreateProductPricingRuleSchema.partial().safeExtend({
    id: z.string().describe("Unique identifier of the ProductPricingRule to update"),
}));

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type ProductPricingRuleCondition = z.infer<typeof ProductPricingRuleConditionSchema>;
export type ProductPricingRule = z.infer<typeof ProductPricingRuleSchema>;
export type CreateProductPricingRule = z.input<typeof CreateProductPricingRuleSchema>;
export type UpdateProductPricingRule = z.input<typeof UpdateProductPricingRuleSchema>;

// ============================================================================
// QUERY OPTIONS
// ============================================================================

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

