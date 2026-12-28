import z from "zod";

/**
 * External business platform a record is integrated with.
 *
 * @enum {string}
 */
export enum BusinessIntegrationProvider {
    SQUARE = "SQUARE",
    TOAST = "TOAST",
    CLOVER = "CLOVER",
    HUBSPOT = "HUBSPOT",
    HIGHLEVEL = "HIGHLEVEL",
    SALESFORCE = "SALESFORCE",
    SHOPIFY = "SHOPIFY",
    ETSY = "ETSY",
    ZOHO = "ZOHO",
    ZOHO_BOOKINGS = "ZOHO_BOOKINGS",
    ZOHO_COMMERCE = "ZOHO_COMMERCE",
    LIGHTSPEED = "LIGHTSPEED",
    MEWS = "MEWS",
    CLOUDBEDS = "CLOUDBEDS",
    STRIPE = "STRIPE",
    STRIPE_CONNECT = "STRIPE_CONNECT",
    OPENTABLE = "OPENTABLE",
    UBER_EATS = "UBER_EATS",
    WOLT = "WOLT",
    BOLT_FOOD = "BOLT_FOOD",
    DOORDASH = "DOORDASH",
    ZEN_PLANNER = "ZEN_PLANNER",
    QUICKBOOKS_ONLINE = "QUICKBOOKS_ONLINE",
    XERO = "XERO",
    EASYPOST = "EASYPOST",
    SHIPPO = "SHIPPO",
    UBER_DIRECT = "UBER_DIRECT",
    TERMINAL_AFRICA = "TERMINAL_AFRICA",
    CHOWDECK = "CHOWDECK",
    DOORDASH_DRIVE = "DOORDASH_DRIVE",
    OTHER = "OTHER",
}

/**
 * Business integration identity shared by every external entity mapping.
 */
export const BusinessIntegrationChannelMappingBaseSchema = z.object({
    businessIntegrationConfigurationId: z.string().describe("Business integration configuration ID for this mapping"),
    businessIntegrationProvider: z.enum(BusinessIntegrationProvider).describe("Business integration provider for this mapping"),
}).describe("Business integration identity fields for external entity mappings");

export type BusinessIntegrationChannelMappingBase = z.infer<typeof BusinessIntegrationChannelMappingBaseSchema>;

/**
 * External reference schema for records synchronized with or imported from an external system.
 */
export const ExternalRefSchema = BusinessIntegrationChannelMappingBaseSchema.safeExtend({
    externalId: z.string().describe("Record ID in external system"),
    url: z.url().nullable().optional().describe("Direct link to record in external system"),
    syncedAt: z.number().nullable().optional().describe("Last sync timestamp"),
}).describe("External system reference for imported/synced records");

export type ExternalRef = z.infer<typeof ExternalRefSchema>;

/**
 * Pending change a working draft holds on a catalog item.
 *
 * @enum {string}
 */
export enum CatalogItemDraftState {
    /** The item was created in the draft and is not live until the draft is published. */
    CREATED = "CREATED",
    /** The item is live; the draft holds its pending content. */
    UPDATED = "UPDATED",
    /** The item is live; publishing the draft deletes it. */
    DELETED = "DELETED",
}

/**
 * Public view of a catalog item's pending draft change: its state only.
 */
export const CatalogItemDraftStatusSchema = z.object({
    state: z.enum(CatalogItemDraftState).describe("What publishing the draft does to the item"),
}).describe("Pending change of the working draft; absent when the item has none");

export type CatalogItemDraftStatus = z.infer<typeof CatalogItemDraftStatusSchema>;

export enum CalendarProvider {
  GOOGLE = 'google',
  OUTLOOK = 'outlook',
  CALENDLY = 'calendly',
  YANDEX = 'yandex',
  CUSTOM = 'custom',
}
 
/**
 * Reservation resource type.
 * Identifies the kind of resource used by reservation and resource-management schemas.
 *
 * @enum {string}
 */
export enum ResourceType {
    TABLE = "table",
    ROOM = "room",
    RENTAL = "rental",
    RESOURCE = "resource",
}

export enum ResourceReservationDurationUnit {
    MINUTES = "minutes",
    HOURS = "hours",
    NIGHTS = "nights"
}

export enum ReservationSettingType {
    CAPACITY = "capacity",
    RESOURCE_SPECIFIC = "resource_specific",
}

/**
 * Reservation lifecycle status.
 * Shared status enum for table and room reservation workflows.
 *
 * @enum {string}
 */
export enum ReservationStatus {
    PENDING = "pending",
    CONFIRMED = "confirmed",
    ARRIVED = "arrived",
    SEATED = "seated",
    FINISHING = "finishing",
    COMPLETED = "completed",
    NO_SHOW = "no_show",
    CANCELLED = "cancelled",
    /** A table party waiting for a table: no table held, no payment taken. Seated or cleared by the host. */
    WAITLISTED = "waitlisted",
}

