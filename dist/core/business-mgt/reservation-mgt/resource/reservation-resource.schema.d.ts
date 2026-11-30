import { z } from "zod";
import { ResourceReservationDurationUnit, ResourceType } from "../../../type-definitions";
import { ServiceDepositStrategy } from "../../bookings.shared.schema";
import { type ResourceInstance } from "./reservation-resource-instance.schema";
/**
 * @fileoverview Reservation resource schema definitions.
 * @module business-mgt/reservation-mgt/resource
 */
/**
 * Resource channel mapping schema.
 * Maps a reservation resource to its ID in a connected business integration.
 *
 * @typedef {Object} ResourceChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider
 * @property {string} externalResourceId - Resource ID in the external system
 */
export declare const ResourceChannelMappingSchema: z.ZodObject<{
    businessIntegrationConfigurationId: z.ZodString;
    businessIntegrationProvider: z.ZodEnum<typeof import("../../../type-definitions").BusinessIntegrationProvider>;
    externalResourceId: z.ZodString;
}, z.core.$strip>;
/**
 * Capacity range schema.
 * Used by table resources that support a party size range.
 *
 * @typedef {Object} ResourceCapacityRange
 * @property {string} kind - Capacity mode discriminator
 * @property {number} min - Minimum supported party size
 * @property {number} max - Maximum supported party size
 */
export declare const ResourceCapacityRangeSchema: z.ZodObject<{
    kind: z.ZodLiteral<"range">;
    min: z.ZodNumber;
    max: z.ZodNumber;
}, z.core.$strip>;
/**
 * Occupancy capacity schema.
 * Used by room resources with standard and maximum occupancy.
 *
 * @typedef {Object} ResourceCapacityOccupancy
 * @property {string} kind - Capacity mode discriminator
 * @property {number} standard - Standard occupancy
 * @property {number} max - Maximum occupancy
 * @property {number} [extraFee] - Optional fee above standard occupancy
 */
