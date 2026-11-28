import { z } from 'zod';
import { ServiceStatus, ServiceSuspensionType } from '../type-definitions';
import { BaseModelSchema, PhoneNumberSchema } from '../base.schema';
import { BusinessAddressSchema } from '../business-address.schema';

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
export const OrganizationServiceStatusRecordSchema = BaseModelSchema.safeExtend({
    status: z.enum(ServiceStatus).describe("Current status at the time of this record"),
    previousStatus: z.enum(ServiceStatus).nullable().describe("Previous status before this change"),
    suspensionType: z.enum(ServiceSuspensionType).nullable().describe("Type of suspension if status is SUSPENDED"),
    timestamp: z.number().describe("Unix timestamp when the status change occurred"),
    reason: z.string().describe("Explanation for the status change"),
    changedBy: z.string().describe("User ID who initiated the status change"),
    isCurrent: z.boolean().default(true).describe("Whether this is the current active status record"),
});


export type OrganizationServiceStatusRecord = z.infer<typeof OrganizationServiceStatusRecordSchema>;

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
export const OrganizationSchema = BaseModelSchema.safeExtend({
    companyName: z.string().min(2).describe("Organization's company name (minimum 2 characters)"),
    primaryRegionId: z.string().optional().describe("Primary platform region ID where the organization's data resides. Projects created without a regionId inherit this region."),
    businessVerticalId: z.string().nullable().optional().describe("Business industry vertical ID (e.g., 'healthcare', 'retail', 'hospitality'). Known values are listed in SUPPORTED_BUSINESS_VERTICALS; treat other values as valid."),
    address: BusinessAddressSchema.optional().describe("Business address of the organization"),
    metadata: z.record(z.string(), z.any()).optional().describe("Additional custom metadata for the organization"),
    serviceStatus: z.enum(ServiceStatus).default(ServiceStatus.ACTIVE).describe("Current service status of the organization"),
    lastServiceStatusChanged: z.number().nullable().optional().describe("Timestamp of last service status change"),
    serviceStatusHistory: z.array(OrganizationServiceStatusRecordSchema).nullable().optional().describe("Complete history of service status changes"),
    platformEmail: z.string().nullable().optional().describe("Organization's platform-assigned email address"),
    primaryEmail: z.email().optional().describe("Organization's primary contact email address"),
    primaryPhone: PhoneNumberSchema.optional().describe("Organization's primary contact phone number"),
    primarySlug: z.string().nullable().optional().describe("Primary URL slug identifier for the organization"),
    primaryWiilUrl: z.url().nullable().optional().describe("Primary Wiil URL for the organization"),
    transactionsCurrency: z.string().nullable().optional().describe("Default currency for transactions"),
    primaryLanguage: z.string().min(2).max(5).nullable().optional().describe("Primary language the organization operates and communicates in, as an ISO 639-1/639-2 code with optional region (e.g., 'en', 'es', 'zh-CN')"),
    businessInformation: z.string().max(160).nullable().optional().describe("Brief business description (max 160 characters)"),
    detailedBusinessInformation: z.string().max(1000).nullable().optional().describe("Detailed business description (max 1000 characters)"),
    logoImageUrl: z.url().nullable().optional().describe("Public URL of the organization's logo image"),
    bannerImageUrl: z.url().nullable().optional().describe("Public URL of the organization's banner image"),
    isVerified: z.boolean().default(false).describe("Whether the organization has completed KYB (Know Your Business) verification"),
    kybVerifiedAt: z.number().int().nonnegative().nullable().optional().describe("Unix timestamp in milliseconds when KYB verification was completed"),
    kybVerificationExpiresAt: z.number().int().nonnegative().nullable().optional().describe("Unix timestamp in milliseconds when the KYB verification expires and must be renewed"),
});


export type Organization = z.infer<typeof OrganizationSchema>;
