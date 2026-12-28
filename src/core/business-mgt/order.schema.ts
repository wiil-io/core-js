import z from "zod";
import { AddressSchema } from "../base.schema";
import { GeoCoordinatesSchema } from "./business-location.schema";
import {
    DiscountScope,
    DiscountType,
    PricingRuleAdjustmentType,
    PricingRuleApplyLevel,
    TaxRateType,
    TaxScope
} from "../type-definitions";

/**
 * @fileoverview Shared order schema definitions used across menu and product orders.
 * @module business-mgt/order
 */

// ============================================================================
// ADDRESS SCHEMA
// ============================================================================

/**
 * Order address schema.
 * Extends base address with delivery-specific instructions and map placement.
 *
 * @typedef {Object} OrderAddress
 * @property {string} [deliveryInstructions] - Special delivery instructions for couriers
 * @property {GeoCoordinates|null} [coordinates] - Latitude and longitude of the address, when known
 */
export const OrderAddress = AddressSchema.safeExtend({
    deliveryInstructions: z.string().optional().describe("Special delivery instructions (gate code, building entrance, drop-off location) for couriers and delivery personnel."),
    coordinates: GeoCoordinatesSchema.nullable().optional().describe("Latitude and longitude of the address, when known; never guessed"),
}).optional().describe("Customer address for delivery or billing");

// ============================================================================
// ORDER CUSTOMER SCHEMA
// ============================================================================

/**
 * Order customer schema.
 * Customer contact details captured on an order.
 *
 * @typedef {Object} OrderCustomer
 * @property {string} [customerId] - Customer ID if the customer is registered
 * @property {string} name - Customer's full name
 * @property {string} [phone] - Customer's phone number
 * @property {string} [email] - Customer's email address
 * @property {OrderAddress} [address] - Customer address for delivery or billing
 */
export const OrderCustomerSchema = z.object({
    customerId: z.string().optional().describe("Customer ID if the customer is registered"),
    name: z.string().min(1, "Customer name is required").describe("Customer's full name"),
    phone: z.string().optional().describe("Customer's phone number"),
    email: z.email().optional().describe("Customer's email address"),
    address: OrderAddress,
}).describe("Customer contact details captured on an order");

// ============================================================================
// APPLIED DISCOUNT SCHEMA
// ============================================================================

/**
 * Applied discount schema.
 * Captures a discount applied to an order with calculated amounts.
 *
 * @typedef {Object} AppliedDiscount
 * @property {string} [discountRuleId] - Internal discount rule ID
 * @property {string} [customerGroupId] - Customer group granting this product discount
 * @property {string} [externalDiscountId] - External system discount ID
 * @property {string} name - Discount display name
 * @property {string} [code] - Discount code if applicable
 * @property {DiscountScope} scope - Discount scope (order, item, shipping, set)
 * @property {DiscountType} type - Discount type (percentage, fixed)
 * @property {number} value - Discount value
 * @property {number} discountableAmount - Amount eligible for discount
 * @property {number} discountAmount - Calculated discount amount
 * @property {number} [lineIndex] - Priced order-line index for an ITEM discount
 * @property {number} [quantity] - Units receiving an ITEM discount
 * @property {string} [productId] - Product receiving the discount
 * @property {string} [menuItemId] - Menu item receiving the discount
 * @property {string} [variantId] - Product or menu variant receiving the discount
 * @property {boolean} isStacked - Whether this discount was stacked
 */
export const AppliedDiscountSchema = z.object({
    discountRuleId: z.string().optional().describe("Discount rule that produced this discount"),
    customerGroupId: z.string().optional().describe("Customer group granting this product discount; not a discount-rule redemption"),
    externalDiscountId: z.string().optional().describe("External system discount ID, when the discount came from an integration"),
    name: z.string().min(1).describe("Discount display name"),
    code: z.string().optional().describe("Discount code, if one was entered"),
    scope: z.enum(DiscountScope).default(DiscountScope.ORDER).describe("Transaction component the discount applied to"),
    type: z.enum(DiscountType).describe("Whether value is a percentage or a fixed amount"),
    value: z.number().nonnegative().describe("Discount value (percentage or fixed amount)"),
    discountableAmount: z.number().nonnegative().describe("Amount eligible for the discount"),
    discountAmount: z.number().nonnegative().describe("Calculated discount amount"),
    lineIndex: z.number().int().nonnegative().optional().describe("Priced order-line index for an ITEM discount"),
    quantity: z.number().int().positive().optional().describe("Units receiving an ITEM discount"),
    productId: z.string().optional().describe("Product receiving the discount"),
    menuItemId: z.string().optional().describe("Menu item receiving the discount"),
    variantId: z.string().optional().describe("Product or menu variant receiving the discount"),
    isStacked: z.boolean().default(false).describe("Whether this discount was stacked with other discounts"),
}).describe("Discount applied to an order with calculated amounts");

