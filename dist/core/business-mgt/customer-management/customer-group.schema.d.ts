import z from "zod";
/**
 * @fileoverview Customer Group schema definitions for business management.
 * @module business-mgt/customer-group
 *
 * Customer groups enable segmentation for pricing tiers, discounts, and
 * payment terms (e.g., Retail, Wholesale, VIP, Gold Tier).
 */
/**
 * Default payment terms for a customer group (B2B).
 * @enum {string}
 */
export declare enum PaymentTerms {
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
    CUSTOM = "custom"
}
/**
 * Per-integration external customer group ID mapping.
 * @typedef {Object} CustomerGroupChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID for this mapping
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider for this mapping
 * @property {string} externalCustomerGroupId - External customer group ID for this specific channel
 */
export declare const CustomerGroupChannelMappingSchema: z.ZodObject<{
    businessIntegrationConfigurationId: z.ZodString;
    businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions/business-definitions").BusinessIntegrationProvider>;
    externalCustomerGroupId: z.ZodString;
}, z.core.$strip>;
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
export declare const CustomerGroupSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    name: z.ZodString;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    defaultPriceListId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    discountPercent: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    paymentTerms: z.ZodDefault<z.ZodEnum<typeof PaymentTerms>>;
    customPaymentTermsDays: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    creditLimit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    minOrderAmount: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    freeShippingThreshold: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    isDefault: z.ZodDefault<z.ZodBoolean>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    priority: z.ZodDefault<z.ZodNumber>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions/business-definitions").BusinessIntegrationProvider>;
        externalCustomerGroupId: z.ZodString;
    }, z.core.$strip>>>>;
}, z.core.$strip>;
/**
 * Schema for creating a new customer group.
 * Omits auto-generated fields.
 */
export declare const CreateCustomerGroupSchema: z.ZodObject<{
    code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    isDefault: z.ZodDefault<z.ZodBoolean>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions/business-definitions").BusinessIntegrationProvider>;
        externalCustomerGroupId: z.ZodString;
    }, z.core.$strip>>>>;
    priority: z.ZodDefault<z.ZodNumber>;
    defaultPriceListId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    discountPercent: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    paymentTerms: z.ZodDefault<z.ZodEnum<typeof PaymentTerms>>;
    customPaymentTermsDays: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    creditLimit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    minOrderAmount: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    freeShippingThreshold: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, z.core.$strip>;
/**
 * Schema for updating an existing customer group.
 * All fields optional except id (required).
 */
export declare const UpdateCustomerGroupSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    code: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    description: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    name: z.ZodOptional<z.ZodString>;
    isDefault: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    isActive: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    channelMappings: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions/business-definitions").BusinessIntegrationProvider>;
        externalCustomerGroupId: z.ZodString;
    }, z.core.$strip>>>>>;
    priority: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
    defaultPriceListId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    discountPercent: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    paymentTerms: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof PaymentTerms>>>;
    customPaymentTermsDays: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    creditLimit: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    minOrderAmount: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    freeShippingThreshold: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    id: z.ZodString;
}>, z.core.$strip>;
export type CustomerGroupChannelMapping = z.infer<typeof CustomerGroupChannelMappingSchema>;
export type CustomerGroup = z.infer<typeof CustomerGroupSchema>;
export type CreateCustomerGroup = z.input<typeof CreateCustomerGroupSchema>;
export type UpdateCustomerGroup = z.input<typeof UpdateCustomerGroupSchema>;
