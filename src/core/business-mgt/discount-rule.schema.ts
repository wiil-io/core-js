import { z } from "zod";
import { BaseModelSchema } from "../base.schema";
import { CreateDisplayOrderPlacementSchema } from "../type-definitions/display-order";
import {
    BusinessIntegrationChannelMappingBaseSchema,
    DiscountCatalogScope,
    DiscountScope,
    DiscountType,
} from "../type-definitions";
import { withoutUpdateDefaults } from "../utils/update-schema.utils";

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
export const DiscountRuleChannelMappingSchema = BusinessIntegrationChannelMappingBaseSchema.safeExtend({
    externalDiscountId: z.string().describe("External discount rule ID for this specific channel"),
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
export const DiscountRuleSchema = BaseModelSchema.safeExtend({
    locationId: z.string().nullable().optional().describe("Optional location restriction; null applies across the organization"),
    name: z.string().min(1).max(100).describe("Merchant-readable discount rule name"),
    code: z.string().optional().describe("Optional customer- or merchant-entered discount code"),
    scope: z.enum(DiscountScope).default(DiscountScope.ORDER).describe("Transaction component to which the discount applies"),
    type: z.enum(DiscountType).default(DiscountType.PERCENTAGE).describe("Whether value is a percentage or fixed monetary amount"),
    value: z.number().nonnegative().describe("Non-negative discount value; percentage values cannot exceed 100"),
    currency: z.string().length(3).default("USD").describe("ISO 4217 currency code used for fixed discounts"),
    catalogScope: z.enum(DiscountCatalogScope).default(DiscountCatalogScope.ALL).describe("Catalog family eligible for this discount"),
    externalDiscountId: z.string().nullable().optional().describe("Legacy external discount identifier managed by integrations"),
    minSubtotal: z.number().nonnegative().nullable().optional().describe("Minimum qualifying subtotal; null means no minimum"),
    customerSegment: z.string().nullable().optional().describe("Optional customer segment required to qualify"),
    firstOrderOnly: z.boolean().default(false).describe("Whether only a customer's first order qualifies"),
    maxUses: z.number().int().positive().nullable().optional().describe("Optional organization-wide usage limit"),
    maxUsesPerCustomer: z.number().int().positive().nullable().optional().describe("Optional usage limit per customer"),
    isStackable: z.boolean().default(true).describe("Whether this discount may combine with other discounts"),
    priority: z.number().int().nonnegative().default(0).describe("Evaluation priority; lower values are evaluated first"),
    effectiveFrom: z.number().int().nonnegative().nullable().optional().describe("Optional inclusive start timestamp in Unix milliseconds"),
    effectiveTo: z.number().int().nonnegative().nullable().optional().describe("Optional inclusive end timestamp in Unix milliseconds"),
    isActive: z.boolean().default(true).describe("Whether the rule is eligible for evaluation"),
    channelMappings: z.array(DiscountRuleChannelMappingSchema).nullable().optional().describe("External discount rule ID mappings per integration channel"),
}).superRefine((data, ctx) => {
    if (data.type === DiscountType.PERCENTAGE && data.value > 100) {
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
export const CreateDiscountRuleSchema = DiscountRuleSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
}).safeExtend({
    placement: CreateDisplayOrderPlacementSchema.optional().describe("Optional placement for display ordering"),
});

/**
 * Schema for updating an existing discount rule.
 * All fields optional except id. Fields that carry a default on create
 * (scope, type, currency, catalogScope, firstOrderOnly, isStackable, priority,
 * isActive) accept a value but not null. Display placement is set on create only.
 */
export const UpdateDiscountRuleSchema = withoutUpdateDefaults(CreateDiscountRuleSchema.omit({
    placement: true,
}).partial().safeExtend({
    id: z.string().describe("Unique identifier of the discount rule to update"),
}));

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type DiscountRuleChannelMapping = z.infer<typeof DiscountRuleChannelMappingSchema>;
export type DiscountRule = z.infer<typeof DiscountRuleSchema>;
export type CreateDiscountRule = z.input<typeof CreateDiscountRuleSchema>;
export type UpdateDiscountRule = z.input<typeof UpdateDiscountRuleSchema>;

// ============================================================================
// QUERY OPTIONS
// ============================================================================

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
