"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrganizationSchema = exports.OrganizationServiceStatusRecordSchema = void 0;
const zod_1 = require("zod");
const type_definitions_1 = require("../type-definitions");
const base_schema_1 = require("../base.schema");
const business_address_schema_1 = require("../business-address.schema");
/**
 * @fileoverview Organization schema definitions for account management.
 * @module account/organization
 *
 * Organizations are read-only through the public API: the platform creates
 * and maintains them, and the API exposes the merchant-facing projection.
 */
/**
 * Zod schema for organization service status history records.
 *
 * Tracks all status changes for an organization over time, providing
 * an audit trail of service state transitions.
 *
 * @typedef {Object} OrganizationServiceStatusRecordProperties
 * @property {string} id - Unique identifier for the status record
 * @property {ServiceStatus} status - Current status at the time of this record
 * @property {ServiceStatus | null} previousStatus - Previous status before this change
 * @property {ServiceSuspensionType | null} suspensionType - Type of suspension if status is SUSPENDED
 * @property {number} timestamp - Unix timestamp when the status change occurred
 * @property {string} reason - Explanation for the status change
 * @property {string} changedBy - User ID who initiated the status change
 * @property {boolean} isCurrent - Whether this is the current active status record (default: true)
 * @property {number} [createdAt] - Timestamp when the record was created
 * @property {number} [updatedAt] - Timestamp when the record was last updated
 *
 * @example
 * ```typescript
 * const statusRecord: OrganizationServiceStatusRecord = {
 *   id: '123*',
 *   status: ServiceStatus.SUSPENDED,
 *   previousStatus: ServiceStatus.ACTIVE,
 *   suspensionType: ServiceSuspensionType.QUOTA_EXCEEDED,
 *   timestamp: Date.now(),
 *   reason: 'Monthly usage quota exceeded',
 *   changedBy: 'system',
 *   isCurrent: true,
 *   createdAt: Date.now(),
 *   updatedAt: Date.now()
 * };
 * ```
 */
exports.OrganizationServiceStatusRecordSchema = base_schema_1.BaseModelSchema.safeExtend({
    status: zod_1.z.enum(type_definitions_1.ServiceStatus).describe("Current status at the time of this record"),
    previousStatus: zod_1.z.enum(type_definitions_1.ServiceStatus).nullable().describe("Previous status before this change"),
    suspensionType: zod_1.z.enum(type_definitions_1.ServiceSuspensionType).nullable().describe("Type of suspension if status is SUSPENDED"),
    timestamp: zod_1.z.number().describe("Unix timestamp when the status change occurred"),
    reason: zod_1.z.string().describe("Explanation for the status change"),
    changedBy: zod_1.z.string().describe("User ID who initiated the status change"),
    isCurrent: zod_1.z.boolean().default(true).describe("Whether this is the current active status record"),
});
/**
 * Zod schema for organization entity.
 *
 * Represents a complete organization (company/business account) within the platform,
 * including identity, contact details, service status tracking, and KYB verification status.
 *
 * @typedef {Object} OrganizationProperties
 * @property {string} id - Unique identifier for the organization
 * @property {string} companyName - Organization's company name (minimum 2 characters)
 * @property {string} [primaryRegionId] - Primary platform region where the organization's data resides
 * @property {string | null} [businessVerticalId] - Business industry vertical ID (see SUPPORTED_BUSINESS_VERTICALS for known values)
 * @property {BusinessAddress} [address] - Business address of the organization
 * @property {Record<string, any>} [metadata] - Additional custom metadata for the organization
 * @property {ServiceStatus} serviceStatus - Current service status (default: ACTIVE)
 * @property {number | null} [lastServiceStatusChanged] - Timestamp of last service status change
 * @property {OrganizationServiceStatusRecord[] | null} [serviceStatusHistory] - Complete history of service status changes
 * @property {string | null} [platformEmail] - Organization's platform-assigned email address
 * @property {string} [primaryEmail] - Organization's primary contact email address
 * @property {string} [primaryPhone] - Organization's primary contact phone number
 * @property {string | null} [primarySlug] - Primary URL slug identifier for the organization
 * @property {string | null} [primaryWiilUrl] - Primary Wiil URL for the organization
 * @property {string | null} [transactionsCurrency] - Default currency for transactions
 * @property {string | null} [primaryLanguage] - Primary language code the organization operates in
 * @property {string | null} [businessInformation] - Brief business description (max 160 characters)
 * @property {string | null} [detailedBusinessInformation] - Detailed business description (max 1000 characters)
 * @property {string | null} [logoImageUrl] - Public URL of the organization's logo image
 * @property {string | null} [bannerImageUrl] - Public URL of the organization's banner image
 * @property {boolean} isVerified - Whether the organization has completed KYB verification (default: false)
 * @property {number | null} [kybVerifiedAt] - Timestamp when KYB verification was completed
 * @property {number | null} [kybVerificationExpiresAt] - Timestamp when the KYB verification expires
 * @property {number} [createdAt] - Timestamp when the organization was created
 * @property {number} [updatedAt] - Timestamp when the organization was last updated
 *
 * @example
 * ```typescript
 * const organization: Organization = {
 *   id: 'org_123',
 *   companyName: 'Acme Dental',
 *   primaryRegionId: 'us-east',
 *   businessVerticalId: 'healthcare',
 *   address: { street: '1 Main St', city: 'Austin', state: 'TX', postalCode: '78701', country: 'US' },
 *   serviceStatus: ServiceStatus.ACTIVE,
 *   primaryEmail: 'owner@acmedental.com',
 *   primaryLanguage: 'en',
 *   isVerified: false,
 * };
 * ```
 */
