import { z } from "zod";
import { BaseModelSchema } from "../../../base.schema";
import { CreateDisplayOrderPlacementSchema } from "../../../type-definitions/display-order";
import {
    BusinessIntegrationChannelMappingBaseSchema,
    CatalogItemDraftStatusSchema,
    ResourceReservationDurationUnit,
    ResourceType,
} from "../../../type-definitions";
import { ServiceBookingRulesSchema, ServiceDepositStrategy } from "../../bookings.shared.schema";
import { CreateResourceInstanceSchema, type ResourceInstance } from "./reservation-resource-instance.schema";
import { withoutUpdateDefaults } from "../../../utils/update-schema.utils";

/**
 * @fileoverview Reservation resource schema definitions.
 * @module business-mgt/reservation-mgt/resource
 */

// ============================================================================
// CHANNEL MAPPING SCHEMAS
// ============================================================================

/**
 * Resource channel mapping schema.
 * Maps a reservation resource to its ID in a connected business integration.
 *
 * @typedef {Object} ResourceChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider
 * @property {string} externalResourceId - Resource ID in the external system
 */
export const ResourceChannelMappingSchema = BusinessIntegrationChannelMappingBaseSchema.safeExtend({
    externalResourceId: z.string().describe("External resource ID for this specific integration."),
}).describe("Per-integration external resource ID mapping");

// ============================================================================
// CAPACITY SCHEMAS
// ============================================================================

/**
 * Capacity range schema.
 * Used by table resources that support a party size range.
 *
 * @typedef {Object} ResourceCapacityRange
 * @property {string} kind - Capacity mode discriminator
 * @property {number} min - Minimum supported party size
 * @property {number} max - Maximum supported party size
 */
export const ResourceCapacityRangeSchema = z.object({
    kind: z.literal("range").describe("Range capacity used by table resources."),
    min: z.number().int().positive().describe("Minimum supported party size."),
    max: z.number().int().positive().describe("Maximum supported party size."),
}).describe("Minimum and maximum party-size capacity for a table resource");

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
export const ResourceCapacityOccupancySchema = z.object({
    kind: z.literal("occupancy").describe("Occupancy capacity used by room resources."),
    standard: z.number().int().positive().describe("Standard occupancy included in base room pricing."),
    max: z.number().int().positive().describe("Maximum allowed occupancy for the room resource."),
    extraFee: z.number().nonnegative().nullable().optional().describe("Optional extra fee for occupancy above standard."),
}).describe("Standard and maximum guest occupancy for a room resource");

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
export const ResourceCapacitySingleSchema = z.object({
    kind: z.literal("single").describe("Single-unit capacity used by rental and generic resources."),
    value: z.number().int().positive().describe("Single capacity value for the resource."),
    weightLimit: z.number().positive().nullable().optional().describe("Optional weight limit for rental resources."),
    skillLevel: z.string().nullable().optional().describe("Optional skill level requirement for rental eligibility."),
}).describe("Single capacity with optional rental weight and skill constraints");

/**
 * Resource capacity schema.
 * Discriminated union of mode-specific reservation capacity models.
 *
 * @typedef {ResourceCapacityRange|ResourceCapacityOccupancy|ResourceCapacitySingle} ResourceCapacity
 */
export const ResourceCapacitySchema = z.discriminatedUnion("kind", [
    ResourceCapacityRangeSchema,
    ResourceCapacityOccupancySchema,
    ResourceCapacitySingleSchema,
]);

// ============================================================================
// PRICING SCHEMAS
// ============================================================================

/** Three-letter uppercase ISO 4217 currency code used by priced resources. */
const ResourcePricingCurrencySchema = z.string()
    .regex(/^[A-Z]{3}$/, "currency must be a three-letter uppercase ISO 4217 code")
    .nullable()
    .optional()
    .describe("Three-letter uppercase ISO 4217 pricing currency, such as USD.");

