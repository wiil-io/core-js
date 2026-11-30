import z from "zod";
import { BestTimeToCall, PreferredContactMethod } from "../../type-definitions";
/**
 * @fileoverview Customer schema definitions for business management.
 * @module business-mgt/customer
 *
 * Customers represent individual customer records with contact information,
 * preferences, and custom fields for business-specific data.
 */
/**
 * Priority level for customer calls and support.
 * @enum {string}
 */
export declare enum CallPriority {
    HIGH = "high",
    MEDIUM = "medium",
    LOW = "low"
}
/**
 * Customer gender, recorded only when the customer chose to share it.
 * @enum {string}
 */
export declare enum CustomerGender {
    FEMALE = "female",
    MALE = "male",
    NON_BINARY = "non_binary",
    OTHER = "other",
    PREFER_NOT_TO_SAY = "prefer_not_to_say"
}
/**
 * Whether a person is still a lead or already a customer.
 * @enum {string}
 */
export declare enum CustomerLifecycleStage {
    LEAD = "lead",
    CUSTOMER = "customer"
}
/**
 * Emergency contact for a customer.
 * @typedef {Object} CustomerEmergencyContact
 * @property {string} name - Emergency contact's name (1-120 characters)
 * @property {string} phone - Emergency contact's phone number (E.164 format)
 * @property {string|null} [relationship] - Relationship to the customer (1-60 characters)
 */
export declare const CustomerEmergencyContactSchema: z.ZodObject<{
    name: z.ZodString;
    phone: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
    relationship: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
/**
 * Per-integration external customer ID mapping.
 * @typedef {Object} CustomerChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID for this mapping
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider for this mapping
 * @property {string} externalCustomerId - External customer ID for this specific channel
 */
export declare const CustomerChannelMappingSchema: z.ZodObject<{
    businessIntegrationConfigurationId: z.ZodString;
    businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
    externalCustomerId: z.ZodString;
}, z.core.$strip>;
/**
 * Customer schema.
 * Individual customer record with contact info and preferences.
 *
 * @typedef {Object} Customer
 * @property {string|null} [customerId] - External system customer ID
 * @property {string|null} [customerGroupId] - Customer group for pricing/terms
 * @property {string|null} [phone_number] - Primary phone number (E.164 format)
 * @property {string|null} [firstname] - Customer's first name
 * @property {string|null} [lastname] - Customer's last name
 * @property {string|null} [photoUrl] - Customer profile photo URL
 * @property {string|null} [dateOfBirth] - Date of birth (YYYY-MM-DD)
 * @property {string} [company] - Company name for business customers
 * @property {string} [timezone] - Customer's timezone (IANA format)
 * @property {string} [email] - Primary email address
 * @property {string} preferred_language - Preferred language (ISO 639-1)
 * @property {CallPriority} call_priority - Priority level for customer calls
 * @property {PreferredContactMethod} preferred_contact_method - Preferred contact method
 * @property {BestTimeToCall} [best_time_to_call] - Best time for phone contact
 * @property {string} [notes] - Internal staff notes
 * @property {string[]} [tags] - Categorization labels
 * @property {Object} [custom_fields] - Business-specific custom fields
 * @property {string|null} [channelId] - Channel where customer was created
 * @property {Address} [address] - Primary physical address
 * @property {boolean} isValidatedNames - Whether names are verified
 * @property {string|null} [nickname] - Name the customer prefers to be called
 * @property {CustomerGender|null} [gender] - Customer's gender, only when shared by the customer
 * @property {CustomerEmergencyContact|null} [emergencyContact] - Who to contact in an emergency
 * @property {string|null} [referralSource] - How the customer heard about the business
 * @property {string|null} [referredByCustomerId] - Existing customer who referred this customer
 * @property {string|null} [assignedUserAccountId] - Team member responsible for this customer
 * @property {CustomerLifecycleStage} [lifecycleStage] - Lead or customer; absent means customer
 * @property {string|null} [customerSince] - Date the person became a customer (YYYY-MM-DD)
 * @property {CustomerChannelMapping[]|null} [channelMappings] - Per-integration external customer ID mappings
 * @property {boolean} isVerified - Whether the customer completed a payment with the organization (read-only)
 * @property {number|null} [emailVerifiedAt] - When the customer proved ownership of the email (read-only)
 * @property {number|null} [paymentVerifiedAt] - When a successful payment verified the customer (read-only)
 * @property {boolean} [isAnonymized] - Whether identifying data has been irreversibly anonymized (read-only)
 * @property {number|null} [anonymizedAt] - When the customer data was anonymized (read-only)
 * @property {string|null} [resolvedCustomerId] - Customer this record was verified to be (read-only)
 * @property {number|null} [resolvedAt] - When this record was resolved to another customer (read-only)
 */
export declare const CustomerSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    customerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    customerGroupId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    phone_number: z.ZodOptional<z.ZodNullable<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>>>;
    firstname: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    lastname: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    photoUrl: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
    dateOfBirth: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    company: z.ZodOptional<z.ZodString>;
    timezone: z.ZodOptional<z.ZodString>;
    email: z.ZodOptional<z.ZodEmail>;
    preferred_language: z.ZodDefault<z.ZodString>;
    call_priority: z.ZodDefault<z.ZodEnum<typeof CallPriority>>;
    preferred_contact_method: z.ZodDefault<z.ZodEnum<typeof PreferredContactMethod>>;
    best_time_to_call: z.ZodOptional<z.ZodEnum<typeof BestTimeToCall>>;
    notes: z.ZodOptional<z.ZodString>;
    tags: z.ZodOptional<z.ZodArray<z.ZodString>>;
    custom_fields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    channelId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    address: z.ZodOptional<z.ZodObject<{
        street: z.ZodString;
        street2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        city: z.ZodString;
        state: z.ZodString;
        postalCode: z.ZodString;
        country: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
    }, z.core.$strip>>;
    isValidatedNames: z.ZodDefault<z.ZodBoolean>;
    nickname: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    gender: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof CustomerGender>>>;
    emergencyContact: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        name: z.ZodString;
        phone: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
        relationship: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>;
    referralSource: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    referredByCustomerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    assignedUserAccountId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    lifecycleStage: z.ZodOptional<z.ZodEnum<typeof CustomerLifecycleStage>>;
    customerSince: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalCustomerId: z.ZodString;
    }, z.core.$strip>>>>;
    isVerified: z.ZodDefault<z.ZodBoolean>;
    emailVerifiedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    paymentVerifiedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    isAnonymized: z.ZodOptional<z.ZodBoolean>;
    anonymizedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    resolvedCustomerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    resolvedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, z.core.$strip>;
