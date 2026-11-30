"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateCustomerGroupSchema = exports.CreateCustomerGroupSchema = exports.CustomerGroupSchema = exports.CustomerGroupChannelMappingSchema = exports.PaymentTerms = void 0;
const zod_1 = __importDefault(require("zod"));
const base_schema_1 = require("../../base.schema");
const business_definitions_1 = require("../../type-definitions/business-definitions");
const update_schema_utils_1 = require("../../utils/update-schema.utils");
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
var PaymentTerms;
(function (PaymentTerms) {
    /** Payment due immediately */
    PaymentTerms["IMMEDIATE"] = "immediate";
    /** Payment due in 7 days */
    PaymentTerms["NET_7"] = "net_7";
    /** Payment due in 15 days */
    PaymentTerms["NET_15"] = "net_15";
    /** Payment due in 30 days */
    PaymentTerms["NET_30"] = "net_30";
    /** Payment due in 45 days */
    PaymentTerms["NET_45"] = "net_45";
    /** Payment due in 60 days */
    PaymentTerms["NET_60"] = "net_60";
    /** Payment due in 90 days */
    PaymentTerms["NET_90"] = "net_90";
    /** Custom payment terms (see customPaymentTermsDays) */
    PaymentTerms["CUSTOM"] = "custom";
})(PaymentTerms || (exports.PaymentTerms = PaymentTerms = {}));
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
exports.CustomerGroupChannelMappingSchema = business_definitions_1.BusinessIntegrationChannelMappingBaseSchema.safeExtend({
    externalCustomerGroupId: zod_1.default.string().describe("External customer group ID for this specific channel"),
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
exports.CustomerGroupSchema = base_schema_1.BaseModelSchema.safeExtend({
    name: zod_1.default.string().min(1, "Group name is required").describe("Customer group name (e.g., Retail, Wholesale, VIP, Gold Tier)"),
    description: zod_1.default.string().nullable().optional().describe("Group description"),
    code: zod_1.default.string().nullable().optional().describe("Short code for the group (e.g., WS, VIP, GOLD)"),
    // Pricing
    defaultPriceListId: zod_1.default.string().nullable().optional().describe("Default price list for this customer group"),
    discountPercent: zod_1.default.number().min(0).max(100).nullable().optional().describe("Default discount percentage for this group"),
    // Payment terms (B2B)
    paymentTerms: zod_1.default.enum(PaymentTerms).default(PaymentTerms.IMMEDIATE).describe("Default payment terms for this group"),
    customPaymentTermsDays: zod_1.default.number().int().positive().nullable().optional().describe("Custom payment terms in days (when paymentTerms is 'custom')"),
    creditLimit: zod_1.default.number().nonnegative().nullable().optional().describe("Credit limit for this group"),
    // Ordering
    minOrderAmount: zod_1.default.number().nonnegative().nullable().optional().describe("Minimum order amount for this group"),
    freeShippingThreshold: zod_1.default.number().nonnegative().nullable().optional().describe("Order amount threshold for free shipping"),
    // Status
    isDefault: zod_1.default.boolean().default(false).describe("Whether this is the default customer group"),
    isActive: zod_1.default.boolean().default(true).describe("Whether this group is active"),
    priority: zod_1.default.number().int().default(0).describe("Priority for group assignment (higher = higher priority)"),
    // Integration sync
    channelMappings: zod_1.default.array(exports.CustomerGroupChannelMappingSchema).nullable().optional().describe("Per-channel external customer group ID mappings"),
});
// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================
/**
 * Schema for creating a new customer group.
 * Omits auto-generated fields.
 */
exports.CreateCustomerGroupSchema = exports.CustomerGroupSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
});
/**
 * Schema for updating an existing customer group.
 * All fields optional except id (required).
 */
exports.UpdateCustomerGroupSchema = (0, update_schema_utils_1.withoutUpdateDefaults)(exports.CreateCustomerGroupSchema.partial().safeExtend({
    id: zod_1.default.string().describe("Unique identifier of the CustomerGroup to update"),
}));