export declare const ResourceCapacityOccupancySchema: z.ZodObject<{
    kind: z.ZodLiteral<"occupancy">;
    standard: z.ZodNumber;
    max: z.ZodNumber;
    extraFee: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, z.core.$strip>;
/**
 * Single capacity schema.
 * Used by rental resources that represent one reservable unit at a time.
 *
 * @typedef {Object} ResourceCapacitySingle
 * @property {string} kind - Capacity mode discriminator
 * @property {number} value - Single capacity value
 * @property {number} [weightLimit] - Optional weight limit
 * @property {string} [skillLevel] - Optional skill level requirement
 */
export declare const ResourceCapacitySingleSchema: z.ZodObject<{
    kind: z.ZodLiteral<"single">;
    value: z.ZodNumber;
    weightLimit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    skillLevel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
/**
 * Resource capacity schema.
 * Discriminated union of mode-specific reservation capacity models.
 *
 * @typedef {ResourceCapacityRange|ResourceCapacityOccupancy|ResourceCapacitySingle} ResourceCapacity
 */
export declare const ResourceCapacitySchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    kind: z.ZodLiteral<"range">;
    min: z.ZodNumber;
    max: z.ZodNumber;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"occupancy">;
    standard: z.ZodNumber;
    max: z.ZodNumber;
    extraFee: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"single">;
    value: z.ZodNumber;
    weightLimit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    skillLevel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>], "kind">;
/**
 * No-pricing strategy schema.
 * Used for resources that do not quote pricing during reservation, such as tables.
 *
 * @typedef {Object} ResourcePricingNone
 * @property {string} kind - Pricing mode discriminator
 * @property {string} [holdPolicy] - Optional hold or cancellation policy
 */
export declare const ResourcePricingNoneSchema: z.ZodObject<{
    kind: z.ZodLiteral<"none">;
    holdPolicy: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
/**
 * Day-of-week pricing strategy schema.
 * Used by room resources with weekday-specific nightly rates.
 *
 * @typedef {Object} ResourcePricingDayOfWeek
 * @property {string} kind - Pricing mode discriminator
 * @property {string} [currency] - ISO 4217 pricing currency
 * @property {Object} rates - Per-day pricing by weekday
 */
export declare const ResourcePricingDayOfWeekSchema: z.ZodObject<{
    kind: z.ZodLiteral<"dayOfWeek">;
    currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    rates: z.ZodObject<{
        mon: z.ZodNumber;
        tue: z.ZodNumber;
        wed: z.ZodNumber;
        thu: z.ZodNumber;
        fri: z.ZodNumber;
        sat: z.ZodNumber;
        sun: z.ZodNumber;
    }, z.core.$strip>;
}, z.core.$strip>;
/**
 * Hourly rental pricing schema.
 * Prices a rental by the hour within a minimum, optional maximum, and booking increment.
 *
 * @typedef {Object} RentalHourlyPricing
 * @property {string} kind - Pricing mode discriminator
 * @property {string} [currency] - ISO 4217 pricing currency
 * @property {number} pricePerHour - Price per rental hour
 * @property {number} minimumDurationMinutes - Minimum rental duration in minutes
 * @property {number} [maximumDurationMinutes] - Maximum rental duration in minutes
 * @property {number} incrementMinutes - Bookable duration increment in minutes
 */
export declare const RentalHourlyPricingSchema: z.ZodObject<{
    kind: z.ZodLiteral<"rentalHourly">;
    currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    pricePerHour: z.ZodNumber;
    minimumDurationMinutes: z.ZodNumber;
    maximumDurationMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    incrementMinutes: z.ZodNumber;
}, z.core.$strip>;
/**
 * Fixed-price rental option schema.
 * One fixed-duration price a customer can choose, such as "Half Day".
 *
 * @typedef {Object} RentalFixedPriceOption
 * @property {string} id - Fixed-price option ID
 * @property {string} name - Option display name
 * @property {number} durationMinutes - Rental duration in minutes
 * @property {number} price - Fixed price for the duration
 * @property {number} sortOrder - Display order
 */
export declare const RentalFixedPriceOptionSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    durationMinutes: z.ZodNumber;
    price: z.ZodNumber;
    sortOrder: z.ZodNumber;
}, z.core.$strip>;
/**
 * Fixed rental pricing schema.
 * Prices a rental with one or more fixed-duration options.
 *
 * @typedef {Object} RentalFixedPricing
 * @property {string} kind - Pricing mode discriminator
 * @property {string} [currency] - ISO 4217 pricing currency
 * @property {RentalFixedPriceOption[]} options - Available fixed-price options
 */
export declare const RentalFixedPricingSchema: z.ZodObject<{
    kind: z.ZodLiteral<"rentalFixed">;
    currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    options: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        durationMinutes: z.ZodNumber;
        price: z.ZodNumber;
        sortOrder: z.ZodNumber;
    }, z.core.$strip>>;
}, z.core.$strip>;
/**
 * Rental pricing schema.
 * Discriminated union of the pricing models available to rental resources.
 *
 * @typedef {RentalHourlyPricing|RentalFixedPricing} RentalPricing
 */
export declare const RentalPricingSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    kind: z.ZodLiteral<"rentalHourly">;
    currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    pricePerHour: z.ZodNumber;
    minimumDurationMinutes: z.ZodNumber;
    maximumDurationMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    incrementMinutes: z.ZodNumber;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"rentalFixed">;
    currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    options: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        durationMinutes: z.ZodNumber;
        price: z.ZodNumber;
        sortOrder: z.ZodNumber;
    }, z.core.$strip>>;
}, z.core.$strip>], "kind">;
/**
 * Resource pricing strategy schema.
 * Discriminated union of supported reservation pricing models.
 *
 * @typedef {ResourcePricingNone|ResourcePricingDayOfWeek|RentalHourlyPricing|RentalFixedPricing} ResourcePricingStrategy
 */
