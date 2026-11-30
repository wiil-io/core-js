"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateDiscountRuleSchema = exports.CreateDiscountRuleSchema = exports.DiscountRuleSchema = exports.DiscountRuleChannelMappingSchema = void 0;
const zod_1 = require("zod");
const base_schema_1 = require("../base.schema");
const display_order_1 = require("../type-definitions/display-order");
const type_definitions_1 = require("../type-definitions");
const update_schema_utils_1 = require("../utils/update-schema.utils");
/**
 * @fileoverview Discount rule schema definitions for order pricing.
 * @module business-mgt/discount-rule
 */
// ============================================================================
// CHANNEL MAPPING SCHEMA
// ============================================================================
/**
 * Discount rule channel mapping schema.
 * Maps discount rules to external platform discount IDs.
 *
 * @typedef {Object} DiscountRuleChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider
 * @property {string} externalDiscountId - Discount ID in external platform
 */
exports.DiscountRuleChannelMappingSchema = type_definitions_1.BusinessIntegrationChannelMappingBaseSchema.safeExtend({
    externalDiscountId: zod_1.z.string().describe("External discount rule ID for this specific channel"),
}).describe("Per-channel external discount rule ID mapping");
// ============================================================================
// DISCOUNT RULE SCHEMA
// ============================================================================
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
exports.DiscountRuleSchema = base_schema_1.BaseModelSchema.safeExtend({
    locationId: zod_1.z.string().nullable().optional().describe("Optional location restriction; null applies across the organization"),
    name: zod_1.z.string().min(1).max(100).describe("Merchant-readable discount rule name"),
    code: zod_1.z.string().optional().describe("Optional customer- or merchant-entered discount code"),
    scope: zod_1.z.enum(type_definitions_1.DiscountScope).default(type_definitions_1.DiscountScope.ORDER).describe("Transaction component to which the discount applies"),
    type: zod_1.z.enum(type_definitions_1.DiscountType).default(type_definitions_1.DiscountType.PERCENTAGE).describe("Whether value is a percentage or fixed monetary amount"),
    value: zod_1.z.number().nonnegative().describe("Non-negative discount value; percentage values cannot exceed 100"),
    currency: zod_1.z.string().length(3).default("USD").describe("ISO 4217 currency code used for fixed discounts"),
    catalogScope: zod_1.z.enum(type_definitions_1.DiscountCatalogScope).default(type_definitions_1.DiscountCatalogScope.ALL).describe("Catalog family eligible for this discount"),
    externalDiscountId: zod_1.z.string().nullable().optional().describe("Legacy external discount identifier managed by integrations"),
    minSubtotal: zod_1.z.number().nonnegative().nullable().optional().describe("Minimum qualifying subtotal; null means no minimum"),
    customerSegment: zod_1.z.string().nullable().optional().describe("Optional customer segment required to qualify"),
    firstOrderOnly: zod_1.z.boolean().default(false).describe("Whether only a customer's first order qualifies"),
    maxUses: zod_1.z.number().int().positive().nullable().optional().describe("Optional organization-wide usage limit"),
    maxUsesPerCustomer: zod_1.z.number().int().positive().nullable().optional().describe("Optional usage limit per customer"),
    isStackable: zod_1.z.boolean().default(true).describe("Whether this discount may combine with other discounts"),
    priority: zod_1.z.number().int().nonnegative().default(0).describe("Evaluation priority; lower values are evaluated first"),
    effectiveFrom: zod_1.z.number().int().nonnegative().nullable().optional().describe("Optional inclusive start timestamp in Unix milliseconds"),
    effectiveTo: zod_1.z.number().int().nonnegative().nullable().optional().describe("Optional inclusive end timestamp in Unix milliseconds"),
    isActive: zod_1.z.boolean().default(true).describe("Whether the rule is eligible for evaluation"),
    channelMappings: zod_1.z.array(exports.DiscountRuleChannelMappingSchema).nullable().optional().describe("External discount rule ID mappings per integration channel"),
}).superRefine((data, ctx) => {
    if (data.type === type_definitions_1.DiscountType.PERCENTAGE && data.value > 100) {
        ctx.addIssue({
            code: "custom",
            path: ["value"],
            message: "value cannot exceed 100 for percentage discounts",
        });
    }
    if (data.effectiveFrom != null && data.effectiveTo != null && data.effectiveTo < data.effectiveFrom) {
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
 * Schema for creating a new discount rule.
 * Omits auto-generated fields.
 */
exports.CreateDiscountRuleSchema = exports.DiscountRuleSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
}).safeExtend({
    placement: display_order_1.CreateDisplayOrderPlacementSchema.optional().describe("Optional placement for display ordering"),
});
/**
 * Schema for updating an existing discount rule.
 * All fields optional except id. Fields that carry a default on create
 * (scope, type, currency, catalogScope, firstOrderOnly, isStackable, priority,
 * isActive) accept a value but not null. Display placement is set on create only.
 */
exports.UpdateDiscountRuleSchema = (0, update_schema_utils_1.withoutUpdateDefaults)(exports.CreateDiscountRuleSchema.omit({
    placement: true,
}).partial().safeExtend({
    id: zod_1.z.string().describe("Unique identifier of the discount rule to update"),
}));
