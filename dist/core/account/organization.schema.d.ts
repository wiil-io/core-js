import { z } from 'zod';
import { ServiceStatus, ServiceSuspensionType } from '../type-definitions';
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
export declare const OrganizationServiceStatusRecordSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    status: z.ZodEnum<typeof ServiceStatus>;
    previousStatus: z.ZodNullable<z.ZodEnum<typeof ServiceStatus>>;
    suspensionType: z.ZodNullable<z.ZodEnum<typeof ServiceSuspensionType>>;
    timestamp: z.ZodNumber;
    reason: z.ZodString;
    changedBy: z.ZodString;
    isCurrent: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>;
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
export declare const OrganizationSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    companyName: z.ZodString;
    primaryRegionId: z.ZodOptional<z.ZodString>;
    businessVerticalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    address: z.ZodOptional<z.ZodObject<{
        street: z.ZodString;
        street2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        city: z.ZodString;
        state: z.ZodString;
        country: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
        postalCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>;
    metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    serviceStatus: z.ZodDefault<z.ZodEnum<typeof ServiceStatus>>;
    lastServiceStatusChanged: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    serviceStatusHistory: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        createdAt: z.ZodOptional<z.ZodNumber>;
        updatedAt: z.ZodOptional<z.ZodNumber>;
        status: z.ZodEnum<typeof ServiceStatus>;
        previousStatus: z.ZodNullable<z.ZodEnum<typeof ServiceStatus>>;
        suspensionType: z.ZodNullable<z.ZodEnum<typeof ServiceSuspensionType>>;
        timestamp: z.ZodNumber;
        reason: z.ZodString;
        changedBy: z.ZodString;
        isCurrent: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>>>;
    platformEmail: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    primaryEmail: z.ZodOptional<z.ZodEmail>;
    primaryPhone: z.ZodOptional<z.ZodString>;
    primarySlug: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    primaryWiilUrl: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
    transactionsCurrency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    primaryLanguage: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    businessInformation: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    detailedBusinessInformation: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    logoImageUrl: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
    bannerImageUrl: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
    isVerified: z.ZodDefault<z.ZodBoolean>;
    kybVerifiedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    kybVerificationExpiresAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, z.core.$strip>;
export type Organization = z.infer<typeof OrganizationSchema>;
