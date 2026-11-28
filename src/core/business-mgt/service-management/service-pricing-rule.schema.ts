import z from "zod";
import { BaseModelSchema } from "../../base.schema";
import { CreateDisplayOrderPlacementSchema } from "../../type-definitions/display-order";
import { CatalogItemDraftStatusSchema } from "../../type-definitions/business-definitions";
import {
    PricingChannel,
    PricingRuleActionSchema,
    PricingRuleAdjustmentType,
    PricingRuleApplyLevel,
    PricingRuleChannelMappingSchema,
    PricingRuleCommonConditionSchema,
} from "../pricing-rule.shared.schema";
import { withoutUpdateDefaults } from "../../utils/update-schema.utils";

/**
 * @fileoverview Service Pricing Rule schema definitions.
 * @module business-mgt/service-pricing-rule
 *
 * Service pricing rules define conditional pricing adjustments for services.
 * Supports time-based promotions, channel-specific pricing, and service targeting.
 */

// ============================================================================
// SERVICE PRICING RULE CONDITION SCHEMA
// ============================================================================

/**
 * Service pricing rule condition schema.
 * Extends common pricing conditions with service-specific targeting.
 *
 * @typedef {Object} ServicePricingRuleCondition
 * @property {boolean} allServices - Apply to all services
 * @property {string[]} serviceIdsAny - Apply if any of these services match
 * @property {string[]} serviceIdsAll - Apply only if all these services are present
 */
export const ServicePricingRuleConditionSchema = PricingRuleCommonConditionSchema.safeExtend({
    allServices: z.boolean().default(false).describe("Whether every service is eligible; cannot be combined with service ID selectors"),
    serviceIdsAny: z.array(z.string()).default([]).describe("Apply if any of these service IDs match"),
    serviceIdsAll: z.array(z.string()).default([]).describe("Apply only if all these service IDs are present"),
}).superRefine((data, ctx) => {
    const hasServiceSelectors = data.serviceIdsAny.length > 0 || data.serviceIdsAll.length > 0;
    if (data.allServices && hasServiceSelectors) {
        ctx.addIssue({
            code: "custom",
            path: ["allServices"],
            message: "allServices cannot be combined with serviceIdsAny/serviceIdsAll",
        });
    }
});

// ============================================================================
// SERVICE PRICING RULE SCHEMA
// ============================================================================

/**
 * Service Pricing Rule schema.
 * Defines a pricing rule for service-based pricing adjustments.
 *
 * @typedef {Object} ServicePricingRule
 * @property {string} [locationId] - Location scope (null for all locations)
 * @property {string} name - Rule display name
 * @property {string} applyLevel - Apply per ITEM or to the ORDER
 * @property {boolean} isStackable - Whether rule can stack with others
 * @property {number} priority - Evaluation priority (lower values are evaluated first)
 * @property {Array} [channelMappings] - Per-integration external rule ID mappings
 * @property {Object} condition - Rule matching conditions
 * @property {Object} action - Pricing adjustment action
 * @property {number|null} [effectiveFrom] - Inclusive UTC start timestamp in Unix seconds
 * @property {number|null} [effectiveTo] - Inclusive UTC end timestamp in Unix seconds
 * @property {boolean} isActive - Whether rule is active
 * @property {CatalogItemDraftStatus|null} [draft] - Pending working-draft change (read-only)
 */
export const ServicePricingRuleSchema = BaseModelSchema.safeExtend({
    locationId: z.string().nullable().optional().describe("Location ID scope. Null for all locations."),
    name: z.string().min(1).max(120).describe("Rule display name"),
    applyLevel: z.enum(PricingRuleApplyLevel).default(PricingRuleApplyLevel.ORDER).describe("Whether the adjustment applies per service item (ITEM) or to the order (ORDER)"),
    isStackable: z.boolean().default(true).describe("Whether this rule can stack with other rules"),
    priority: z.number().int().nonnegative().default(0).describe("Evaluation priority; lower values are evaluated first"),
    channelMappings: z.array(PricingRuleChannelMappingSchema).nullable().optional().describe("Per-channel external pricing rule ID mappings"),
    condition: ServicePricingRuleConditionSchema.default({
        allServices: false,
        serviceIdsAny: [],
        serviceIdsAll: [],
        daysOfWeek: [],
        channel: PricingChannel.ALL,
    }).describe("Rule matching conditions"),
    action: PricingRuleActionSchema.describe("Pricing adjustment action"),
    effectiveFrom: z.number().int().nonnegative().nullable().optional().describe("Optional inclusive UTC start timestamp in Unix seconds"),
    effectiveTo: z.number().int().nonnegative().nullable().optional().describe("Optional inclusive UTC end timestamp in Unix seconds"),
    isActive: z.boolean().default(true).describe("Whether this rule is currently active"),
    draft: CatalogItemDraftStatusSchema.nullable().optional().describe("Pending change of the working draft; absent when the rule has none. Read-only."),
}).superRefine((data, ctx) => {
    if (data.action.adjustmentType === PricingRuleAdjustmentType.PERCENTAGE && data.action.adjustmentValue > 100) {
        ctx.addIssue({
            code: "custom",
            path: ["action", "adjustmentValue"],
            message: "adjustmentValue cannot exceed 100 for percentage adjustments",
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
 * Schema for creating a new service pricing rule.
 * Omits auto-generated and server-managed fields, includes optional placement for ordering.
 */
export const CreateServicePricingRuleSchema = ServicePricingRuleSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    draft: true,
}).safeExtend({
    placement: CreateDisplayOrderPlacementSchema.optional().describe("Optional placement for display ordering"),
});

/**
 * Schema for updating an existing service pricing rule.
 * All fields optional except id (required).
 */
export const UpdateServicePricingRuleSchema = withoutUpdateDefaults(CreateServicePricingRuleSchema.partial().safeExtend({
    id: z.string().describe("Unique identifier of the ServicePricingRule to update"),
}));

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type ServicePricingRuleCondition = z.infer<typeof ServicePricingRuleConditionSchema>;
export type ServicePricingRule = z.infer<typeof ServicePricingRuleSchema>;
export type CreateServicePricingRule = z.input<typeof CreateServicePricingRuleSchema>;
export type UpdateServicePricingRule = z.input<typeof UpdateServicePricingRuleSchema>;

// ============================================================================
// QUERY OPTIONS
// ============================================================================

/**
 * Service pricing rule filter options.
 * @interface ServicePricingRuleFilters
 */
export interface ServicePricingRuleFilters {
    /** Text search across name */
    search?: string;
    /** Filter by location ID */
    locationId?: string;
    /** Filter by apply level */
    applyLevel?: PricingRuleApplyLevel;
    /** Filter by pricing channel */
    channel?: PricingChannel;
    /** Filter by stackability */
    isStackable?: boolean;
    /** Filter by active status */
    isActive?: boolean;
}

