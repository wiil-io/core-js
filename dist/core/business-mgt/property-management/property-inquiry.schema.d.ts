import z from "zod";
import { PropertyInquiryType, PropertyInquiryStatus } from "../../type-definitions";
/**
 * @fileoverview Property Inquiry schema definitions for property management.
 * @module business-mgt/property-inquiry
 *
 * Property inquiries track leads and customer interest in properties,
 * including viewing scheduling, follow-ups, and conversion tracking.
 */
/**
 * Property Inquiry schema.
 * Tracks customer inquiries about properties with viewing and follow-up management.
 *
 * @typedef {Object} PropertyInquiry
 * @property {string} propertyId - ID of the property being inquired about
 * @property {string|null} [customerId] - ID of existing contact in system
 * @property {Customer|null} [customer] - Contact details of the inquirer (read-only, populated)
 * @property {PropertyInquiryType} inquiryType - Type of inquiry
 * @property {string|null} [message] - Inquiry message from the contact
 * @property {string} source - Source of the inquiry
 * @property {PropertyInquiryStatus} status - Current status of the inquiry
 * @property {number|null} [preferredViewingDate] - Contact's preferred viewing date
 * @property {string|null} [preferredViewingTime] - Contact's preferred viewing time
 * @property {number|null} [scheduledViewingDate] - Scheduled viewing date (Unix seconds)
 * @property {boolean} viewingCompleted - Whether the viewing has been completed
 * @property {string|null} [viewingNotes] - Notes from the viewing
 * @property {number|null} [followUpDate] - Next follow-up date (Unix seconds)
 * @property {string|null} [followUpNotes] - Notes for follow-up
 * @property {string|null} [assignedAgentId] - ID of the assigned agent
 * @property {boolean} convertedToTransaction - Whether inquiry converted to a transaction
 * @property {string|null} [transactionId] - ID of the resulting transaction
 * @property {string|null} [transactionType] - Type of transaction (purchase or lease)
 * @property {boolean} interestedInBuying - Whether contact is interested in buying
 * @property {boolean} interestedInRenting - Whether contact is interested in renting
 * @property {number|null} [budgetMin] - Minimum budget
 * @property {number|null} [budgetMax] - Maximum budget
 * @property {string|null} [notes] - Internal notes about the inquiry
 * @property {string|null} [appointmentRecordId] - Linked appointment record ID
 * @property {string|null} [cancelReason] - Reason for cancellation
 * @property {string|null} [serviceConversationConfigId] - Service conversation config ID
 */
export declare const PropertyInquirySchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    propertyId: z.ZodString;
    customerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    customer: z.ZodOptional<z.ZodNullable<z.ZodObject<{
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
        call_priority: z.ZodDefault<z.ZodEnum<typeof import("../customer-management/customer.schema").CallPriority>>;
        preferred_contact_method: z.ZodDefault<z.ZodEnum<typeof import("../../type-definitions").PreferredContactMethod>>;
        best_time_to_call: z.ZodOptional<z.ZodEnum<typeof import("../../type-definitions").BestTimeToCall>>;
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
        gender: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof import("../customer-management/customer.schema").CustomerGender>>>;
        emergencyContact: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            name: z.ZodString;
            phone: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
            relationship: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>>>;
        referralSource: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        referredByCustomerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        assignedUserAccountId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        lifecycleStage: z.ZodOptional<z.ZodEnum<typeof import("../customer-management/customer.schema").CustomerLifecycleStage>>;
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
    }, z.core.$strip>>>;
    inquiryType: z.ZodEnum<typeof PropertyInquiryType>;
    message: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    source: z.ZodDefault<z.ZodString>;
    status: z.ZodDefault<z.ZodEnum<typeof PropertyInquiryStatus>>;
    preferredViewingDate: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    preferredViewingTime: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    scheduledViewingDate: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    viewingCompleted: z.ZodDefault<z.ZodBoolean>;
    viewingNotes: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    followUpDate: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    followUpNotes: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    assignedAgentId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    convertedToTransaction: z.ZodDefault<z.ZodBoolean>;
    transactionId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    transactionType: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        purchase: "purchase";
        lease: "lease";
    }>>>;
    interestedInBuying: z.ZodDefault<z.ZodBoolean>;
    interestedInRenting: z.ZodDefault<z.ZodBoolean>;
    budgetMin: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    budgetMax: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    notes: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    appointmentRecordId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    cancelReason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    serviceConversationConfigId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
