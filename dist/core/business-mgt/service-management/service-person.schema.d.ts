import z from "zod";
/**
 * @fileoverview Service Person schema definitions for service providers/staff.
 * @module business-mgt/service-person
 *
 * Service persons represent staff members who can be assigned to perform services.
 */
/**
 * Per-integration external service person ID mapping.
 * @typedef {Object} ServicePersonChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID for this mapping
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider for this mapping
 * @property {string} externalServicePersonId - External service person ID for this specific channel
 */
export declare const ServicePersonChannelMappingSchema: z.ZodObject<{
    businessIntegrationConfigurationId: z.ZodString;
    businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions/business-definitions").BusinessIntegrationProvider>;
    externalServicePersonId: z.ZodString;
}, z.core.$strip>;
/**
 * Service Person schema.
 * Represents a staff member or provider who can perform services.
 *
 * @typedef {Object} ServicePerson
 * @property {string} [locationId] - Location this provider is assigned to
 * @property {string} [userAccountId] - Linked user account ID
 * @property {string} name - Display name for this provider
 * @property {string} [avatar] - Provider avatar URL
 * @property {string} [description] - Provider description/bio
 * @property {Array} [skills] - Skill IDs this provider can perform
 * @property {number} [commissionPercent] - Provider commission percentage (0-100)
 * @property {string} [scheduleId] - Schedule ID for provider availability
 * @property {WeeklySchedule|null} [workingHours] - Provider working hours in the booking location's timezone; null adds no restriction
 * @property {boolean} bookableOnline - Whether customers can book online
 * @property {boolean} bookableByStaff - Whether staff can assign internally
 * @property {boolean} isActive - Whether this provider is active
 * @property {boolean|null} [showInCatalog] - Whether to show this provider in service catalog listings
 * @property {ServicePersonChannelMapping[]|null} [channelMappings] - Per-integration external service person ID mappings
 */
export declare const ServicePersonSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    userAccountId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    avatar: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    skills: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    commissionPercent: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    scheduleId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    workingHours: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodObject<{
        isOpen: z.ZodBoolean;
        startTime: z.ZodString;
        endTime: z.ZodString;
        breakTimes: z.ZodOptional<z.ZodArray<z.ZodObject<{
            start: z.ZodString;
            end: z.ZodString;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>>;
    bookableOnline: z.ZodDefault<z.ZodBoolean>;
    bookableByStaff: z.ZodDefault<z.ZodBoolean>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    showInCatalog: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions/business-definitions").BusinessIntegrationProvider>;
        externalServicePersonId: z.ZodString;
    }, z.core.$strip>>>>;
}, z.core.$strip>;
/**
 * Schema for creating a new service person.
 * Omits auto-generated fields.
 */
export declare const CreateServicePersonSchema: z.ZodObject<{
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    isActive: z.ZodDefault<z.ZodBoolean>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions/business-definitions").BusinessIntegrationProvider>;
        externalServicePersonId: z.ZodString;
    }, z.core.$strip>>>>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    userAccountId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    avatar: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
    skills: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    commissionPercent: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    scheduleId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    workingHours: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodObject<{
        isOpen: z.ZodBoolean;
        startTime: z.ZodString;
        endTime: z.ZodString;
        breakTimes: z.ZodOptional<z.ZodArray<z.ZodObject<{
            start: z.ZodString;
            end: z.ZodString;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>>;
    bookableOnline: z.ZodDefault<z.ZodBoolean>;
    bookableByStaff: z.ZodDefault<z.ZodBoolean>;
    showInCatalog: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
}, z.core.$strip>;
/**
 * Schema for updating an existing service person.
 * All fields optional except id (required).
 */
export declare const UpdateServicePersonSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    description: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    name: z.ZodOptional<z.ZodString>;
    isActive: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    channelMappings: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions/business-definitions").BusinessIntegrationProvider>;
        externalServicePersonId: z.ZodString;
    }, z.core.$strip>>>>>;
    locationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    userAccountId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    avatar: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodURL>>>;
    skills: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>>;
    commissionPercent: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    scheduleId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    workingHours: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodObject<{
        isOpen: z.ZodBoolean;
        startTime: z.ZodString;
        endTime: z.ZodString;
        breakTimes: z.ZodOptional<z.ZodArray<z.ZodObject<{
            start: z.ZodString;
            end: z.ZodString;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>>>;
    bookableOnline: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    bookableByStaff: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    showInCatalog: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodBoolean>>>;
    id: z.ZodString;
}>, z.core.$strip>;
export type ServicePerson = z.infer<typeof ServicePersonSchema>;
export type ServicePersonChannelMapping = z.infer<typeof ServicePersonChannelMappingSchema>;
export type CreateServicePerson = z.input<typeof CreateServicePersonSchema>;
export type UpdateServicePerson = z.input<typeof UpdateServicePersonSchema>;
