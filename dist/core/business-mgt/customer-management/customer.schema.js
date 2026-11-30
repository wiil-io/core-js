"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateCustomerSchema = exports.CreateCustomerSchema = exports.CustomerSchema = exports.CustomerChannelMappingSchema = exports.CustomerEmergencyContactSchema = exports.CustomerLifecycleStage = exports.CustomerGender = exports.CallPriority = void 0;
const zod_1 = __importDefault(require("zod"));
const base_schema_1 = require("../../base.schema");
const type_definitions_1 = require("../../type-definitions");
const update_schema_utils_1 = require("../../utils/update-schema.utils");
/**
 * @fileoverview Customer schema definitions for business management.
 * @module business-mgt/customer
 *
 * Customers represent individual customer records with contact information,
 * preferences, and custom fields for business-specific data.
 */
// ============================================================================
// ENUMS
// ============================================================================
/**
 * Priority level for customer calls and support.
 * @enum {string}
 */
var CallPriority;
(function (CallPriority) {
    CallPriority["HIGH"] = "high";
    CallPriority["MEDIUM"] = "medium";
    CallPriority["LOW"] = "low";
})(CallPriority || (exports.CallPriority = CallPriority = {}));
/**
 * Customer gender, recorded only when the customer chose to share it.
 * @enum {string}
 */
var CustomerGender;
(function (CustomerGender) {
    CustomerGender["FEMALE"] = "female";
    CustomerGender["MALE"] = "male";
    CustomerGender["NON_BINARY"] = "non_binary";
    CustomerGender["OTHER"] = "other";
    CustomerGender["PREFER_NOT_TO_SAY"] = "prefer_not_to_say";
})(CustomerGender || (exports.CustomerGender = CustomerGender = {}));
/**
 * Whether a person is still a lead or already a customer.
 * @enum {string}
 */
var CustomerLifecycleStage;
(function (CustomerLifecycleStage) {
    CustomerLifecycleStage["LEAD"] = "lead";
    CustomerLifecycleStage["CUSTOMER"] = "customer";
})(CustomerLifecycleStage || (exports.CustomerLifecycleStage = CustomerLifecycleStage = {}));
// ============================================================================
// HELPER SCHEMAS
// ============================================================================
/**
 * Phone number validation (basic E.164 format).
 * Automatically normalizes to E.164 format with leading +.
 */
const phoneNumberSchema = zod_1.default.string()
    .regex(/^\+?[1-9]\d{1,14}$/, "Invalid phone number format")
    .transform((phone) => {
    return phone.startsWith("+") ? phone : `+${phone}`;
});
/**
 * Calendar date of birth (YYYY-MM-DD).
 */
const dateOfBirthSchema = zod_1.default.string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date of birth must use YYYY-MM-DD format");
/**
 * Emergency contact for a customer.
 * @typedef {Object} CustomerEmergencyContact
 * @property {string} name - Emergency contact's name (1-120 characters)
 * @property {string} phone - Emergency contact's phone number (E.164 format)
 * @property {string|null} [relationship] - Relationship to the customer (1-60 characters)
 */
exports.CustomerEmergencyContactSchema = zod_1.default.object({
    name: zod_1.default.string().trim().min(1).max(120).describe("Emergency contact's name"),
    phone: phoneNumberSchema.describe("Emergency contact's phone number in E.164 format, automatically normalized"),
    relationship: zod_1.default.string().trim().min(1).max(60).nullable().optional().describe("Relationship to the customer, e.g. 'Mother', 'Partner'"),
}).describe("Who to contact in an emergency");
/**
 * Per-integration external customer ID mapping.
 * @typedef {Object} CustomerChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID for this mapping
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider for this mapping
 * @property {string} externalCustomerId - External customer ID for this specific channel
 */
