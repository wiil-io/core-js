import z from "zod";
/**
 * @fileoverview Service Location Configuration schema definitions.
 * @module business-mgt/service-location-config
 *
 * A business service is organization-wide; a service location configuration makes it
 * available at one business location and holds that location's overrides (availability,
 * price, duration, staff, display order) and, for timetable and event services, the
 * location-owned schedule.
 */
/**
 * One existing dated occurrence selected for customer-facing event discovery.
 * @typedef {Object} ServiceEventPublication
 * @property {string} occurrenceKey - Identity of the published occurrence
 * @property {string} localDate - Local date (YYYY-MM-DD) of the occurrence
 * @property {ServiceEventVenue|null} [venue] - Venue of the event, when it is not the business location
 */
export declare const ServiceEventPublicationSchema: z.ZodObject<{
    occurrenceKey: z.ZodString;
    localDate: z.ZodString;
    venue: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        name: z.ZodString;
        address: z.ZodObject<{
            street: z.ZodString;
            street2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            city: z.ZodString;
            state: z.ZodString;
            country: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
            postalCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strict>>>;
}, z.core.$strict>;
/**
 * Service Location Configuration schema.
 * Location-specific availability and overrides for a business service.
 *
 * @typedef {Object} ServiceLocationConfig
 * @property {string} id - Unique identifier
 * @property {string} serviceId - Business service ID
 * @property {string} locationId - Business location ID
 * @property {boolean} isAvailable - Whether the service is available at this location
 * @property {boolean} isBookable - Whether the service can be booked online at this location
 * @property {number|null} priceOverride - Location-specific price (null = use base price)
 * @property {number|null} durationOverride - Location-specific duration in minutes (null = use the service duration)
 * @property {number|null} bufferTimeOverride - Location-specific buffer time in minutes (null = use the service buffer)
 * @property {string[]} assignedStaffIds - Staff IDs who can perform this service at this location
 * @property {string|null} primaryStaffId - Primary staff member for this service at this location
 * @property {number|null} displayOrderOverride - Location-specific display order
 * @property {number|null} availableFrom - Available from time (Unix timestamp)
 * @property {number|null} availableUntil - Available until time (Unix timestamp)
 * @property {ServiceSchedulingConfiguration|null} [schedulingConfiguration] - Location-owned timetable or event definitions
 * @property {ServiceEventPublication[]} [publishedServiceEvents] - Dated occurrences exposed in the customer event schedule (read-only)
 * @property {CatalogItemDraftStatus|null} [draft] - Pending working-draft change (read-only)
 * @property {number} [createdAt] - Creation timestamp
 * @property {number} [updatedAt] - Last update timestamp
 */
export declare const ServiceLocationConfigSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    serviceId: z.ZodString;
    locationId: z.ZodString;
    isAvailable: z.ZodDefault<z.ZodBoolean>;
    isBookable: z.ZodDefault<z.ZodBoolean>;
    priceOverride: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    durationOverride: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    bufferTimeOverride: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    assignedStaffIds: z.ZodDefault<z.ZodArray<z.ZodString>>;
    primaryStaffId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    displayOrderOverride: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    availableFrom: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    availableUntil: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    schedulingConfiguration: z.ZodOptional<z.ZodNullable<z.ZodDiscriminatedUnion<[z.ZodObject<{
        mode: z.ZodLiteral<import("./business-service-config.schema").ServiceSchedulingMode.FLEXIBLE_APPOINTMENT>;
    }, z.core.$strip>, z.ZodObject<{
        mode: z.ZodLiteral<import("./business-service-config.schema").ServiceSchedulingMode.RECURRING_TIMETABLE>;
        entries: z.ZodArray<z.ZodObject<{
            providerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            serviceProviderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            id: z.ZodString;
            startTime: z.ZodString;
            durationMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            capacity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            daysOfWeek: z.ZodArray<z.ZodNumber>;
            effectiveFrom: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            effectiveUntil: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>>;
        exceptions: z.ZodDefault<z.ZodArray<z.ZodObject<{
            providerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            serviceProviderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            scheduleEntryId: z.ZodString;
            localDate: z.ZodString;
            isCancelled: z.ZodDefault<z.ZodBoolean>;
            startTimeOverride: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            durationMinutesOverride: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            capacityOverride: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strip>>>;
    }, z.core.$strip>, z.ZodObject<{
        mode: z.ZodLiteral<import("./business-service-config.schema").ServiceSchedulingMode.SINGLE_EVENT>;
        events: z.ZodArray<z.ZodObject<{
            providerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            serviceProviderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            id: z.ZodString;
            startTime: z.ZodString;
            durationMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            capacity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            localDate: z.ZodString;
            isCancelled: z.ZodDefault<z.ZodBoolean>;
        }, z.core.$strip>>;
    }, z.core.$strip>], "mode">>>;
    publishedServiceEvents: z.ZodOptional<z.ZodArray<z.ZodObject<{
        occurrenceKey: z.ZodString;
        localDate: z.ZodString;
        venue: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            name: z.ZodString;
            address: z.ZodObject<{
                street: z.ZodString;
                street2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                city: z.ZodString;
                state: z.ZodString;
                country: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
                postalCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>;
        }, z.core.$strict>>>;
    }, z.core.$strict>>>;
    draft: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        state: z.ZodEnum<typeof import("../../type-definitions/business-definitions").CatalogItemDraftState>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Schema for creating a new service location configuration.
 * Omits auto-generated and server-managed fields.
 */
export declare const CreateServiceLocationConfigSchema: z.ZodObject<{
    locationId: z.ZodString;
    isAvailable: z.ZodDefault<z.ZodBoolean>;
    displayOrderOverride: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    availableFrom: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    isBookable: z.ZodDefault<z.ZodBoolean>;
    serviceId: z.ZodString;
    priceOverride: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    durationOverride: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    bufferTimeOverride: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    assignedStaffIds: z.ZodDefault<z.ZodArray<z.ZodString>>;
    primaryStaffId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    availableUntil: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    schedulingConfiguration: z.ZodOptional<z.ZodNullable<z.ZodDiscriminatedUnion<[z.ZodObject<{
        mode: z.ZodLiteral<import("./business-service-config.schema").ServiceSchedulingMode.FLEXIBLE_APPOINTMENT>;
    }, z.core.$strip>, z.ZodObject<{
        mode: z.ZodLiteral<import("./business-service-config.schema").ServiceSchedulingMode.RECURRING_TIMETABLE>;
        entries: z.ZodArray<z.ZodObject<{
            providerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            serviceProviderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            id: z.ZodString;
            startTime: z.ZodString;
            durationMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            capacity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            daysOfWeek: z.ZodArray<z.ZodNumber>;
            effectiveFrom: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            effectiveUntil: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>>;
        exceptions: z.ZodDefault<z.ZodArray<z.ZodObject<{
            providerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            serviceProviderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            scheduleEntryId: z.ZodString;
            localDate: z.ZodString;
            isCancelled: z.ZodDefault<z.ZodBoolean>;
            startTimeOverride: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            durationMinutesOverride: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            capacityOverride: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strip>>>;
    }, z.core.$strip>, z.ZodObject<{
        mode: z.ZodLiteral<import("./business-service-config.schema").ServiceSchedulingMode.SINGLE_EVENT>;
        events: z.ZodArray<z.ZodObject<{
            providerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            serviceProviderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            id: z.ZodString;
            startTime: z.ZodString;
            durationMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            capacity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            localDate: z.ZodString;
            isCancelled: z.ZodDefault<z.ZodBoolean>;
        }, z.core.$strip>>;
    }, z.core.$strip>], "mode">>>;
}, z.core.$strip>;
/**
 * Schema for updating an existing service location configuration.
 * All fields optional except id (required); omitted fields, including those with a default
 * on create, are left unchanged.
 */
export declare const UpdateServiceLocationConfigSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    locationId: z.ZodOptional<z.ZodString>;
    isAvailable: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    displayOrderOverride: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodNumber>>>;
    availableFrom: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodNumber>>>;
    isBookable: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    serviceId: z.ZodOptional<z.ZodString>;
    priceOverride: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodNumber>>>;
    durationOverride: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodNumber>>>;
    bufferTimeOverride: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodNumber>>>;
    assignedStaffIds: z.ZodOptional<z.ZodDefault<z.ZodArray<z.ZodString>>>;
    primaryStaffId: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodString>>>;
    availableUntil: z.ZodOptional<z.ZodDefault<z.ZodNullable<z.ZodNumber>>>;
    schedulingConfiguration: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodDiscriminatedUnion<[z.ZodObject<{
        mode: z.ZodLiteral<import("./business-service-config.schema").ServiceSchedulingMode.FLEXIBLE_APPOINTMENT>;
    }, z.core.$strip>, z.ZodObject<{
        mode: z.ZodLiteral<import("./business-service-config.schema").ServiceSchedulingMode.RECURRING_TIMETABLE>;
        entries: z.ZodArray<z.ZodObject<{
            providerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            serviceProviderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            id: z.ZodString;
            startTime: z.ZodString;
            durationMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            capacity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            daysOfWeek: z.ZodArray<z.ZodNumber>;
            effectiveFrom: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            effectiveUntil: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>>;
        exceptions: z.ZodDefault<z.ZodArray<z.ZodObject<{
            providerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            serviceProviderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            scheduleEntryId: z.ZodString;
            localDate: z.ZodString;
            isCancelled: z.ZodDefault<z.ZodBoolean>;
            startTimeOverride: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            durationMinutesOverride: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            capacityOverride: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strip>>>;
    }, z.core.$strip>, z.ZodObject<{
        mode: z.ZodLiteral<import("./business-service-config.schema").ServiceSchedulingMode.SINGLE_EVENT>;
        events: z.ZodArray<z.ZodObject<{
            providerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            serviceProviderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            id: z.ZodString;
            startTime: z.ZodString;
            durationMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            capacity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            localDate: z.ZodString;
            isCancelled: z.ZodDefault<z.ZodBoolean>;
        }, z.core.$strip>>;
    }, z.core.$strip>], "mode">>>>;
    id: z.ZodString;
}>, z.core.$strip>;
export type ServiceEventPublication = z.infer<typeof ServiceEventPublicationSchema>;
export type ServiceLocationConfig = z.infer<typeof ServiceLocationConfigSchema>;
export type CreateServiceLocationConfig = z.input<typeof CreateServiceLocationConfigSchema>;
export type UpdateServiceLocationConfig = z.input<typeof UpdateServiceLocationConfigSchema>;