export declare const ResourcePricingStrategySchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    kind: z.ZodLiteral<"none">;
    holdPolicy: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"dayOfWeek">;
    currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    rates: z.ZodObject<{
        mon: z.ZodNumber;
        tue: z.ZodNumber;
        wed: z.ZodNumber;
        thu: z.ZodNumber;
        fri: z.ZodNumber;
        sat: z.ZodNumber;
        sun: z.ZodNumber;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"rentalHourly">;
    currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    pricePerHour: z.ZodNumber;
    minimumDurationMinutes: z.ZodNumber;
    maximumDurationMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    incrementMinutes: z.ZodNumber;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"rentalFixed">;
    currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    options: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        durationMinutes: z.ZodNumber;
        price: z.ZodNumber;
        sortOrder: z.ZodNumber;
    }, z.core.$strip>>;
}, z.core.$strip>], "kind">;
/**
 * Resource attribute schema.
 * Stores flexible key/value attributes for resource catalog filtering and integrations.
 *
 * @typedef {Object} ResourceAttribute
 * @property {string} key - Attribute key
 * @property {string} value - Attribute value
 */
export declare const ResourceAttributeSchema: z.ZodObject<{
    key: z.ZodString;
    value: z.ZodString;
}, z.core.$strip>;
/**
 * Checklist template item schema.
 * Defines a pickup or return inspection item used by rental reservations.
 *
 * @typedef {Object} ChecklistTemplateItem
 * @property {string} id - Checklist item ID
 * @property {string} label - Staff-facing checklist item label
 * @property {boolean} required - Whether this item is required
 * @property {string} phase - Pickup, return, or both
 */
export declare const ChecklistTemplateItemSchema: z.ZodObject<{
    id: z.ZodString;
    label: z.ZodString;
    required: z.ZodDefault<z.ZodBoolean>;
    phase: z.ZodDefault<z.ZodEnum<{
        both: "both";
        pickup: "pickup";
        return: "return";
    }>>;
}, z.core.$strip>;
export type ChecklistTemplateItem = z.infer<typeof ChecklistTemplateItemSchema>;
/**
 * Resource schema.
 * Defines a reservable resource category such as a table type, room type, or rental item type.
 *
 * @typedef {Object} Resource
 * @property {string} [locationId] - Business location where the resource applies
 * @property {ResourceType} resourceType - Reservation resource type
 * @property {string} [categoryId] - Resource category ID
 * @property {string} name - Resource display name
 * @property {string} [description] - Resource description
 * @property {string[]} [imageUrls] - Public image URLs
 * @property {number} [capacity] - Simple maximum capacity
 * @property {Object} [capacityConfig] - Mode-specific capacity configuration
 * @property {boolean} isAvailable - Whether the resource is available
 * @property {ResourceChannelMapping[]} [channelMappings] - Per-integration resource mappings
 * @property {string} [location] - Physical location label
 * @property {string[]} amenities - Resource amenities
 * @property {string[]} [instances] - Physical resource instance IDs
 * @property {Object} [pricing] - Mode-specific pricing strategy
 * @property {number} [turnoverMinutes] - Reset time between reservations
 * @property {ResourceAttribute[]} [attributes] - Flexible resource attributes
 * @property {Object} [bookingRules] - Booking rules shared with reservation workflows
 * @property {ServiceDepositStrategy} [depositStrategy] - Deposit strategy
 * @property {number} [depositValue] - Deposit override: amount for FIXED, percentage (at most 100) for PERCENTAGE
 * @property {string[]} [taxRuleIds] - Tax rule IDs applied to reservation orders for the resource
 * @property {number} [reservationDuration] - Default reservation duration
 * @property {ResourceReservationDurationUnit} [reservationDurationUnit] - Unit for the default duration
 * @property {ChecklistTemplateItem[]} checklistTemplate - Rental pickup/return checklist items
 * @property {number} [displayOrder] - Display order in resource listings
 * @property {Object} [metadata] - Additional resource metadata
 * @property {CatalogItemDraftStatus} [draft] - Pending catalog draft change, when one exists
 */
