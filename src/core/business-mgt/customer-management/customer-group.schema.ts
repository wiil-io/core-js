import z from "zod";
import { BaseModelSchema } from "../../base.schema";
import { BusinessIntegrationChannelMappingBaseSchema } from "../../type-definitions/business-definitions";
import { withoutUpdateDefaults } from "../../utils/update-schema.utils";

/**
 * @fileoverview Customer Group schema definitions for business management.
 * @module business-mgt/customer-group
 *
 * Customer groups enable segmentation for pricing tiers, discounts, and
 * payment terms (e.g., Retail, Wholesale, VIP, Gold Tier).
 */

// ============================================================================
// ENUMS
// ============================================================================

/**
 * Default payment terms for a customer group (B2B).
 * @enum {string}
 */
export enum PaymentTerms {
    /** Payment due immediately */
    IMMEDIATE = "immediate",
    /** Payment due in 7 days */
    NET_7 = "net_7",
    /** Payment due in 15 days */
    NET_15 = "net_15",
    /** Payment due in 30 days */
    NET_30 = "net_30",
    /** Payment due in 45 days */
    NET_45 = "net_45",
    /** Payment due in 60 days */
    NET_60 = "net_60",
    /** Payment due in 90 days */
    NET_90 = "net_90",
    /** Custom payment terms (see customPaymentTermsDays) */
    CUSTOM = "custom",
}

// ============================================================================
// CHANNEL MAPPING SCHEMA
// ============================================================================

/**
 * Per-integration external customer group ID mapping.
 * @typedef {Object} CustomerGroupChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID for this mapping
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider for this mapping
 * @property {string} externalCustomerGroupId - External customer group ID for this specific channel
 */
export const CustomerGroupChannelMappingSchema = BusinessIntegrationChannelMappingBaseSchema.safeExtend({
    externalCustomerGroupId: z.string().describe("External customer group ID for this specific channel"),
}).describe("Per-channel external customer group ID mapping");

// ============================================================================
// CUSTOMER GROUP SCHEMA
// ============================================================================

/**
 * Customer Group schema.
 * Groups customers for pricing tiers, discounts, and payment terms.
 *
 * @typedef {Object} CustomerGroup
 * @property {string} name - Group name (e.g., Retail, Wholesale, VIP)
 * @property {string|null} [description] - Group description
 * @property {string|null} [code] - Short code (e.g., WS, VIP, GOLD)
 * @property {string|null} [defaultPriceListId] - Default price list for this group
 * @property {number|null} [discountPercent] - Default discount percentage (0-100)
 * @property {PaymentTerms} paymentTerms - Default payment terms
 * @property {number|null} [customPaymentTermsDays] - Custom payment terms in days (when paymentTerms is custom)
 * @property {number|null} [creditLimit] - Credit limit for this group
 * @property {number|null} [minOrderAmount] - Minimum order amount for this group
 * @property {number|null} [freeShippingThreshold] - Order amount threshold for free shipping
 * @property {boolean} isDefault - Whether this is the default group
 * @property {boolean} isActive - Whether this group is active
 * @property {number} priority - Priority for group assignment (higher = higher priority)
 * @property {CustomerGroupChannelMapping[]|null} [channelMappings] - Per-integration external group ID mappings
 */
export const CustomerGroupSchema = BaseModelSchema.safeExtend({
    name: z.string().min(1, "Group name is required").describe("Customer group name (e.g., Retail, Wholesale, VIP, Gold Tier)"),
    description: z.string().nullable().optional().describe("Group description"),
    code: z.string().nullable().optional().describe("Short code for the group (e.g., WS, VIP, GOLD)"),

    // Pricing
    defaultPriceListId: z.string().nullable().optional().describe("Default price list for this customer group"),
    discountPercent: z.number().min(0).max(100).nullable().optional().describe("Default discount percentage for this group"),

    // Payment terms (B2B)
    paymentTerms: z.enum(PaymentTerms).default(PaymentTerms.IMMEDIATE).describe("Default payment terms for this group"),
    customPaymentTermsDays: z.number().int().positive().nullable().optional().describe("Custom payment terms in days (when paymentTerms is 'custom')"),
    creditLimit: z.number().nonnegative().nullable().optional().describe("Credit limit for this group"),

    // Ordering
    minOrderAmount: z.number().nonnegative().nullable().optional().describe("Minimum order amount for this group"),
    freeShippingThreshold: z.number().nonnegative().nullable().optional().describe("Order amount threshold for free shipping"),

    // Status
    isDefault: z.boolean().default(false).describe("Whether this is the default customer group"),
    isActive: z.boolean().default(true).describe("Whether this group is active"),
    priority: z.number().int().default(0).describe("Priority for group assignment (higher = higher priority)"),

    // Integration sync
    channelMappings: z.array(CustomerGroupChannelMappingSchema).nullable().optional().describe("Per-channel external customer group ID mappings"),
});

// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================

/**
 * Schema for creating a new customer group.
 * Omits auto-generated fields.
 */
export const CreateCustomerGroupSchema = CustomerGroupSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
});

/**
 * Schema for updating an existing customer group.
 * All fields optional except id (required).
 */
export const UpdateCustomerGroupSchema = withoutUpdateDefaults(CreateCustomerGroupSchema.partial().safeExtend({
    id: z.string().describe("Unique identifier of the CustomerGroup to update"),
}));

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type CustomerGroupChannelMapping = z.infer<typeof CustomerGroupChannelMappingSchema>;
export type CustomerGroup = z.infer<typeof CustomerGroupSchema>;
export type CreateCustomerGroup = z.input<typeof CreateCustomerGroupSchema>;
export type UpdateCustomerGroup = z.input<typeof UpdateCustomerGroupSchema>;
