import z from "zod";
import { BusinessSupportServices } from "../../type-definitions/account-definitions";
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
/**
 * Per-integration external appointment field config ID mapping.
 * @typedef {Object} AppointmentFieldConfigChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID for this mapping
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider for this mapping
 * @property {string} externalFieldConfigId - External appointment field config ID for this specific channel
 */
export declare const AppointmentFieldConfigChannelMappingSchema: z.ZodObject<{
    businessIntegrationConfigurationId: z.ZodString;
    businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions/business-definitions").BusinessIntegrationProvider>;
    externalFieldConfigId: z.ZodString;
}, z.core.$strip>;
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
export declare const AppointmentFieldConfigSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    fields: z.ZodDefault<z.ZodArray<z.ZodObject<{
        fieldKey: z.ZodString;
        fieldType: z.ZodEnum<{
            text: import("../../type-definitions/dynamic-fields").DynamicFieldType.TEXT;
            textarea: import("../../type-definitions/dynamic-fields").DynamicFieldType.TEXTAREA;
            number: import("../../type-definitions/dynamic-fields").DynamicFieldType.NUMBER;
            boolean: import("../../type-definitions/dynamic-fields").DynamicFieldType.BOOLEAN;
            date: import("../../type-definitions/dynamic-fields").DynamicFieldType.DATE;
            time: import("../../type-definitions/dynamic-fields").DynamicFieldType.TIME;
            datetime: import("../../type-definitions/dynamic-fields").DynamicFieldType.DATETIME;
            email: import("../../type-definitions/dynamic-fields").DynamicFieldType.EMAIL;
            phone: import("../../type-definitions/dynamic-fields").DynamicFieldType.PHONE;
            select: import("../../type-definitions/dynamic-fields").DynamicFieldType.SELECT;
            multiselect: import("../../type-definitions/dynamic-fields").DynamicFieldType.MULTISELECT;
        }>;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        validation: z.ZodOptional<z.ZodObject<{
            required: z.ZodOptional<z.ZodBoolean>;
            minLength: z.ZodOptional<z.ZodNumber>;
            maxLength: z.ZodOptional<z.ZodNumber>;
            min: z.ZodOptional<z.ZodNumber>;
            max: z.ZodOptional<z.ZodNumber>;
            pattern: z.ZodOptional<z.ZodString>;
            patternMessage: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        uiHints: z.ZodOptional<z.ZodObject<{
            placeholder: z.ZodOptional<z.ZodString>;
            helpText: z.ZodOptional<z.ZodString>;
            displayOrder: z.ZodOptional<z.ZodNumber>;
            width: z.ZodOptional<z.ZodEnum<{
                full: "full";
                half: "half";
                third: "third";
            }>>;
        }, z.core.$strip>>;
        options: z.ZodOptional<z.ZodArray<z.ZodObject<{
            value: z.ZodString;
            label: z.ZodString;
            displayOrder: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>>;
        defaultValue: z.ZodOptional<z.ZodAny>;
        isActive: z.ZodOptional<z.ZodBoolean>;
        condition: z.ZodOptional<z.ZodObject<{
            dependsOn: z.ZodString;
            operator: z.ZodEnum<{
                equals: "equals";
                notEquals: "notEquals";
                contains: "contains";
                isEmpty: "isEmpty";
                isNotEmpty: "isNotEmpty";
                greaterThan: "greaterThan";
                lessThan: "lessThan";
            }>;
            value: z.ZodOptional<z.ZodAny>;
        }, z.core.$strip>>;
        groupKey: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    groups: z.ZodDefault<z.ZodArray<z.ZodObject<{
        groupKey: z.ZodString;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        displayOrder: z.ZodOptional<z.ZodNumber>;
        collapsible: z.ZodOptional<z.ZodBoolean>;
        defaultCollapsed: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>>;
    reuseDetails: z.ZodDefault<z.ZodBoolean>;
    ensureEmail: z.ZodDefault<z.ZodBoolean>;
    ensurePhone: z.ZodDefault<z.ZodBoolean>;
    supportService: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof BusinessSupportServices>>>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions/business-definitions").BusinessIntegrationProvider>;
        externalFieldConfigId: z.ZodString;
    }, z.core.$strip>>>>;
}, z.core.$strip>;
/**
 * Schema for creating an appointment field config.
 * Omits auto-generated fields.
 */
export declare const CreateAppointmentFieldConfigSchema: z.ZodObject<{
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions/business-definitions").BusinessIntegrationProvider>;
        externalFieldConfigId: z.ZodString;
    }, z.core.$strip>>>>;
    fields: z.ZodDefault<z.ZodArray<z.ZodObject<{
        fieldKey: z.ZodString;
        fieldType: z.ZodEnum<{
            text: import("../../type-definitions/dynamic-fields").DynamicFieldType.TEXT;
            textarea: import("../../type-definitions/dynamic-fields").DynamicFieldType.TEXTAREA;
            number: import("../../type-definitions/dynamic-fields").DynamicFieldType.NUMBER;
            boolean: import("../../type-definitions/dynamic-fields").DynamicFieldType.BOOLEAN;
            date: import("../../type-definitions/dynamic-fields").DynamicFieldType.DATE;
            time: import("../../type-definitions/dynamic-fields").DynamicFieldType.TIME;
            datetime: import("../../type-definitions/dynamic-fields").DynamicFieldType.DATETIME;
            email: import("../../type-definitions/dynamic-fields").DynamicFieldType.EMAIL;
            phone: import("../../type-definitions/dynamic-fields").DynamicFieldType.PHONE;
            select: import("../../type-definitions/dynamic-fields").DynamicFieldType.SELECT;
            multiselect: import("../../type-definitions/dynamic-fields").DynamicFieldType.MULTISELECT;
        }>;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        validation: z.ZodOptional<z.ZodObject<{
            required: z.ZodOptional<z.ZodBoolean>;
            minLength: z.ZodOptional<z.ZodNumber>;
            maxLength: z.ZodOptional<z.ZodNumber>;
            min: z.ZodOptional<z.ZodNumber>;
            max: z.ZodOptional<z.ZodNumber>;
            pattern: z.ZodOptional<z.ZodString>;
            patternMessage: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        uiHints: z.ZodOptional<z.ZodObject<{
            placeholder: z.ZodOptional<z.ZodString>;
            helpText: z.ZodOptional<z.ZodString>;
            displayOrder: z.ZodOptional<z.ZodNumber>;
            width: z.ZodOptional<z.ZodEnum<{
                full: "full";
                half: "half";
                third: "third";
            }>>;
        }, z.core.$strip>>;
        options: z.ZodOptional<z.ZodArray<z.ZodObject<{
            value: z.ZodString;
            label: z.ZodString;
            displayOrder: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>>;
        defaultValue: z.ZodOptional<z.ZodAny>;
        isActive: z.ZodOptional<z.ZodBoolean>;
        condition: z.ZodOptional<z.ZodObject<{
            dependsOn: z.ZodString;
            operator: z.ZodEnum<{
                equals: "equals";
                notEquals: "notEquals";
                contains: "contains";
                isEmpty: "isEmpty";
                isNotEmpty: "isNotEmpty";
                greaterThan: "greaterThan";
                lessThan: "lessThan";
            }>;
            value: z.ZodOptional<z.ZodAny>;
        }, z.core.$strip>>;
        groupKey: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    groups: z.ZodDefault<z.ZodArray<z.ZodObject<{
        groupKey: z.ZodString;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        displayOrder: z.ZodOptional<z.ZodNumber>;
        collapsible: z.ZodOptional<z.ZodBoolean>;
        defaultCollapsed: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>>;
    reuseDetails: z.ZodDefault<z.ZodBoolean>;
    ensureEmail: z.ZodDefault<z.ZodBoolean>;
    ensurePhone: z.ZodDefault<z.ZodBoolean>;
    supportService: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof BusinessSupportServices>>>;
}, z.core.$strip>;
/**
 * Schema for updating an appointment field config.
 * All fields optional except id (required).
 */
export declare const UpdateAppointmentFieldConfigSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    channelMappings: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions/business-definitions").BusinessIntegrationProvider>;
        externalFieldConfigId: z.ZodString;
    }, z.core.$strip>>>>>;
    fields: z.ZodOptional<z.ZodDefault<z.ZodArray<z.ZodObject<{
        fieldKey: z.ZodString;
        fieldType: z.ZodEnum<{
            text: import("../../type-definitions/dynamic-fields").DynamicFieldType.TEXT;
            textarea: import("../../type-definitions/dynamic-fields").DynamicFieldType.TEXTAREA;
            number: import("../../type-definitions/dynamic-fields").DynamicFieldType.NUMBER;
            boolean: import("../../type-definitions/dynamic-fields").DynamicFieldType.BOOLEAN;
            date: import("../../type-definitions/dynamic-fields").DynamicFieldType.DATE;
            time: import("../../type-definitions/dynamic-fields").DynamicFieldType.TIME;
            datetime: import("../../type-definitions/dynamic-fields").DynamicFieldType.DATETIME;
            email: import("../../type-definitions/dynamic-fields").DynamicFieldType.EMAIL;
            phone: import("../../type-definitions/dynamic-fields").DynamicFieldType.PHONE;
            select: import("../../type-definitions/dynamic-fields").DynamicFieldType.SELECT;
            multiselect: import("../../type-definitions/dynamic-fields").DynamicFieldType.MULTISELECT;
        }>;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        validation: z.ZodOptional<z.ZodObject<{
            required: z.ZodOptional<z.ZodBoolean>;
            minLength: z.ZodOptional<z.ZodNumber>;
            maxLength: z.ZodOptional<z.ZodNumber>;
            min: z.ZodOptional<z.ZodNumber>;
            max: z.ZodOptional<z.ZodNumber>;
            pattern: z.ZodOptional<z.ZodString>;
            patternMessage: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        uiHints: z.ZodOptional<z.ZodObject<{
            placeholder: z.ZodOptional<z.ZodString>;
            helpText: z.ZodOptional<z.ZodString>;
            displayOrder: z.ZodOptional<z.ZodNumber>;
            width: z.ZodOptional<z.ZodEnum<{
                full: "full";
                half: "half";
                third: "third";
            }>>;
        }, z.core.$strip>>;
        options: z.ZodOptional<z.ZodArray<z.ZodObject<{
            value: z.ZodString;
            label: z.ZodString;
            displayOrder: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>>;
        defaultValue: z.ZodOptional<z.ZodAny>;
        isActive: z.ZodOptional<z.ZodBoolean>;
        condition: z.ZodOptional<z.ZodObject<{
            dependsOn: z.ZodString;
            operator: z.ZodEnum<{
                equals: "equals";
                notEquals: "notEquals";
                contains: "contains";
                isEmpty: "isEmpty";
                isNotEmpty: "isNotEmpty";
                greaterThan: "greaterThan";
                lessThan: "lessThan";
            }>;
            value: z.ZodOptional<z.ZodAny>;
        }, z.core.$strip>>;
        groupKey: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>>;
    groups: z.ZodOptional<z.ZodDefault<z.ZodArray<z.ZodObject<{
        groupKey: z.ZodString;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        displayOrder: z.ZodOptional<z.ZodNumber>;
        collapsible: z.ZodOptional<z.ZodBoolean>;
        defaultCollapsed: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>>>;
    reuseDetails: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    ensureEmail: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    ensurePhone: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    supportService: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof BusinessSupportServices>>>>;
    id: z.ZodString;
}>, z.core.$strip>;
export type AppointmentFieldConfig = z.infer<typeof AppointmentFieldConfigSchema>;
export type AppointmentFieldConfigChannelMapping = z.infer<typeof AppointmentFieldConfigChannelMappingSchema>;
export type CreateAppointmentFieldConfig = z.input<typeof CreateAppointmentFieldConfigSchema>;
export type UpdateAppointmentFieldConfig = z.input<typeof UpdateAppointmentFieldConfigSchema>;