export enum AppointmentStatus {
    PENDING = 'pending',
    CONFIRMED = 'confirmed',
    CANCELLED = 'cancelled',
    COMPLETED = 'completed',
    NO_SHOW = 'no_show'     // For revenue tracking
}

export enum ServiceProviderTimeOffType {
    RECURRING = "recurring",
    SPECIFIC = "specific",
}

export enum ServiceProviderTimeOffStatus {
    APPROVED = "approved",
    PENDING = "pending",
    REJECTED = "rejected",
}

export enum OrderStatus {
    PENDING = 'pending',
    CONFIRMED = 'confirmed',
    PREPARING = 'preparing',
    READY = 'ready',
    /** Parcel label bought and tracking assigned; with the carrier for delivery. */
    SHIPPED = 'shipped',
    OUT_FOR_DELIVERY = 'out_for_delivery',
    COMPLETED = 'completed',
    CANCELLED = 'cancelled',
    RETURNED = 'returned',
}

export enum PaymentStatus {
    NOT_REQUIRED = 'not_required',
    PENDING = 'pending',
    PAID = 'paid',
    PARTIAL = 'partial',
    FAILED = 'failed',
    REFUNDED = 'refunded'
}

export enum MenuOrderType {
    DINE_IN = 'dine_in',
    TAKEOUT = 'takeout',
    DELIVERY = 'delivery',
    /** Ordered from a hotel room and taken to it. */
    ROOM_SERVICE = 'room_service'
};

/**
 * Where an order, appointment or reservation was created. Server-owned and read-only.
 *
 * @enum {string}
 */
export enum CatalogTransactionCreationOrigin {
    WIIL = "WIIL",
    EXTERNAL = "EXTERNAL",
    UNKNOWN = "UNKNOWN",
}

export const CatalogTransactionCreationOriginSchema = z.enum(CatalogTransactionCreationOrigin)
    .describe("Where the transaction was created (server-owned, read-only)");

export enum InventoryUnit {
    EACH = 'each',               // Single item
    PACK = 'pack',               // Small group/package (e.g., 6-pack)
    BOX = 'box',                 // Boxed items
    CASE = 'case',               // Larger shipping case
    DOZEN = 'dozen',             // 12 items
    PAIR = 'pair',               // Shoes, gloves, etc.
    GRAM = 'gram',               // For small quantities (e.g., spices)
    POUNDS = 'lbs',              // Pounds
    KILOGRAM = 'kg',             // Kilogram
    MILLILITER = 'ml',           // Milliliter
    LITER = 'l',                 // Liter
    METER = 'm',                 // Meter
    CENTIMETER = 'cm',           // Centimeter
    ROLL = 'rl',                 // Roll
    SET = 'set',                 // Set
    OTHER = 'other'              // Catch-all for anything else
}

export enum StockStatus {
    IN_STOCK = 'in_stock',
    LOW_STOCK = 'low_stock',
    OUT_OF_STOCK = 'out_of_stock',
    DISCONTINUED = 'discontinued'
}

// ============================================================================
// SHARED TIME AND SCHEDULE SCHEMAS
// ============================================================================

/**
 * Time slot schema for scheduling.
 * Defines a start and end time in HH:MM format.
 */
export const TimeSlotSchema = z.object({
    start: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format (HH:MM)').describe("Start time in HH:MM format"),
    end: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format (HH:MM)').describe("End time in HH:MM format"),
});

/**
 * Break time schema (alias for TimeSlotSchema).
 */
export const BreakTimeSchema = TimeSlotSchema;

/**
 * Simple day schedule schema.
 * Defines basic availability for a single day.
 */
export const SimpleDayScheduleSchema = z.object({
    isOpen: z.boolean().describe("Whether available this day"),
    startTime: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format (HH:MM)').describe("Start time"),
    endTime: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format (HH:MM)').describe("End time"),
});

/**
 * Day schedule schema with break times.
 * Extends simple day schedule with break periods.
 */
export const DayScheduleSchema = SimpleDayScheduleSchema.extend({
    breakTimes: z.array(BreakTimeSchema).optional().describe("Break periods during the day"),
});

/**
 * Simple weekly schedule schema.
 * Record of day index (0-6) to simple day schedule.
 */
export const SimpleWeeklyScheduleSchema = z.record(
    z.string().regex(/^[0-6]$/, 'Day must be 0-6'),
    SimpleDayScheduleSchema
).describe("Weekly schedule without breaks");

/**
 * Weekly schedule schema with breaks.
 * Record of day index (0-6) to full day schedule with breaks.
 */
export const WeeklyScheduleSchema = z.record(
    z.string().regex(/^[0-6]$/, 'Day must be 0-6'),
    DayScheduleSchema
).describe("Weekly business hours schedule with breaks");