export type AppliedDiscount = z.infer<typeof AppliedDiscountSchema>;

// ============================================================================
// APPLIED PRICING RULE SCHEMA
// ============================================================================

/**
 * Applied pricing rule schema.
 * Captures a pricing rule applied to an order with calculated adjustments.
 *
 * @typedef {Object} AppliedPricingRule
 * @property {string} [pricingRuleId] - Internal pricing rule ID
 * @property {string} [discountRuleId] - Discount rule used by this pricing adjustment
 * @property {string} [code] - Code from the linked discount
 * @property {string} [externalPricingRuleId] - External system pricing rule ID
 * @property {string} name - Pricing rule display name
 * @property {PricingRuleApplyLevel} applyLevel - Level at which rule was applied
 * @property {PricingRuleAdjustmentType} adjustmentType - Type of price adjustment
 * @property {number} adjustmentValue - Adjustment value
 * @property {number} baseAmount - Original amount before adjustment
 * @property {number} adjustedAmount - Amount after adjustment
 * @property {number} deltaAmount - Difference (can be negative)
 * @property {number} [appliedAt] - Timestamp when rule was applied
 */
export const AppliedPricingRuleSchema = z.object({
    pricingRuleId: z.string().optional().describe("Pricing rule that produced this adjustment"),
    discountRuleId: z.string().optional().describe("Discount rule used by this pricing adjustment, retained for redemption history"),
    code: z.string().optional().describe("Code from the linked discount selected internally; not a customer-agent input"),
    externalPricingRuleId: z.string().optional().describe("External system pricing rule ID, when the rule came from an integration"),
    name: z.string().min(1).describe("Pricing rule display name"),
    applyLevel: z.enum(PricingRuleApplyLevel).default(PricingRuleApplyLevel.ORDER).describe("Whether the rule applied to an item or the whole order"),
    adjustmentType: z.enum(PricingRuleAdjustmentType).describe("Percentage, fixed reduction, or final-price override"),
    adjustmentValue: z.number().nonnegative().describe("Adjustment magnitude"),
    baseAmount: z.number().nonnegative().describe("Amount before the adjustment"),
    adjustedAmount: z.number().nonnegative().describe("Amount after the adjustment"),
    deltaAmount: z.number().describe("Difference between adjusted and base amount (can be negative)"),
    appliedAt: z.number().int().nonnegative().optional().describe("Unix timestamp when the rule was applied"),
}).describe("Pricing rule applied to an order with calculated adjustments");

export type AppliedPricingRule = z.infer<typeof AppliedPricingRuleSchema>;

// ============================================================================
// APPLIED TAX SCHEMA
// ============================================================================

/**
 * Applied tax schema.
 * Captures a tax applied to an order with calculated amounts.
 *
 * @typedef {Object} AppliedTax
 * @property {string} [taxRuleId] - Internal tax rule ID
 * @property {string} [externalTaxId] - External system tax ID
 * @property {string} [productId] - Product taxed by an ITEM-scope tax
 * @property {string} [menuItemId] - Menu item taxed by an ITEM-scope tax
 * @property {string} [businessServiceId] - Service taxed by a SERVICE-scope tax
 * @property {string} [resourceId] - Resource taxed by a reservation ORDER-scope tax
 * @property {string} [membershipPlanId] - Membership plan taxed by a membership ORDER-scope tax
 * @property {string} [variantId] - Product or menu variant taxed by an ITEM-scope tax
 * @property {string} name - Tax display name
 * @property {TaxScope} scope - Tax scope (order, item, service, delivery)
 * @property {TaxRateType} rateType - Tax rate type (percentage, fixed)
 * @property {number} rateValue - Tax rate value
 * @property {number} taxableAmount - Amount subject to tax
 * @property {number} taxAmount - Calculated tax amount
 * @property {boolean} isInclusive - Whether tax is included in prices
 */
export const AppliedTaxSchema = z.object({
    taxRuleId: z.string().optional().describe("Tax rule that produced this tax"),
    externalTaxId: z.string().optional().describe("External system tax ID, when the tax came from an integration"),
    productId: z.string().optional().describe("Product taxed by an ITEM-scope tax snapshot"),
    menuItemId: z.string().optional().describe("Menu item taxed by an ITEM-scope tax snapshot"),
    businessServiceId: z.string().optional().describe("Service taxed by a SERVICE-scope tax snapshot"),
    resourceId: z.string().optional().describe("Resource taxed by a reservation ORDER-scope tax snapshot"),
    membershipPlanId: z.string().optional().describe("Membership plan taxed by a membership ORDER-scope tax snapshot"),
    variantId: z.string().optional().describe("Product or menu variant taxed by an ITEM-scope tax snapshot"),
    name: z.string().min(1).describe("Tax display name"),
    scope: z.enum(TaxScope).default(TaxScope.ORDER).describe("Transaction component the tax applied to"),
    rateType: z.enum(TaxRateType).describe("Whether rateValue is a percentage or a fixed amount"),
    rateValue: z.number().nonnegative().describe("Tax rate value (percentage or fixed amount)"),
    taxableAmount: z.number().nonnegative().describe("Amount subject to the tax"),
    taxAmount: z.number().nonnegative().describe("Calculated tax amount"),
    isInclusive: z.boolean().default(false).describe("Whether the tax was already included in prices"),
}).describe("Tax applied to an order with calculated amounts");

