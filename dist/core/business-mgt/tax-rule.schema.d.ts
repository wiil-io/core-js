import { z } from "zod";
import { TaxCatalogScope, TaxRateType, TaxScope } from "../type-definitions";
/**
 * @fileoverview Tax rule schema definitions for order pricing.
 * @module business-mgt/tax-rule
 */
/**
 * Tax rule channel mapping schema.
 * Maps tax rules to external platform tax IDs.
 *
 * @typedef {Object} TaxRuleChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider
 * @property {string} externalTaxId - Tax ID in external platform
 */
export declare const TaxRuleChannelMappingSchema: z.ZodObject<{
    businessIntegrationConfigurationId: z.ZodString;
    businessIntegrationProvider: z.ZodEnum<typeof import("../type-definitions").BusinessIntegrationProvider>;
    externalTaxId: z.ZodString;
}, z.core.$strip>;
export declare const TaxRuleSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    scope: z.ZodDefault<z.ZodEnum<typeof TaxScope>>;
    rateType: z.ZodDefault<z.ZodEnum<typeof TaxRateType>>;
    rateValue: z.ZodNumber;
    currency: z.ZodDefault<z.ZodString>;
    catalogScope: z.ZodDefault<z.ZodEnum<typeof TaxCatalogScope>>;
    externalTaxId: z.ZodOptional<z.ZodString>;
    isInclusive: z.ZodDefault<z.ZodBoolean>;
    priority: z.ZodDefault<z.ZodNumber>;
    isCompound: z.ZodDefault<z.ZodBoolean>;
    effectiveFrom: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    effectiveTo: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../type-definitions").BusinessIntegrationProvider>;
        externalTaxId: z.ZodString;
    }, z.core.$strip>>>>;
}, z.core.$strip>;
/**
 * Schema for creating a new tax rule.
 * Omits auto-generated fields. Zod drops refinements on omit/partial, so the
 * rate and effective-window rules are applied again here.
 */
export declare const CreateTaxRuleSchema: z.ZodObject<{
    name: z.ZodString;
    isActive: z.ZodDefault<z.ZodBoolean>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../type-definitions").BusinessIntegrationProvider>;
        externalTaxId: z.ZodString;
    }, z.core.$strip>>>>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    scope: z.ZodDefault<z.ZodEnum<typeof TaxScope>>;
    currency: z.ZodDefault<z.ZodString>;
    catalogScope: z.ZodDefault<z.ZodEnum<typeof TaxCatalogScope>>;
    priority: z.ZodDefault<z.ZodNumber>;
    effectiveFrom: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    effectiveTo: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    externalTaxId: z.ZodOptional<z.ZodString>;
    rateType: z.ZodDefault<z.ZodEnum<typeof TaxRateType>>;
    rateValue: z.ZodNumber;
    isInclusive: z.ZodDefault<z.ZodBoolean>;
    isCompound: z.ZodDefault<z.ZodBoolean>;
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
 * Schema for updating an existing tax rule.
 * All fields optional except id. An update carries only the fields it changes,
 * so the rate and effective-window rules are checked by the service against the
 * stored rule with the change applied.
 */
export declare const UpdateTaxRuleSchema: z.ZodObject<import("../utils/update-schema.utils").WithoutUpdateDefaults<{
    name: z.ZodOptional<z.ZodString>;
    isActive: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    channelMappings: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../type-definitions").BusinessIntegrationProvider>;
        externalTaxId: z.ZodString;
    }, z.core.$strip>>>>>;
    locationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    scope: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof TaxScope>>>;
    currency: z.ZodOptional<z.ZodDefault<z.ZodString>>;
    catalogScope: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof TaxCatalogScope>>>;
    priority: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
    effectiveFrom: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    effectiveTo: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    externalTaxId: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    rateType: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof TaxRateType>>>;
    rateValue: z.ZodOptional<z.ZodNumber>;
    isInclusive: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    isCompound: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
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
export type TaxRuleChannelMapping = z.infer<typeof TaxRuleChannelMappingSchema>;
export type TaxRule = z.infer<typeof TaxRuleSchema>;
export type CreateTaxRule = z.input<typeof CreateTaxRuleSchema>;
export type UpdateTaxRule = z.input<typeof UpdateTaxRuleSchema>;
/**
 * Tax rule filter options.
 * @interface TaxRuleFilters
 */
export interface TaxRuleFilters {
    /** Text search across tax name */
    search?: string;
    /** Filter by business location ID */
    locationId?: string;
    /** Filter by tax scope */
    scope?: TaxScope;
    /** Filter by tax rate type */
    rateType?: TaxRateType;
    /** Filter by catalog scope */
    catalogScope?: TaxCatalogScope;
    /** Filter by inclusive status */
    isInclusive?: boolean;
    /** Filter by active status */
    isActive?: boolean;
}