export declare const ResourceSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    resourceType: z.ZodEnum<typeof ResourceType>;
    categoryId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    imageUrls: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodURL>>>;
    capacity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    capacityConfig: z.ZodOptional<z.ZodNullable<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"range">;
        min: z.ZodNumber;
        max: z.ZodNumber;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"occupancy">;
        standard: z.ZodNumber;
        max: z.ZodNumber;
        extraFee: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"single">;
        value: z.ZodNumber;
        weightLimit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        skillLevel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>], "kind">>>;
    isAvailable: z.ZodDefault<z.ZodBoolean>;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../../type-definitions").BusinessIntegrationProvider>;
        externalResourceId: z.ZodString;
    }, z.core.$strip>>>>;
    location: z.ZodOptional<z.ZodString>;
    amenities: z.ZodDefault<z.ZodArray<z.ZodString>>;
    instances: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    pricing: z.ZodOptional<z.ZodNullable<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"none">;
        holdPolicy: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"dayOfWeek">;
        currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        rates: z.ZodObject<{
            mon: z.ZodNumber;
            tue: z.ZodNumber;
            wed: z.ZodNumber;
            thu: z.ZodNumber;
            fri: z.ZodNumber;
            sat: z.ZodNumber;
            sun: z.ZodNumber;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"rentalHourly">;
        currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        pricePerHour: z.ZodNumber;
        minimumDurationMinutes: z.ZodNumber;
        maximumDurationMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        incrementMinutes: z.ZodNumber;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"rentalFixed">;
        currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        options: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
            durationMinutes: z.ZodNumber;
            price: z.ZodNumber;
            sortOrder: z.ZodNumber;
        }, z.core.$strip>>;
    }, z.core.$strip>], "kind">>>;
    turnoverMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    attributes: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        key: z.ZodString;
        value: z.ZodString;
    }, z.core.$strip>>>>;
    bookingRules: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        onlineEnabled: z.ZodDefault<z.ZodBoolean>;
        existingOnly: z.ZodDefault<z.ZodBoolean>;
        requiresConsult: z.ZodDefault<z.ZodBoolean>;
        maxDaysOut: z.ZodDefault<z.ZodNumber>;
        minNoticeHours: z.ZodDefault<z.ZodNumber>;
        lateCancelHours: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>>;
    depositStrategy: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof ServiceDepositStrategy>>>;
    depositValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    taxRuleIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    reservationDuration: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    reservationDurationUnit: z.ZodNullable<z.ZodOptional<z.ZodEnum<typeof ResourceReservationDurationUnit>>>;
    checklistTemplate: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        required: z.ZodDefault<z.ZodBoolean>;
        phase: z.ZodDefault<z.ZodEnum<{
            both: "both";
            pickup: "pickup";
            return: "return";
        }>>;
    }, z.core.$strip>>>;
    displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    draft: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        state: z.ZodEnum<typeof import("../../../type-definitions").CatalogItemDraftState>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Schema for creating a new reservation resource.
 *
 * @remarks
 * A reservation resource must be created with at least one instance, except for
 * table resources, where instances are optional at creation time. Capacity and
 * pricing must match the resource type, and a percentage deposit cannot exceed 100.
 */