/**
 * No-pricing strategy schema.
 * Used for resources that do not quote pricing during reservation, such as tables.
 *
 * @typedef {Object} ResourcePricingNone
 * @property {string} kind - Pricing mode discriminator
 * @property {string} [holdPolicy] - Optional hold or cancellation policy
 */
export const ResourcePricingNoneSchema = z.object({
    kind: z.literal("none").describe("No direct resource price; used by table resources."),
    holdPolicy: z.string().nullable().optional().describe("Optional hold or cancellation policy shown for non-priced resources."),
}).describe("Non-priced resource strategy with an optional hold policy");

/**
 * Day-of-week pricing strategy schema.
 * Used by room resources with weekday-specific nightly rates.
 *
 * @typedef {Object} ResourcePricingDayOfWeek
 * @property {string} kind - Pricing mode discriminator
 * @property {string} [currency] - ISO 4217 pricing currency
 * @property {Object} rates - Per-day pricing by weekday
 */
export const ResourcePricingDayOfWeekSchema = z.object({
    kind: z.literal("dayOfWeek").describe("Per-weekday pricing used by room resources."),
    currency: ResourcePricingCurrencySchema,
    rates: z.object({
        mon: z.number().nonnegative().describe("Monday rate."),
        tue: z.number().nonnegative().describe("Tuesday rate."),
        wed: z.number().nonnegative().describe("Wednesday rate."),
        thu: z.number().nonnegative().describe("Thursday rate."),
        fri: z.number().nonnegative().describe("Friday rate."),
        sat: z.number().nonnegative().describe("Saturday rate."),
        sun: z.number().nonnegative().describe("Sunday rate."),
    }).describe("Per-day pricing by weekday."),
}).describe("Room pricing with an explicit rate for every weekday");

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
export const RentalHourlyPricingSchema = z.object({
    kind: z.literal("rentalHourly").describe("Hourly pricing used by rental resources."),
    currency: ResourcePricingCurrencySchema,
    pricePerHour: z.number().nonnegative().describe("Price per rental hour."),
    minimumDurationMinutes: z.number().int().positive().describe("Minimum rental duration in minutes."),
    maximumDurationMinutes: z.number().int().positive().nullable().optional().describe("Maximum rental duration in minutes. Null or omitted means no maximum."),
    incrementMinutes: z.number().int().positive().describe("Bookable duration increment in minutes."),
}).superRefine((data, ctx) => {
    if (data.maximumDurationMinutes != null && data.maximumDurationMinutes < data.minimumDurationMinutes) {
        ctx.addIssue({
            code: "custom",
            path: ["maximumDurationMinutes"],
            message: "maximumDurationMinutes must be greater than or equal to minimumDurationMinutes",
        });
    }
}).describe("Hourly rental pricing with minimum, maximum, and increment durations");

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
export const RentalFixedPriceOptionSchema = z.object({
    id: z.string().describe("Fixed-price option ID, referenced by rental reservations and slot queries as pricingOptionId."),
    name: z.string().describe("Fixed-price option display name, such as 'Half Day'."),
    durationMinutes: z.number().int().positive().describe("Rental duration in minutes."),
    price: z.number().nonnegative().describe("Fixed price for the rental duration."),
    sortOrder: z.number().int().nonnegative().describe("Display order of the option. Lower numbers appear first."),
}).describe("Fixed-duration rental price option");

/**
 * Fixed rental pricing schema.
 * Prices a rental with one or more fixed-duration options.
 *
 * @typedef {Object} RentalFixedPricing
 * @property {string} kind - Pricing mode discriminator
 * @property {string} [currency] - ISO 4217 pricing currency
 * @property {RentalFixedPriceOption[]} options - Available fixed-price options
 */
