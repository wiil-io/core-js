"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateProductPricingRuleSchema = exports.CreateProductPricingRuleSchema = exports.ProductPricingRuleSchema = exports.ProductPricingRuleConditionSchema = void 0;
const zod_1 = require("zod");
const base_schema_1 = require("../../base.schema");
const display_order_1 = require("../../type-definitions/display-order");
const type_definitions_1 = require("../../type-definitions");
const pricing_rule_shared_schema_1 = require("../pricing-rule.shared.schema");
const update_schema_utils_1 = require("../../utils/update-schema.utils");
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
exports.ProductPricingRuleConditionSchema = pricing_rule_shared_schema_1.PricingRuleCommonConditionSchema.safeExtend({
    productSetId: zod_1.z.string().min(1).describe("References ProductSet that defines which products this pricing rule applies to. The rule activates when cart contents match the set criteria."),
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
exports.ProductPricingRuleSchema = base_schema_1.BaseModelSchema.safeExtend({
    locationId: zod_1.z.string().nullable().optional().describe("Business location ID for location-specific pricing rules. Null applies to all locations."),
    name: zod_1.z.string().min(1).max(120).describe("Display name for this pricing rule (e.g., 'Summer Sale 20% Off', 'Buy 2 Get 1 Free'). Shown to staff and in reports."),
    channelMappings: zod_1.z.array(pricing_rule_shared_schema_1.PricingRuleChannelMappingSchema).nullable().optional().describe("Per-channel pricing rule ID mappings for external platform synchronization."),
    discountId: zod_1.z.string().min(1).describe("References DiscountRule that defines the discount type and value to apply when this rule matches."),
    condition: exports.ProductPricingRuleConditionSchema.describe("Condition criteria that must be met for this pricing rule to apply: product set, schedule, customer segment, and channel eligibility."),
    effectiveFrom: zod_1.z.number().int().nonnegative().optional().describe("Inclusive start timestamp in Unix milliseconds. Rule is inactive before this time."),
    effectiveTo: zod_1.z.number().int().nonnegative().optional().describe("Inclusive end timestamp in Unix milliseconds. Rule is inactive after this time."),
    isActive: zod_1.z.boolean().default(true).describe("Whether this pricing rule is currently active. Inactive rules are not applied even if conditions match. Defaults to true."),
    metadata: zod_1.z.record(zod_1.z.string(), zod_1.z.any()).nullable().optional().describe("Additional metadata for product pricing rule-specific extensions and integrations."),
    draft: type_definitions_1.CatalogItemDraftStatusSchema.nullable().optional().describe("Pending change of the working draft; absent when the pricing rule has none."),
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
exports.CreateProductPricingRuleSchema = exports.ProductPricingRuleSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    draft: true,
}).safeExtend({
    placement: display_order_1.CreateDisplayOrderPlacementSchema.optional().describe("Optional placement for display ordering"),
});
/**
 * Schema for updating an existing product pricing rule.
 * All fields optional except id (required).
 */
exports.UpdateProductPricingRuleSchema = (0, update_schema_utils_1.withoutUpdateDefaults)(exports.CreateProductPricingRuleSchema.partial().safeExtend({
    id: zod_1.z.string().describe("Unique identifier of the ProductPricingRule to update"),
}));
