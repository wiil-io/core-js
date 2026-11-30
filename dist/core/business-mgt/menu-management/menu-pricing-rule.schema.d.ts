import { z } from "zod";
/**
 * @fileoverview Menu pricing rule schema definitions for menu-specific discounts and promotions.
 * @module business-mgt/menu-pricing-rule
 *
 * A menu pricing rule applies a discount rule to the members of a menu set when its
 * schedule, customer segment, and sales channel conditions match.
 */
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
export declare const MenuPricingRuleConditionSchema: z.ZodObject<{
    daysOfWeek: z.ZodDefault<z.ZodArray<z.ZodNumber>>;
    startMinute: z.ZodOptional<z.ZodNumber>;
    endMinute: z.ZodOptional<z.ZodNumber>;
    customerSegmentIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    channel: z.ZodDefault<z.ZodEnum<typeof import("../pricing-rule.shared.schema").PricingChannel>>;
    menuSetId: z.ZodString;
}, z.core.$strip>;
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
export declare const MenuPricingRuleSchema: z.ZodObject<{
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
        channel: z.ZodDefault<z.ZodEnum<typeof import("../pricing-rule.shared.schema").PricingChannel>>;
        menuSetId: z.ZodString;
    }, z.core.$strip>;
    effectiveFrom: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    effectiveTo: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    draft: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        state: z.ZodEnum<typeof import("../../type-definitions").CatalogItemDraftState>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Schema for creating a new menu pricing rule.
 * Omits auto-generated and read-only fields; accepts an optional create-time placement.
 *
 * @property {CreateDisplayOrderPlacement} [placement] - Placement among the organization's menu pricing rules
 */
export declare const CreateMenuPricingRuleSchema: z.ZodObject<{
    name: z.ZodString;
    isActive: z.ZodDefault<z.ZodBoolean>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalPricingRuleId: z.ZodString;
    }, z.core.$strip>>>>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    effectiveFrom: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    effectiveTo: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    discountId: z.ZodString;
    condition: z.ZodObject<{
        daysOfWeek: z.ZodDefault<z.ZodArray<z.ZodNumber>>;
        startMinute: z.ZodOptional<z.ZodNumber>;
        endMinute: z.ZodOptional<z.ZodNumber>;
        customerSegmentIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
        channel: z.ZodDefault<z.ZodEnum<typeof import("../pricing-rule.shared.schema").PricingChannel>>;
        menuSetId: z.ZodString;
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
 * Schema for updating an existing menu pricing rule.
 * All fields optional except id; omitted fields are left unchanged.
 */
export declare const UpdateMenuPricingRuleSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    name: z.ZodOptional<z.ZodString>;
    isActive: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    channelMappings: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalPricingRuleId: z.ZodString;
    }, z.core.$strip>>>>>;
    locationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    effectiveFrom: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    effectiveTo: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    discountId: z.ZodOptional<z.ZodString>;
    condition: z.ZodOptional<z.ZodObject<{
        daysOfWeek: z.ZodDefault<z.ZodArray<z.ZodNumber>>;
        startMinute: z.ZodOptional<z.ZodNumber>;
        endMinute: z.ZodOptional<z.ZodNumber>;
        customerSegmentIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
        channel: z.ZodDefault<z.ZodEnum<typeof import("../pricing-rule.shared.schema").PricingChannel>>;
        menuSetId: z.ZodString;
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
export type MenuPricingRuleCondition = z.infer<typeof MenuPricingRuleConditionSchema>;
export type MenuPricingRule = z.infer<typeof MenuPricingRuleSchema>;
export type CreateMenuPricingRule = z.input<typeof CreateMenuPricingRuleSchema>;
export type UpdateMenuPricingRule = z.input<typeof UpdateMenuPricingRuleSchema>;