/**
 * Schema for creating a new property inquiry.
 *
 * @remarks
 * The populated `customer` record is read-only: link the inquirer with `customerId`.
 */
export declare const CreatePropertyInquirySchema: z.ZodObject<{
    message: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    status: z.ZodDefault<z.ZodEnum<typeof PropertyInquiryStatus>>;
    source: z.ZodDefault<z.ZodString>;
    customerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    notes: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    cancelReason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    serviceConversationConfigId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    propertyId: z.ZodString;
    inquiryType: z.ZodEnum<typeof PropertyInquiryType>;
    preferredViewingDate: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    preferredViewingTime: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    scheduledViewingDate: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    viewingCompleted: z.ZodDefault<z.ZodBoolean>;
    viewingNotes: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    followUpDate: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    followUpNotes: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    assignedAgentId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    convertedToTransaction: z.ZodDefault<z.ZodBoolean>;
    transactionId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    transactionType: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        purchase: "purchase";
        lease: "lease";
    }>>>;
    interestedInBuying: z.ZodDefault<z.ZodBoolean>;
    interestedInRenting: z.ZodDefault<z.ZodBoolean>;
    budgetMin: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    budgetMax: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    appointmentRecordId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
/**
 * Schema for updating an existing property inquiry.
 * All fields optional except id (required); omitted fields are left unchanged.
 */
export declare const UpdatePropertyInquirySchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    message: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    status: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof PropertyInquiryStatus>>>;
    source: z.ZodOptional<z.ZodDefault<z.ZodString>>;
    customerId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    notes: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    cancelReason: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    serviceConversationConfigId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    propertyId: z.ZodOptional<z.ZodString>;
    inquiryType: z.ZodOptional<z.ZodEnum<typeof PropertyInquiryType>>;
    preferredViewingDate: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    preferredViewingTime: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    scheduledViewingDate: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    viewingCompleted: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    viewingNotes: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    followUpDate: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    followUpNotes: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    assignedAgentId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    convertedToTransaction: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    transactionId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    transactionType: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        purchase: "purchase";
        lease: "lease";
    }>>>>;
    interestedInBuying: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    interestedInRenting: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    budgetMin: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    budgetMax: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    appointmentRecordId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    id: z.ZodString;
}>, z.core.$strip>;
/**
 * Schema for quick status update on property inquiry.
 */
export declare const UpdatePropertyInquiryStatusSchema: z.ZodObject<{
    id: z.ZodString;
    status: z.ZodEnum<typeof PropertyInquiryStatus>;
    scheduledViewingDate: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    viewingCompleted: z.ZodOptional<z.ZodBoolean>;
    viewingNotes: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    followUpDate: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    followUpNotes: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export type PropertyInquiry = z.infer<typeof PropertyInquirySchema>;
export type CreatePropertyInquiry = z.input<typeof CreatePropertyInquirySchema>;
export type UpdatePropertyInquiry = z.input<typeof UpdatePropertyInquirySchema>;
export type UpdatePropertyInquiryStatus = z.input<typeof UpdatePropertyInquiryStatusSchema>;
/**
 * Property inquiry filter options.
 * @interface PropertyInquiryFilters
 */
export interface PropertyInquiryFilters {
    /** Text search across message/notes */
    search?: string;
    /** Filter by property ID */
    propertyId?: string;
    /** Filter by customer ID */
    customerId?: string;
    /** Filter by status(es) */
    status?: PropertyInquiryStatus[];
    /** Filter by inquiry type */
    inquiryType?: PropertyInquiryType;
    /** Filter by assigned agent */
    assignedAgentId?: string;
    /** Filter by source */
    source?: string;
    /** Filter by conversion status */
    convertedToTransaction?: boolean;
    /** Filter by buying interest */
    interestedInBuying?: boolean;
    /** Filter by renting interest */
    interestedInRenting?: boolean;
    /** Filter by viewing completed status */
    viewingCompleted?: boolean;
    /** Filter by createdAt range (Unix milliseconds) */
    dateRange?: {
        start?: number;
        end?: number;
    };
    /** Filter by follow-up date range (Unix seconds) */
    followUpDateRange?: {
        start?: number;
        end?: number;
    };
}