export const RentalFixedPricingSchema = z.object({
    kind: z.literal("rentalFixed").describe("Fixed-duration option pricing used by rental resources."),
    currency: ResourcePricingCurrencySchema,
    options: z.array(RentalFixedPriceOptionSchema).min(1).describe("Available fixed-price rental options. Option IDs and durations must be unique."),
}).superRefine((data, ctx) => {
    const optionIds = new Set<string>();
    const durations = new Set<number>();

    for (const [index, option] of data.options.entries()) {
        if (optionIds.has(option.id)) {
            ctx.addIssue({
                code: "custom",
                path: ["options", index, "id"],
                message: "Fixed-price option IDs must be unique",
            });
        }
        optionIds.add(option.id);

        if (durations.has(option.durationMinutes)) {
            ctx.addIssue({
                code: "custom",
                path: ["options", index, "durationMinutes"],
                message: "Fixed-price option durations must be unique",
            });
        }
        durations.add(option.durationMinutes);
    }
}).describe("Rental pricing offering one or more fixed-duration price options");

/**
 * Rental pricing schema.
 * Discriminated union of the pricing models available to rental resources.
 *
 * @typedef {RentalHourlyPricing|RentalFixedPricing} RentalPricing
 */
export const RentalPricingSchema = z.discriminatedUnion("kind", [
    RentalHourlyPricingSchema,
    RentalFixedPricingSchema,
]);

/**
 * Resource pricing strategy schema.
 * Discriminated union of supported reservation pricing models.
 *
 * @typedef {ResourcePricingNone|ResourcePricingDayOfWeek|RentalHourlyPricing|RentalFixedPricing} ResourcePricingStrategy
 */
export const ResourcePricingStrategySchema = z.discriminatedUnion("kind", [
    ResourcePricingNoneSchema,
    ResourcePricingDayOfWeekSchema,
    RentalHourlyPricingSchema,
    RentalFixedPricingSchema,
]);

// ============================================================================
// ATTRIBUTE AND CHECKLIST SCHEMAS
// ============================================================================

/**
 * Resource attribute schema.
 * Stores flexible key/value attributes for resource catalog filtering and integrations.
 *
 * @typedef {Object} ResourceAttribute
 * @property {string} key - Attribute key
 * @property {string} value - Attribute value
 */
export const ResourceAttributeSchema = z.object({
    key: z.string().describe("Attribute key used for filtering, display, or integrations."),
    value: z.string().describe("Attribute value associated with this resource."),
});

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
export const ChecklistTemplateItemSchema = z.object({
    id: z.string().describe("Checklist item ID."),
    label: z.string().describe("Checklist item label shown to staff."),
    required: z.boolean().default(true).describe("Whether this item must be checked before completing pickup or return."),
    phase: z.enum(["pickup", "return", "both"]).default("both").describe("When this checklist item should be completed."),
});

export type ChecklistTemplateItem = z.infer<typeof ChecklistTemplateItemSchema>;

// ============================================================================
// RESOURCE SCHEMA
// ============================================================================

/**
 * Resource fields shared by the read model and the create/update payloads.
 */