exports.OrganizationSchema = base_schema_1.BaseModelSchema.safeExtend({
    companyName: zod_1.z.string().min(2).describe("Organization's company name (minimum 2 characters)"),
    primaryRegionId: zod_1.z.string().optional().describe("Primary platform region ID where the organization's data resides. Projects created without a regionId inherit this region."),
    businessVerticalId: zod_1.z.string().nullable().optional().describe("Business industry vertical ID (e.g., 'healthcare', 'retail', 'hospitality'). Known values are listed in SUPPORTED_BUSINESS_VERTICALS; treat other values as valid."),
    address: business_address_schema_1.BusinessAddressSchema.optional().describe("Business address of the organization"),
    metadata: zod_1.z.record(zod_1.z.string(), zod_1.z.any()).optional().describe("Additional custom metadata for the organization"),
    serviceStatus: zod_1.z.enum(type_definitions_1.ServiceStatus).default(type_definitions_1.ServiceStatus.ACTIVE).describe("Current service status of the organization"),
    lastServiceStatusChanged: zod_1.z.number().nullable().optional().describe("Timestamp of last service status change"),
    serviceStatusHistory: zod_1.z.array(exports.OrganizationServiceStatusRecordSchema).nullable().optional().describe("Complete history of service status changes"),
    platformEmail: zod_1.z.string().nullable().optional().describe("Organization's platform-assigned email address"),
    primaryEmail: zod_1.z.email().optional().describe("Organization's primary contact email address"),
    primaryPhone: base_schema_1.PhoneNumberSchema.optional().describe("Organization's primary contact phone number"),
    primarySlug: zod_1.z.string().nullable().optional().describe("Primary URL slug identifier for the organization"),
    primaryWiilUrl: zod_1.z.url().nullable().optional().describe("Primary Wiil URL for the organization"),
    transactionsCurrency: zod_1.z.string().nullable().optional().describe("Default currency for transactions"),
    primaryLanguage: zod_1.z.string().min(2).max(5).nullable().optional().describe("Primary language the organization operates and communicates in, as an ISO 639-1/639-2 code with optional region (e.g., 'en', 'es', 'zh-CN')"),
    businessInformation: zod_1.z.string().max(160).nullable().optional().describe("Brief business description (max 160 characters)"),
    detailedBusinessInformation: zod_1.z.string().max(1000).nullable().optional().describe("Detailed business description (max 1000 characters)"),
    logoImageUrl: zod_1.z.url().nullable().optional().describe("Public URL of the organization's logo image"),
    bannerImageUrl: zod_1.z.url().nullable().optional().describe("Public URL of the organization's banner image"),
    isVerified: zod_1.z.boolean().default(false).describe("Whether the organization has completed KYB (Know Your Business) verification"),
    kybVerifiedAt: zod_1.z.number().int().nonnegative().nullable().optional().describe("Unix timestamp in milliseconds when KYB verification was completed"),
    kybVerificationExpiresAt: zod_1.z.number().int().nonnegative().nullable().optional().describe("Unix timestamp in milliseconds when the KYB verification expires and must be renewed"),
});