export type AppliedTax = z.infer<typeof AppliedTaxSchema>;

// ============================================================================
// ORDER PRICING SCHEMA
// ============================================================================

/**
 * Order pricing schema.
 * Comprehensive pricing breakdown including subtotals, discounts, taxes, and fees.
 *
 * @typedef {Object} OrderPricing
 * @property {number} subtotal - Subtotal before tax and fees
 * @property {number} tax - Tax amount
 * @property {number} tip - Tip/gratuity amount
 * @property {number} shippingAmount - Shipping amount if applicable
 * @property {number} discount - Discount amount applied
 * @property {number} total - Final total amount
 * @property {string} currency - Currency code (ISO 4217 format)
 */
export const OrderPricingSchema = z.object({
    subtotalBeforeTax: z.number().nonnegative().optional().describe("Subtotal before tax"),
    subtotal: z.number().nonnegative().describe("Subtotal before tax and fees"),
    appliedPricingRules: z.array(AppliedPricingRuleSchema).default([]).describe("Detailed applied pricing rule breakdown"),
    totalPricingAdjustmentAmount: z.number().default(0).describe("Net adjustment amount from appliedPricingRules"),
    subtotalAfterPricingRules: z.number().nonnegative().optional().describe("Subtotal after pricing rules and before discounts"),
    appliedDiscounts: z.array(AppliedDiscountSchema).default([]).describe("Detailed applied discount breakdown"),
    totalDiscountAmount: z.number().nonnegative().default(0).describe("Total discount amount from appliedDiscounts"),
    subtotalAfterDiscount: z.number().nonnegative().optional().describe("Subtotal after discounts and before tax"),
    appliedTaxes: z.array(AppliedTaxSchema).default([]).describe("Detailed applied tax breakdown"),
    totalTaxAmount: z.number().nonnegative().default(0).describe("Total tax amount from appliedTaxes"),
    tax: z.number().nonnegative().default(0).describe("Tax amount"),
    tip: z.number().nonnegative().default(0).describe("Tip/gratuity amount"),
    shippingAmount: z.number().nonnegative().default(0).describe("Shipping amount if applicable"),
    discount: z.number().nonnegative().default(0).describe("Discount amount applied"),
    subtotalAfterTax: z.number().nonnegative().optional().describe("Subtotal after tax and before tips/shipping"),
    total: z.number().nonnegative().describe("Final total amount"),
    currency: z.string().length(3).default("USD").describe("Currency code (ISO 4217 format)")
});

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type OrderPricing = z.infer<typeof OrderPricingSchema>;
export type OrderAddress = z.infer<typeof OrderAddress>;
export type OrderCustomer = z.infer<typeof OrderCustomerSchema>;

// ============================================================================
// MENU ITEM DAYPART SCHEMA
// ============================================================================

/**
 * Menu item daypart schema.
 * Defines time-based availability windows for menu items.
 *
 * @typedef {Object} MenuItemDaypart
 * @property {string} name - Daypart name (e.g., Breakfast, Lunch)
 * @property {string} startTime - Daypart start time in HH:MM format
 * @property {string} endTime - Exclusive daypart end time in HH:MM format; 24:00 ends at midnight
 * @property {string[]} [daysOfWeek] - Optional active days (0-6, Sunday=0); omitted means every day
 */
export const MenuItemDaypartSchema = z.object({
    name: z.string().min(1).describe("Daypart name (e.g., Breakfast, Lunch)"),
    startTime: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format (HH:MM)").describe("Daypart start time in HH:MM format"),
    endTime: z.string().regex(/^(([01]?[0-9]|2[0-3]):[0-5][0-9]|24:00)$/, "Invalid time format (HH:MM or 24:00)").describe("Exclusive daypart end time in HH:MM format; 24:00 ends at midnight"),
    daysOfWeek: z.array(z.string().regex(/^[0-6]$/, "Day must be 0-6")).min(1).optional().describe("Optional active days where 0 = Sunday and 6 = Saturday; omitted means every day"),
});

export type MenuItemDaypart = z.infer<typeof MenuItemDaypartSchema>;