const ResourceFieldsSchema = BaseModelSchema.safeExtend({
    locationId: z.string().nullable().optional().describe("Business location ID where this resource applies. Null applies across locations."),
    resourceType: z.enum(ResourceType).describe("Reservation resource type, such as table, room, rental, or generic resource."),
    categoryId: z.string().nullable().optional().describe("Resource category ID used for grouping and filtering."),
    name: z.string().describe("Display name of the reservable resource."),
    description: z.string().nullable().optional().describe("Customer or staff-facing description of the reservable resource."),
    imageUrls: z.array(z.url()).nullable().optional().describe("Public image URLs used to present the resource in reservation flows."),
    capacity: z.number().int().positive().nullable().optional().describe("Simple maximum capacity for the resource when a detailed capacityConfig is not needed."),
    capacityConfig: ResourceCapacitySchema.nullable().optional().describe("Mode-specific capacity configuration for table, room, or rental resources."),
    isAvailable: z.boolean().default(true).describe("Whether this resource is available for new reservations."),
    channelMappings: z.array(ResourceChannelMappingSchema).nullable().optional().describe("Per-integration resource ID mappings for external platform synchronization."),
    location: z.string().optional().describe("Physical location label for the resource, such as floor, building, or pickup area."),
    amenities: z.array(z.string()).default([]).describe("Amenities or features available for this resource."),
    instances: z.array(z.string()).nullable().optional().describe("Resource instance IDs for physical units under this resource."),
    pricing: ResourcePricingStrategySchema.nullable().optional().describe("Mode-specific pricing strategy: none for tables, dayOfWeek for rooms, rentalHourly or rentalFixed for rentals."),
    turnoverMinutes: z.number().int().nonnegative().nullable().optional().describe("Turnover or reset time in minutes between reservations."),
    attributes: z.array(ResourceAttributeSchema).nullable().optional().describe("Flexible key/value attributes for filtering, display, or integrations."),
    bookingRules: ServiceBookingRulesSchema.nullable().optional().describe("Booking rules shared with service and reservation workflows."),
    depositStrategy: z.enum(ServiceDepositStrategy).nullable().optional().describe("Deposit strategy shared with service and reservation workflows."),
    depositValue: z.number().finite().nonnegative().nullable().optional().describe("Security deposit override for this resource: a monetary amount for the FIXED strategy, or a percentage (at most 100) for the PERCENTAGE strategy."),
    taxRuleIds: z.array(z.string()).nullable().optional().describe("Tax rule IDs applied to reservation orders for this resource."),
    reservationDuration: z.number().int().positive().nullable().optional().describe("Default reservation duration for this resource."),
    reservationDurationUnit: z.enum(ResourceReservationDurationUnit).optional().nullable().describe("Unit of the default reservation duration."),
    checklistTemplate: z.array(ChecklistTemplateItemSchema).default([]).describe("Pickup and return checklist template items for rental resources."),
    displayOrder: z.number().int().nonnegative().nullable().optional().describe("Numeric display order for resource listings. Lower numbers appear first."),
    metadata: z.record(z.string(), z.any()).nullable().optional().describe("Additional structured metadata for resource integrations and rendering."),
});

type ResourceModeFields = Pick<
    z.infer<typeof ResourceFieldsSchema>,
    "resourceType" | "capacityConfig" | "pricing" | "depositStrategy" | "depositValue"
>;

/**
 * A percentage deposit cannot exceed 100. Capacity and pricing must match the mode of the resource type:
 * tables use range/none, rooms use occupancy/dayOfWeek, rentals use single and rentalHourly/rentalFixed.
 * Every field is optional so the same rules apply to the fields supplied in an update.
 */
