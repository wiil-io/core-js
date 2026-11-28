import { z } from "zod";
import { BaseModelSchema } from "../../base.schema";
import { CatalogItemDraftStatusSchema, CreateDisplayOrderPlacementSchema } from "../../type-definitions";
import { PricingRuleChannelMappingSchema, PricingRuleCommonConditionSchema } from "../pricing-rule.shared.schema";
import { withoutUpdateDefaults } from "../../utils/update-schema.utils";

/**
 * @fileoverview Menu pricing rule schema definitions for menu-specific discounts and promotions.
 * @module business-mgt/menu-pricing-rule
 *
 * A menu pricing rule applies a discount rule to the members of a menu set when its
 * schedule, customer segment, and sales channel conditions match.
 */

// ============================================================================
// CONDITION SCHEMAS
// ============================================================================

/**
 * Menu pricing rule condition schema.
 * Shared schedule, segment, and channel conditions plus the menu set whose members are eligible.
 *
 * @typedef {Object} MenuPricingRuleCondition
 * @property {number[]} daysOfWeek - Eligible weekdays (0=Sunday, 6=Saturday); empty means every day
 * @property {number} [startMinute] - Start minute after midnight (0-1439)
 * @property {number} [endMinute] - End minute after midnight (0-1439); cannot precede startMinute
 * @property {string[]} [customerSegmentIds] - Eligible customer segment IDs
 * @property {PricingChannel} channel - Eligible sales channel
 * @property {string} menuSetId - Menu set whose members are eligible for this pricing rule
 */
export const MenuPricingRuleConditionSchema = PricingRuleCommonConditionSchema.safeExtend({
    menuSetId: z.string().min(1).describe("Menu set whose members are eligible for this pricing rule"),
}).describe("Eligibility condition for a menu pricing rule");

// ============================================================================
// MENU PRICING RULE SCHEMA
// ============================================================================

/**
 * Menu pricing rule schema.
 * Applies a discount rule to a menu set's members when its conditions match.
 *
 * @typedef {Object} MenuPricingRule
 * @property {string} [locationId] - Optional location restriction
 * @property {string} name - Pricing rule name
 * @property {PricingRuleChannelMapping[]} [channelMappings] - Per-channel mappings
 * @property {string} discountId - Discount rule applied when the condition matches
 * @property {MenuPricingRuleCondition} condition - Conditions for rule application
 * @property {number} [effectiveFrom] - Inclusive start timestamp (Unix seconds)
 * @property {number} [effectiveTo] - Inclusive end timestamp (Unix seconds)
 * @property {boolean} isActive - Whether this rule is active
 * @property {CatalogItemDraftStatus} [draft] - Pending change of the working draft (read-only)
 */
export const MenuPricingRuleSchema = BaseModelSchema.safeExtend({
    locationId: z.string().nullable().optional().describe("Optional location restriction; null applies across the organization"),
    name: z.string().min(1).max(120).describe("Merchant-readable pricing rule name"),
    channelMappings: z.array(PricingRuleChannelMappingSchema).nullable().optional().describe("Per-channel pricing rule ID mappings"),
    discountId: z.string().min(1).describe("Discount rule applied when this pricing condition matches"),
    condition: MenuPricingRuleConditionSchema.describe("Menu set, schedule, segment, and channel eligibility"),
    effectiveFrom: z.number().int().nonnegative().nullable().optional().describe("Optional inclusive start timestamp in Unix seconds"),
    effectiveTo: z.number().int().nonnegative().nullable().optional().describe("Optional inclusive end timestamp in Unix seconds"),
    isActive: z.boolean().default(true).describe("Whether the rule is eligible for evaluation. Defaults to true."),
    draft: CatalogItemDraftStatusSchema.nullable().optional().describe("Pending change of the working draft; absent when the rule has none. Read-only."),
}).superRefine((data, ctx) => {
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
 * Schema for creating a new menu pricing rule.
 * Omits auto-generated and read-only fields; accepts an optional create-time placement.
 *
 * @property {CreateDisplayOrderPlacement} [placement] - Placement among the organization's menu pricing rules
 */
export const CreateMenuPricingRuleSchema = MenuPricingRuleSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    draft: true,
}).safeExtend({
    placement: CreateDisplayOrderPlacementSchema.optional().describe("Optional placement among menu pricing rules"),
});

/**
 * Schema for updating an existing menu pricing rule.
 * All fields optional except id; omitted fields are left unchanged.
 */
export const UpdateMenuPricingRuleSchema = withoutUpdateDefaults(CreateMenuPricingRuleSchema.partial().safeExtend({
    id: z.string().describe("ID of the menu pricing rule to update"),
}));

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type MenuPricingRuleCondition = z.infer<typeof MenuPricingRuleConditionSchema>;
export type MenuPricingRule = z.infer<typeof MenuPricingRuleSchema>;
export type CreateMenuPricingRule = z.input<typeof CreateMenuPricingRuleSchema>;
export type UpdateMenuPricingRule = z.input<typeof UpdateMenuPricingRuleSchema>;
