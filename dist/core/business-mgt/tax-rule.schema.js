"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateTaxRuleSchema = exports.CreateTaxRuleSchema = exports.TaxRuleSchema = exports.TaxRuleChannelMappingSchema = void 0;
const zod_1 = require("zod");
const base_schema_1 = require("../base.schema");
const display_order_1 = require("../type-definitions/display-order");
const type_definitions_1 = require("../type-definitions");
const update_schema_utils_1 = require("../utils/update-schema.utils");
/**
 * @fileoverview Tax rule schema definitions for order pricing.
 * @module business-mgt/tax-rule
 */
// ============================================================================
// CHANNEL MAPPING SCHEMA
// ============================================================================
/**
 * Tax rule channel mapping schema.
 * Maps tax rules to external platform tax IDs.
 *
 * @typedef {Object} TaxRuleChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider
 * @property {string} externalTaxId - Tax ID in external platform
 */
exports.TaxRuleChannelMappingSchema = type_definitions_1.BusinessIntegrationChannelMappingBaseSchema.safeExtend({
    externalTaxId: zod_1.z.string().describe("External tax rule ID for this specific channel"),
}).describe("Per-channel external tax rule ID mapping");
// ============================================================================
// TAX RULE SCHEMA
// ============================================================================
/**
 * Tax rule schema.
 * Defines tax configurations for orders including percentage and fixed amount taxes.
 *
 * @typedef {Object} TaxRule
 * @property {string} [locationId] - Business location where this tax applies
 * @property {string} name - Tax display name
 * @property {TaxScope} scope - Tax scope (order, item, service, delivery)
 * @property {TaxRateType} rateType - Tax rate type (percentage, fixed)
 * @property {number} rateValue - Tax rate value
 * @property {string} currency - Currency code for fixed taxes
 * @property {TaxCatalogScope} catalogScope - Catalog family eligible for the tax
 * @property {string} [externalTaxId] - Legacy external system tax ID
 * @property {boolean} isInclusive - Whether tax is included in prices
 * @property {number} priority - Priority for tax application order
 * @property {boolean} isCompound - Whether tax compounds on other taxes
 * @property {number} [effectiveFrom] - Start timestamp for tax validity
 * @property {number} [effectiveTo] - End timestamp for tax validity
 * @property {boolean} isActive - Whether tax is currently active
 * @property {Array} [channelMappings] - Per-channel external tax ID mappings
 */
const TaxRuleFieldsSchema = base_schema_1.BaseModelSchema.safeExtend({
    locationId: zod_1.z.string().nullable().optional().describe("Optional location restriction; null applies across the organization"),
    name: zod_1.z.string().min(1).max(100).describe("Merchant-readable tax rule name"),
    scope: zod_1.z.enum(type_definitions_1.TaxScope).default(type_definitions_1.TaxScope.ORDER).describe("Transaction component to which the tax applies"),
    rateType: zod_1.z.enum(type_definitions_1.TaxRateType).default(type_definitions_1.TaxRateType.PERCENTAGE).describe("Whether rateValue is a percentage or fixed monetary amount"),
    rateValue: zod_1.z.number().nonnegative().describe("Non-negative tax rate; percentage values cannot exceed 100"),
    currency: zod_1.z.string().length(3).default("USD").describe("ISO 4217 currency code used for fixed tax amounts"),
    catalogScope: zod_1.z.enum(type_definitions_1.TaxCatalogScope).default(type_definitions_1.TaxCatalogScope.ALL).describe("Catalog family eligible for this tax rule"),
    externalTaxId: zod_1.z.string().optional().describe("Legacy external tax identifier managed by integrations"),
    isInclusive: zod_1.z.boolean().default(false).describe("Whether displayed prices already include this tax"),
    priority: zod_1.z.number().int().nonnegative().default(0).describe("Evaluation priority; lower values are evaluated first"),
    isCompound: zod_1.z.boolean().default(false).describe("Whether this tax is calculated on amounts that already include earlier taxes"),
    effectiveFrom: zod_1.z.number().int().nonnegative().nullable().optional().describe("Optional inclusive start timestamp in Unix milliseconds"),
    effectiveTo: zod_1.z.number().int().nonnegative().nullable().optional().describe("Optional inclusive end timestamp in Unix milliseconds"),
    isActive: zod_1.z.boolean().default(true).describe("Whether the rule is eligible for evaluation"),
    channelMappings: zod_1.z.array(exports.TaxRuleChannelMappingSchema).nullable().optional().describe("External tax rule ID mappings per integration channel"),
});
/**
 * Rate and effective-window rules every tax rule meets: a percentage rate cannot exceed 100,
 * and `effectiveTo` cannot precede `effectiveFrom` when both are set.
 */
function addTaxRuleTermIssues(data, ctx) {
    if (data.rateType === type_definitions_1.TaxRateType.PERCENTAGE && data.rateValue > 100) {
        ctx.addIssue({
            code: "custom",
            path: ["rateValue"],
            message: "rateValue cannot exceed 100 for percentage taxes",
        });
    }
    if (data.effectiveFrom != null && data.effectiveTo != null && data.effectiveTo < data.effectiveFrom) {
        ctx.addIssue({
            code: "custom",
            path: ["effectiveTo"],
            message: "effectiveTo must be greater than or equal to effectiveFrom",
        });
    }
}
exports.TaxRuleSchema = TaxRuleFieldsSchema.superRefine(addTaxRuleTermIssues);
// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================
const CreateTaxRuleFieldsSchema = TaxRuleFieldsSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
}).safeExtend({
    placement: display_order_1.CreateDisplayOrderPlacementSchema.optional().describe("Optional placement for display ordering"),
});
/**
 * Schema for creating a new tax rule.
 * Omits auto-generated fields. Zod drops refinements on omit/partial, so the
 * rate and effective-window rules are applied again here.
 */
exports.CreateTaxRuleSchema = CreateTaxRuleFieldsSchema.superRefine(addTaxRuleTermIssues);
/**
 * Schema for updating an existing tax rule.
 * All fields optional except id. An update carries only the fields it changes,
 * so the rate and effective-window rules are checked by the service against the
 * stored rule with the change applied.
 */
exports.UpdateTaxRuleSchema = (0, update_schema_utils_1.withoutUpdateDefaults)(CreateTaxRuleFieldsSchema.partial().safeExtend({
    id: zod_1.z.string().describe("Unique identifier of the tax rule to update"),
}));