/**
 * Schema for creating a new customer.
 * Omits auto-generated fields and the server-managed verification,
 * anonymization, and resolution state.
 */
export declare const CreateCustomerSchema: z.ZodObject<{
    email: z.ZodOptional<z.ZodEmail>;
    address: z.ZodOptional<z.ZodObject<{
        street: z.ZodString;
        street2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        city: z.ZodString;
        state: z.ZodString;
        postalCode: z.ZodString;
        country: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
    }, z.core.$strip>>;
    timezone: z.ZodOptional<z.ZodString>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalCustomerId: z.ZodString;
    }, z.core.$strip>>>>;
    customerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    customerGroupId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    phone_number: z.ZodOptional<z.ZodNullable<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>>>;
    firstname: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    lastname: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    photoUrl: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
    dateOfBirth: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    company: z.ZodOptional<z.ZodString>;
    preferred_language: z.ZodDefault<z.ZodString>;
    call_priority: z.ZodDefault<z.ZodEnum<typeof CallPriority>>;
    preferred_contact_method: z.ZodDefault<z.ZodEnum<typeof PreferredContactMethod>>;
    best_time_to_call: z.ZodOptional<z.ZodEnum<typeof BestTimeToCall>>;
    notes: z.ZodOptional<z.ZodString>;
    tags: z.ZodOptional<z.ZodArray<z.ZodString>>;
    custom_fields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    channelId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    isValidatedNames: z.ZodDefault<z.ZodBoolean>;
    nickname: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    gender: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof CustomerGender>>>;
    emergencyContact: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        name: z.ZodString;
        phone: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
        relationship: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>;
    referralSource: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    referredByCustomerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    assignedUserAccountId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    lifecycleStage: z.ZodOptional<z.ZodEnum<typeof CustomerLifecycleStage>>;
    customerSince: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
}, z.core.$strip>;
/**
 * Schema for updating an existing customer.
 * All fields optional except id (required).
 */
export declare const UpdateCustomerSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    email: z.ZodOptional<z.ZodOptional<z.ZodEmail>>;
    address: z.ZodOptional<z.ZodOptional<z.ZodObject<{
        street: z.ZodString;
        street2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        city: z.ZodString;
        state: z.ZodString;
        postalCode: z.ZodString;
        country: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
    }, z.core.$strip>>>;
    timezone: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    channelMappings: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../type-definitions").BusinessIntegrationProvider>;
        externalCustomerId: z.ZodString;
    }, z.core.$strip>>>>>;
    customerId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    customerGroupId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    phone_number: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>>>>;
    firstname: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    lastname: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    photoUrl: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodURL>>>;
    dateOfBirth: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    company: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    preferred_language: z.ZodOptional<z.ZodDefault<z.ZodString>>;
    call_priority: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof CallPriority>>>;
    preferred_contact_method: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof PreferredContactMethod>>>;
    best_time_to_call: z.ZodOptional<z.ZodOptional<z.ZodEnum<typeof BestTimeToCall>>>;
    notes: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    tags: z.ZodOptional<z.ZodOptional<z.ZodArray<z.ZodString>>>;
    custom_fields: z.ZodOptional<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    channelId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    isValidatedNames: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    nickname: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    gender: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof CustomerGender>>>>;
    emergencyContact: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodObject<{
        name: z.ZodString;
        phone: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
        relationship: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>>;
    referralSource: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    referredByCustomerId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    assignedUserAccountId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    lifecycleStage: z.ZodOptional<z.ZodOptional<z.ZodEnum<typeof CustomerLifecycleStage>>>;
    customerSince: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodISODate>>>;
    id: z.ZodString;
}>, z.core.$strip>;
export type CustomerEmergencyContact = z.infer<typeof CustomerEmergencyContactSchema>;
export type CustomerChannelMapping = z.infer<typeof CustomerChannelMappingSchema>;
export type Customer = z.infer<typeof CustomerSchema>;
export type CreateCustomer = z.input<typeof CreateCustomerSchema>;
export type UpdateCustomer = z.input<typeof UpdateCustomerSchema>;
/**
 * Customer filter options.
 * @interface CustomerFilters
 */
export interface CustomerFilters {
    /** Text search across name/email/phone */
    search?: string;
    /** Filter by preferred contact method(s) */
    preferredContactMethod?: (typeof PreferredContactMethod)[keyof typeof PreferredContactMethod][];
    /** Filter by tags */
    tags?: string[];
    /** Filter by channel ID */
    channelId?: string;
    /** Filter by customer group ID */
    customerGroupId?: string;
}
