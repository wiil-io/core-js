import z from "zod";
import { BaseModelSchema } from "../../base.schema";
import { FieldDefinitionSchema, FieldGroupSchema } from "../../type-definitions/dynamic-fields";
import { BusinessSupportServices } from "../../type-definitions/account-definitions";
import { BusinessIntegrationChannelMappingBaseSchema } from "../../type-definitions/business-definitions";
import { withoutUpdateDefaults } from "../../utils/update-schema.utils";

/**
 * @fileoverview Organization-level appointment field configuration schema.
 * @module business-mgt/appointment-field-config
 *
 * This schema represents the **Organization Level** in the dynamic fields hierarchy:
 *
 * ```
 * Organization Level (AppointmentFieldConfigSchema) â† THIS SCHEMA
 *         â”‚
 *         â–¼ inherits via appointmentFieldConfigId
 * Service Level (ServiceAppointmentFieldConfigSchema)
 *         â”‚
 *         â–¼ stores values
 * Appointment Level (AppointmentAdditionalInfoSchema)
 * ```
 *
 * Defines the base field library that can be reused across multiple services
 * within an organization. Services can inherit fields from this configuration
 * and optionally override specific properties or add service-specific fields.
 *
 * @see ServiceAppointmentFieldConfigSchema - Service-level field customization
 * @see AppointmentAdditionalInfoSchema - Stores captured field values
 */

// ============================================================================
// CHANNEL MAPPING SCHEMA
// ============================================================================

/**
 * Per-integration external appointment field config ID mapping.
 * @typedef {Object} AppointmentFieldConfigChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID for this mapping
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider for this mapping
 * @property {string} externalFieldConfigId - External appointment field config ID for this specific channel
 */
export const AppointmentFieldConfigChannelMappingSchema = BusinessIntegrationChannelMappingBaseSchema.safeExtend({
    externalFieldConfigId: z.string().describe("External appointment field config ID for this specific channel"),
}).describe("Per-channel external appointment field config ID mapping");

// ============================================================================
// APPOINTMENT FIELD CONFIG SCHEMA
// ============================================================================

/**
 * Appointment Field Config schema.
 * Organization-level field library for appointment booking forms.
 *
 * @typedef {Object} AppointmentFieldConfig
 * @property {Array} fields - Field definitions available at organization level
 * @property {Array} groups - Logical groupings for organizing fields
 * @property {boolean} reuseDetails - Whether to reuse data for returning customers
 * @property {boolean} ensureEmail - Ensure email field is always included
 * @property {boolean} ensurePhone - Ensure phone field is always included
 * @property {BusinessSupportServices|null} [supportService] - Business support service this field configuration applies to
 * @property {AppointmentFieldConfigChannelMapping[]|null} [channelMappings] - Per-integration external field config ID mappings
 */
export const AppointmentFieldConfigSchema = BaseModelSchema.safeExtend({
    fields: z.array(FieldDefinitionSchema).default([]).describe("Array of field definitions available at the organization level. Each field has a unique fieldKey, fieldType, label, and optional validation/UI hints."),
    groups: z.array(FieldGroupSchema).default([]).describe("Logical groupings for organizing fields into sections (e.g., 'Contact Information', 'Medical History'). Each group has a groupKey, label, and optional display settings."),
    reuseDetails: z.boolean().default(false).describe("When true, captured field data can be reused across appointments for the same customer."),
    ensureEmail: z.boolean().default(false).describe("When true, ensures an email field is always included in the field configuration."),
    ensurePhone: z.boolean().default(false).describe("When true, ensures a phone field is always included in the field configuration."),
    supportService: z.enum(BusinessSupportServices).nullable().optional().describe("Business support service this field configuration applies to (e.g., appointment management)."),
    channelMappings: z.array(AppointmentFieldConfigChannelMappingSchema).nullable().optional().describe("External field config ID mappings per integration channel."),
});

// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================

/**
 * Schema for creating an appointment field config.
 * Omits auto-generated fields.
 */
export const CreateAppointmentFieldConfigSchema = AppointmentFieldConfigSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
});

/**
 * Schema for updating an appointment field config.
 * All fields optional except id (required).
 */
export const UpdateAppointmentFieldConfigSchema = withoutUpdateDefaults(CreateAppointmentFieldConfigSchema.partial().safeExtend({
    id: z.string().describe("Unique identifier of the AppointmentFieldConfig to update"),
}));

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type AppointmentFieldConfig = z.infer<typeof AppointmentFieldConfigSchema>;
export type AppointmentFieldConfigChannelMapping = z.infer<typeof AppointmentFieldConfigChannelMappingSchema>;
export type CreateAppointmentFieldConfig = z.input<typeof CreateAppointmentFieldConfigSchema>;
export type UpdateAppointmentFieldConfig = z.input<typeof UpdateAppointmentFieldConfigSchema>;

// ============================================================================
// QUERY OPTIONS
// ============================================================================