exports.CustomerChannelMappingSchema = type_definitions_1.BusinessIntegrationChannelMappingBaseSchema.safeExtend({
    externalCustomerId: zod_1.default.string().describe("External customer ID for this specific channel"),
}).describe("Per-channel external customer ID mapping");
// ============================================================================
// CUSTOMER SCHEMA
// ============================================================================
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
exports.CustomerSchema = base_schema_1.BaseModelSchema.safeExtend({
    customerId: zod_1.default.string().nullable().optional().describe("External system customer ID for integration with third-party CRM or legacy systems."),
    customerGroupId: zod_1.default.string().nullable().optional().describe("Customer group ID for pricing and terms."),
    phone_number: phoneNumberSchema.nullable().optional().describe("Primary phone number in E.164 format (e.g., +14155552671), automatically normalized."),
    firstname: zod_1.default.string().nullable().optional().describe("Customer's first name for personalized communications."),
    lastname: zod_1.default.string().nullable().optional().describe("Customer's last name for full identification."),
    photoUrl: zod_1.default.url().nullable().optional().describe("Customer profile photo URL."),
    dateOfBirth: dateOfBirthSchema.nullable().optional().describe("Customer's date of birth in YYYY-MM-DD format."),
    company: zod_1.default.string().optional().describe("Company name when customer represents a business entity."),
    timezone: zod_1.default.string().optional().describe("IANA timezone identifier (e.g., 'America/New_York') for scheduling."),
    email: zod_1.default.email().optional().describe("Primary email for confirmations and notifications."),
    preferred_language: zod_1.default.string().default("en").describe("ISO 639-1 language code (e.g., 'en', 'es', 'fr')."),
    call_priority: zod_1.default.enum(CallPriority).default(CallPriority.MEDIUM).describe("Priority level for customer calls and support: high, medium, low."),
    preferred_contact_method: zod_1.default.enum(type_definitions_1.PreferredContactMethod).default(type_definitions_1.PreferredContactMethod.EMAIL).describe("Preferred channel for notifications: email, phone, sms."),
    best_time_to_call: zod_1.default.enum(type_definitions_1.BestTimeToCall).optional().describe("Optimal time window (morning, afternoon, evening, anytime) for phone contact."),
    notes: zod_1.default.string().optional().describe("Internal staff notes about customer preferences and history."),
    tags: zod_1.default.array(zod_1.default.string()).optional().describe("Categorization labels for segmentation (e.g., ['vip', 'gluten-free'])."),
    custom_fields: zod_1.default.record(zod_1.default.string(), zod_1.default.any()).optional().describe("Extensible key-value storage for business-specific attributes."),
    channelId: zod_1.default.string().nullable().optional().describe("ID of the communication channel where the customer was created."),
    address: base_schema_1.AddressSchema.optional().describe("Primary physical address for delivery and billing."),
    isValidatedNames: zod_1.default.boolean().default(false).describe("Whether first/last names have been verified."),
    nickname: zod_1.default.string().trim().min(1).max(80).nullable().optional().describe("Name the customer prefers to be called."),
    gender: zod_1.default.enum(CustomerGender).nullable().optional().describe("Customer's gender, only when the customer chose to share it: female, male, non_binary, other, prefer_not_to_say."),
    emergencyContact: exports.CustomerEmergencyContactSchema.nullable().optional().describe("Who to contact in an emergency."),
    referralSource: zod_1.default.string().trim().min(1).max(200).nullable().optional().describe("How the customer heard about the business or who referred them, as free text."),
    referredByCustomerId: zod_1.default.string().trim().min(1).nullable().optional().describe("Existing customer of this organization who referred this customer."),
    assignedUserAccountId: zod_1.default.string().trim().min(1).nullable().optional().describe("Team member (user account) responsible for this customer; must be an active member of the organization."),
    lifecycleStage: zod_1.default.enum(CustomerLifecycleStage).optional().describe("Whether the person is still a lead or already a customer; when absent the person is a customer: lead, customer."),
    customerSince: zod_1.default.iso.date().nullable().optional().describe("Date the person became a customer, in YYYY-MM-DD format; when null the customer has been one since the record was created."),
    channelMappings: zod_1.default.array(exports.CustomerChannelMappingSchema).nullable().optional().describe("Per-channel external customer ID mappings."),
    // Server-managed verification state
    isVerified: zod_1.default.boolean().default(false).describe("Whether this customer has completed a successful payment with the organization. Locks the customer's identity fields, email included. Read-only."),
    emailVerifiedAt: zod_1.default.number().int().nonnegative().nullable().optional().describe("Timestamp when the customer proved they own this email by redeeming a code sent to it. Locks the email. Read-only."),
    paymentVerifiedAt: zod_1.default.number().int().nonnegative().nullable().optional().describe("Timestamp when a successful payment verified this customer. Read-only."),
    // Server-managed anonymization and resolution state
    isAnonymized: zod_1.default.boolean().optional().describe("Whether identifying customer data has been irreversibly anonymized. Read-only."),
    anonymizedAt: zod_1.default.number().int().nonnegative().nullable().optional().describe("Timestamp when customer data was irreversibly anonymized. Read-only."),
    resolvedCustomerId: zod_1.default.string().nullable().optional().describe("Customer this record was verified to be; channel lookups of this record follow it. Read-only."),
    resolvedAt: zod_1.default.number().int().nonnegative().nullable().optional().describe("Timestamp when this record was resolved to another customer. Read-only."),
});
// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================
/**
 * Schema for creating a new customer.
 * Omits auto-generated fields and the server-managed verification,
 * anonymization, and resolution state.
 */
exports.CreateCustomerSchema = exports.CustomerSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    isVerified: true,
    emailVerifiedAt: true,
    paymentVerifiedAt: true,
    isAnonymized: true,
    anonymizedAt: true,
    resolvedCustomerId: true,
    resolvedAt: true,
});
/**
 * Schema for updating an existing customer.
 * All fields optional except id (required).
 */
exports.UpdateCustomerSchema = (0, update_schema_utils_1.withoutUpdateDefaults)(exports.CreateCustomerSchema.partial().safeExtend({
    id: zod_1.default.string().describe("Unique identifier of the Customer to update"),
}));