export type TimeSlot = z.infer<typeof TimeSlotSchema>;
export type BreakTime = z.infer<typeof BreakTimeSchema>;
export type SimpleDaySchedule = z.infer<typeof SimpleDayScheduleSchema>;
export type DaySchedule = z.infer<typeof DayScheduleSchema>;
export type SimpleWeeklySchedule = z.infer<typeof SimpleWeeklyScheduleSchema>;
export type WeeklySchedule = z.infer<typeof WeeklyScheduleSchema>;

// Customer-related enums

export enum PreferredContactMethod {
    EMAIL = 'email',
    PHONE = 'phone',
    SMS = 'sms',
}

export enum BestTimeToCall {
    MORNING = 'morning',
    AFTERNOON = 'afternoon',
    EVENING = 'evening',
    ANYTIME = 'anytime'
}

// Property Management Enums
export enum PropertyType {
    RESIDENTIAL = 'residential',
    COMMERCIAL = 'commercial',
    LAND = 'land'
}

export enum PropertySubType {
    // Residential
    HOUSE = 'house',
    APARTMENT = 'apartment',
    CONDO = 'condo',
    TOWNHOUSE = 'townhouse',
    VILLA = 'villa',
    // Commercial
    OFFICE = 'office',
    RETAIL = 'retail',
    WAREHOUSE = 'warehouse',
    INDUSTRIAL = 'industrial',
    // Land
    LOT = 'lot',
    FARM = 'farm',
    ACREAGE = 'acreage'
}

export enum ListingType {
    SALE = 'sale',
    RENT = 'rent',
    BOTH = 'both'
}

export enum ListingStatus {
    DRAFT = 'draft',
    ACTIVE = 'active',
    UNDER_OFFER = 'under_offer',
    SOLD = 'sold',
    LEASED = 'leased',
    WITHDRAWN = 'withdrawn'
}

export enum PropertyCondition {
    NEW = 'new',
    EXCELLENT = 'excellent',
    GOOD = 'good',
    FAIR = 'fair',
    NEEDS_WORK = 'needs_work'
}

export enum RentalPeriod {
    DAILY = 'daily',
    WEEKLY = 'weekly',
    MONTHLY = 'monthly',
    YEARLY = 'yearly'
}

export enum DepositStatus {
    PENDING = 'pending',
    PAID = 'paid',
    RETURNED = 'returned',
    FORFEITED = 'forfeited'
}

export enum PropertyInquiryType {
    OFFER = 'offer',
    GENERAL = 'general'
}

export enum PropertyInquiryStatus {
    NEW = 'new',
    CONTACTED = 'contacted',
    VIEWING_SCHEDULED = 'viewing_scheduled',
    FOLLOW_UP = 'follow_up',
    CONVERTED = 'converted',
    CLOSED = 'closed'
}

// Tax Rule Enums
export enum TaxScope {
    ORDER = "ORDER",
    ITEM = "ITEM",
    SERVICE = "SERVICE",
    DELIVERY = "DELIVERY",
}

export enum TaxRateType {
    PERCENTAGE = "PERCENTAGE",
    FIXED = "FIXED",
}

export enum TaxCatalogScope {
    ROOM = "ROOM",
    RENTAL = "RENTAL",
    ALL = "ALL",
    MENU = "MENU",
    PRODUCT = "PRODUCT",
    SERVICE = "SERVICE",
    SET = "SET",
    MEMBERSHIP = "MEMBERSHIP",
}

// Discount Rule Enums
export enum DiscountScope {
    ORDER = "ORDER",
    ITEM = "ITEM",
    SHIPPING = "SHIPPING",
    SET = "SET",
}

export enum DiscountType {
    PERCENTAGE = "PERCENTAGE",
    FIXED = "FIXED",
}

export enum DiscountCatalogScope {
    ROOM = "ROOM",
    RENTAL = "RENTAL",
    ALL = "ALL",
    MENU = "MENU",
    PRODUCT = "PRODUCT",
    SERVICE = "SERVICE",
    SET = "SET",
}

// Pricing Rule Enums
export enum PricingRuleApplyLevel {
    ITEM = "ITEM",
    ORDER = "ORDER",
}

export enum PricingRuleAdjustmentType {
    PERCENTAGE = "PERCENTAGE",
    FIXED = "FIXED",
    OVERRIDE = "OVERRIDE",
}

export enum PricingChannel {
    ALL = "ALL",
    DIRECT = "DIRECT",
    ONLINE = "ONLINE",
    PHONE = "PHONE",
    WALK_IN = "WALK_IN",
}

// Variant Axis Enums
export enum VariantAxisType {
    SWATCH = "swatch",
    TEXT = "text",
    IMAGE = "image",
    NUMERIC = "numeric",
}