function refineResourceModes(data: Partial<ResourceModeFields>, ctx: z.RefinementCtx): void {
    if (data.depositStrategy === ServiceDepositStrategy.PERCENTAGE && data.depositValue != null && data.depositValue > 100) {
        ctx.addIssue({ code: "custom", path: ["depositValue"], message: "Percentage deposits cannot exceed 100" });
    }

    if (data.capacityConfig?.kind === "range" && data.capacityConfig.max < data.capacityConfig.min) {
        ctx.addIssue({
            code: "custom",
            path: ["capacityConfig", "max"],
            message: "capacityConfig.max must be greater than or equal to capacityConfig.min",
        });
    }

    if (data.capacityConfig?.kind === "occupancy" && data.capacityConfig.max < data.capacityConfig.standard) {
        ctx.addIssue({
            code: "custom",
            path: ["capacityConfig", "max"],
            message: "capacityConfig.max must be greater than or equal to capacityConfig.standard",
        });
    }

    if (data.resourceType === ResourceType.TABLE) {
        if (data.capacityConfig?.kind && data.capacityConfig.kind !== "range") {
            ctx.addIssue({
                code: "custom",
                path: ["capacityConfig", "kind"],
                message: "Table resources must use capacityConfig.kind 'range'",
            });
        }
        if (data.pricing?.kind && data.pricing.kind !== "none") {
            ctx.addIssue({
                code: "custom",
                path: ["pricing", "kind"],
                message: "Table resources must use pricing.kind 'none'",
            });
        }
    }

    if (data.resourceType === ResourceType.ROOM) {
        if (data.capacityConfig?.kind && data.capacityConfig.kind !== "occupancy") {
            ctx.addIssue({
                code: "custom",
                path: ["capacityConfig", "kind"],
                message: "Room resources must use capacityConfig.kind 'occupancy'",
            });
        }
        if (data.pricing?.kind && data.pricing.kind !== "dayOfWeek") {
            ctx.addIssue({
                code: "custom",
                path: ["pricing", "kind"],
                message: "Room resources must use pricing.kind 'dayOfWeek'",
            });
        }
    }

    if (data.resourceType === ResourceType.RENTAL) {
        if (data.capacityConfig?.kind && data.capacityConfig.kind !== "single") {
            ctx.addIssue({
                code: "custom",
                path: ["capacityConfig", "kind"],
                message: "Rental resources must use capacityConfig.kind 'single'",
            });
        }
        if (data.pricing?.kind && data.pricing.kind !== "rentalHourly" && data.pricing.kind !== "rentalFixed") {
            ctx.addIssue({
                code: "custom",
                path: ["pricing", "kind"],
                message: "Rental resources must use pricing.kind 'rentalHourly' or 'rentalFixed'",
            });
        }
    }
}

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
export const ResourceSchema = ResourceFieldsSchema.safeExtend({
    draft: CatalogItemDraftStatusSchema.nullable().optional().describe("Pending change of the working catalog draft; absent when the resource has none."),
}).superRefine(refineResourceModes);

// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================

/**
 * Object shape for creating a reservation resource.
 * Omits auto-generated fields and replaces the read-model `instances` ID list with
 * embedded instance definitions to be created alongside the resource.
 */
const CreateResourceObjectSchema = ResourceFieldsSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    // Replaced below with embedded create-instance definitions (no parent resourceId)
    instances: true,
}).safeExtend({
    placement: CreateDisplayOrderPlacementSchema.optional().describe("Optional placement for display ordering."),
    instances: z.array(CreateResourceInstanceSchema.omit({ resourceId: true })).default([]).describe("Physical instances to create with this resource. At least one is required for every resource type except table; the parent resource ID is assigned by the server."),
});

/**
 * Schema for creating a new reservation resource.
 *
 * @remarks
 * A reservation resource must be created with at least one instance, except for
 * table resources, where instances are optional at creation time. Capacity and
 * pricing must match the resource type, and a percentage deposit cannot exceed 100.
 */
export const CreateResourceSchema = CreateResourceObjectSchema.superRefine((data, ctx) => {
    refineResourceModes(data, ctx);
    if (data.resourceType !== ResourceType.TABLE && data.instances.length < 1) {
        ctx.addIssue({
            code: "custom",
            path: ["instances"],
            message: "A reservation resource must have at least one instance, except for table resources",
        });
    }
});

/**
 * Schema for updating an existing reservation resource.
 * All fields optional except id. Physical instances are managed through the resource instance
 * schemas, so instances are neither created nor relinked by a resource update. The supplied
 * capacity, pricing, and deposit fields are checked against each other and the supplied resource type.
 */
export const UpdateResourceSchema = withoutUpdateDefaults(CreateResourceObjectSchema.omit({ instances: true }).partial().safeExtend({
    id: z.string().describe("Unique identifier of the reservation resource to update."),
})).superRefine(refineResourceModes);

// ============================================================================
// TYPE EXPORTS
// ============================================================================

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

// ============================================================================
// QUERY OPTIONS
// ============================================================================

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
    capacityRange?: { min?: number; max?: number };
    /** Filter by physical location label */
    location?: string;
    /** Filter by required amenities */
    amenities?: string[];
    /** Filter by pricing range */
    priceRange?: { min?: number; max?: number };
}