export declare const CreateResourceSchema: z.ZodObject<{
    capacity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    channelMappings: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../../type-definitions").BusinessIntegrationProvider>;
        externalResourceId: z.ZodString;
    }, z.core.$strip>>>>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    isAvailable: z.ZodDefault<z.ZodBoolean>;
    displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    taxRuleIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    categoryId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    imageUrls: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodURL>>>;
    pricing: z.ZodOptional<z.ZodNullable<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"none">;
        holdPolicy: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"dayOfWeek">;
        currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        rates: z.ZodObject<{
            mon: z.ZodNumber;
            tue: z.ZodNumber;
            wed: z.ZodNumber;
            thu: z.ZodNumber;
            fri: z.ZodNumber;
            sat: z.ZodNumber;
            sun: z.ZodNumber;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"rentalHourly">;
        currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        pricePerHour: z.ZodNumber;
        minimumDurationMinutes: z.ZodNumber;
        maximumDurationMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        incrementMinutes: z.ZodNumber;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"rentalFixed">;
        currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        options: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
            durationMinutes: z.ZodNumber;
            price: z.ZodNumber;
            sortOrder: z.ZodNumber;
        }, z.core.$strip>>;
    }, z.core.$strip>], "kind">>>;
    attributes: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        key: z.ZodString;
        value: z.ZodString;
    }, z.core.$strip>>>>;
    amenities: z.ZodDefault<z.ZodArray<z.ZodString>>;
    resourceType: z.ZodEnum<typeof ResourceType>;
    capacityConfig: z.ZodOptional<z.ZodNullable<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"range">;
        min: z.ZodNumber;
        max: z.ZodNumber;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"occupancy">;
        standard: z.ZodNumber;
        max: z.ZodNumber;
        extraFee: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"single">;
        value: z.ZodNumber;
        weightLimit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        skillLevel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>], "kind">>>;
    location: z.ZodOptional<z.ZodString>;
    turnoverMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    bookingRules: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        onlineEnabled: z.ZodDefault<z.ZodBoolean>;
        existingOnly: z.ZodDefault<z.ZodBoolean>;
        requiresConsult: z.ZodDefault<z.ZodBoolean>;
        maxDaysOut: z.ZodDefault<z.ZodNumber>;
        minNoticeHours: z.ZodDefault<z.ZodNumber>;
        lateCancelHours: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>>;
    depositStrategy: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof ServiceDepositStrategy>>>;
    depositValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    reservationDuration: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    reservationDurationUnit: z.ZodNullable<z.ZodOptional<z.ZodEnum<typeof ResourceReservationDurationUnit>>>;
    checklistTemplate: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        required: z.ZodDefault<z.ZodBoolean>;
        phase: z.ZodDefault<z.ZodEnum<{
            both: "both";
            pickup: "pickup";
            return: "return";
        }>>;
    }, z.core.$strip>>>;
    placement: z.ZodOptional<z.ZodObject<{
        placementIntent: z.ZodObject<{
            mode: z.ZodEnum<{
                BEGINNING: "BEGINNING";
                END: "END";
                KEEP_CURRENT: "KEEP_CURRENT";
                BEFORE_ITEM: "BEFORE_ITEM";
                AFTER_ITEM: "AFTER_ITEM";
                ABSOLUTE_INDEX: "ABSOLUTE_INDEX";
            }>;
        }, z.core.$strip>;
        anchorItemId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        absoluteIndex: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>;
    instances: z.ZodDefault<z.ZodArray<z.ZodObject<{
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        status: z.ZodDefault<z.ZodEnum<typeof import("./reservation-resource-instance.schema").ResourceInstanceStatus>>;
        metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
        name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        channelMappings: z.ZodOptional<z.ZodArray<z.ZodObject<{
            businessIntegrationConfigurationId: z.ZodString;
            businessIntegrationProvider: z.ZodEnum<typeof import("../../../type-definitions").BusinessIntegrationProvider>;
            externalResourceInstanceId: z.ZodString;
        }, z.core.$strip>>>;
        locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        isAvailable: z.ZodDefault<z.ZodBoolean>;
        attributes: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            key: z.ZodString;
            value: z.ZodString;
        }, z.core.$strip>>>>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Schema for updating an existing reservation resource.
 * All fields optional except id. Physical instances are managed through the resource instance
 * schemas, so instances are neither created nor relinked by a resource update. The supplied
 * capacity, pricing, and deposit fields are checked against each other and the supplied resource type.
 */
export declare const UpdateResourceSchema: z.ZodObject<import("../../../utils/update-schema.utils").WithoutUpdateDefaults<{
    capacity: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    metadata: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>>;
    description: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    name: z.ZodOptional<z.ZodString>;
    channelMappings: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        businessIntegrationConfigurationId: z.ZodString;
        businessIntegrationProvider: z.ZodEnum<typeof import("../../../type-definitions").BusinessIntegrationProvider>;
        externalResourceId: z.ZodString;
    }, z.core.$strip>>>>>;
    locationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    placement: z.ZodOptional<z.ZodOptional<z.ZodObject<{
        placementIntent: z.ZodObject<{
            mode: z.ZodEnum<{
                BEGINNING: "BEGINNING";
                END: "END";
                KEEP_CURRENT: "KEEP_CURRENT";
                BEFORE_ITEM: "BEFORE_ITEM";
                AFTER_ITEM: "AFTER_ITEM";
                ABSOLUTE_INDEX: "ABSOLUTE_INDEX";
            }>;
        }, z.core.$strip>;
        anchorItemId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        absoluteIndex: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>;
    isAvailable: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    displayOrder: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    taxRuleIds: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>>;
    categoryId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    imageUrls: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodURL>>>>;
    pricing: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"none">;
        holdPolicy: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"dayOfWeek">;
        currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        rates: z.ZodObject<{
            mon: z.ZodNumber;
            tue: z.ZodNumber;
            wed: z.ZodNumber;
            thu: z.ZodNumber;
            fri: z.ZodNumber;
            sat: z.ZodNumber;
            sun: z.ZodNumber;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"rentalHourly">;
        currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        pricePerHour: z.ZodNumber;
        minimumDurationMinutes: z.ZodNumber;
        maximumDurationMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        incrementMinutes: z.ZodNumber;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"rentalFixed">;
        currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        options: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
            durationMinutes: z.ZodNumber;
            price: z.ZodNumber;
            sortOrder: z.ZodNumber;
        }, z.core.$strip>>;
    }, z.core.$strip>], "kind">>>>;
    attributes: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        key: z.ZodString;
        value: z.ZodString;
    }, z.core.$strip>>>>>;
    amenities: z.ZodOptional<z.ZodDefault<z.ZodArray<z.ZodString>>>;
    resourceType: z.ZodOptional<z.ZodEnum<typeof ResourceType>>;
    capacityConfig: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"range">;
        min: z.ZodNumber;
        max: z.ZodNumber;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"occupancy">;
        standard: z.ZodNumber;
        max: z.ZodNumber;
        extraFee: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"single">;
        value: z.ZodNumber;
        weightLimit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        skillLevel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>], "kind">>>>;
    location: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    turnoverMinutes: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    bookingRules: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodObject<{
        onlineEnabled: z.ZodDefault<z.ZodBoolean>;
        existingOnly: z.ZodDefault<z.ZodBoolean>;
        requiresConsult: z.ZodDefault<z.ZodBoolean>;
        maxDaysOut: z.ZodDefault<z.ZodNumber>;
        minNoticeHours: z.ZodDefault<z.ZodNumber>;
        lateCancelHours: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>>>;
    depositStrategy: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof ServiceDepositStrategy>>>>;
    depositValue: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    reservationDuration: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
    reservationDurationUnit: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodEnum<typeof ResourceReservationDurationUnit>>>>;
    checklistTemplate: z.ZodOptional<z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        required: z.ZodDefault<z.ZodBoolean>;
        phase: z.ZodDefault<z.ZodEnum<{
            both: "both";
            pickup: "pickup";
            return: "return";
        }>>;
    }, z.core.$strip>>>>;
    id: z.ZodString;
}>, z.core.$strip>;
export type ResourceChannelMapping = z.infer<typeof ResourceChannelMappingSchema>;
export type Resource = z.infer<typeof ResourceSchema>;
export type CreateResource = z.input<typeof CreateResourceSchema>;
export type UpdateResource = z.input<typeof UpdateResourceSchema>;
export type ResourceCapacity = z.infer<typeof ResourceCapacitySchema>;
export type ResourcePricingStrategy = z.infer<typeof ResourcePricingStrategySchema>;
export type RentalHourlyPricing = z.infer<typeof RentalHourlyPricingSchema>;
export type RentalFixedPriceOption = z.infer<typeof RentalFixedPriceOptionSchema>;
export type RentalFixedPricing = z.infer<typeof RentalFixedPricingSchema>;
export type RentalPricing = z.infer<typeof RentalPricingSchema>;
export type ResourceInstanceRef = Pick<ResourceInstance, "id">["id"];
/**
 * Resource filter options.
 * @interface ResourceFilters
 */
export interface ResourceFilters {
    /** Text search across resource name and description */
    search?: string;
    /** Filter by business location ID */
    locationId?: string;
    /** Filter by resource types */
    resourceType?: ResourceType[];
    /** Filter by resource category ID */
    categoryId?: string;
    /** Filter by availability status */
    isAvailable?: boolean;
    /** Filter by supported capacity range */
    capacityRange?: {
        min?: number;
        max?: number;
    };
    /** Filter by physical location label */
    location?: string;
    /** Filter by required amenities */
    amenities?: string[];
    /** Filter by pricing range */
    priceRange?: {
        min?: number;
        max?: number;
    };
}
