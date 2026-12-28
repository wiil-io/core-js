import z from "zod";
/**
 * External business platform a record is integrated with.
 *
 * @enum {string}
 */
export declare enum BusinessIntegrationProvider {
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
    OTHER = "OTHER"
}
/**
 * Business integration identity shared by every external entity mapping.
 */
export declare const BusinessIntegrationChannelMappingBaseSchema: z.ZodObject<{
    businessIntegrationConfigurationId: z.ZodString;
    businessIntegrationProvider: z.ZodEnum<typeof BusinessIntegrationProvider>;
}, z.core.$strip>;
export type BusinessIntegrationChannelMappingBase = z.infer<typeof BusinessIntegrationChannelMappingBaseSchema>;
/**
 * External reference schema for records synchronized with or imported from an external system.
 */
export declare const ExternalRefSchema: z.ZodObject<{
    businessIntegrationConfigurationId: z.ZodString;
    businessIntegrationProvider: z.ZodEnum<typeof BusinessIntegrationProvider>;
    externalId: z.ZodString;
    url: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
    syncedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, z.core.$strip>;
export type ExternalRef = z.infer<typeof ExternalRefSchema>;
/**
 * Pending change a working draft holds on a catalog item.
 *
 * @enum {string}
 */
export declare enum CatalogItemDraftState {
    /** The item was created in the draft and is not live until the draft is published. */
    CREATED = "CREATED",
    /** The item is live; the draft holds its pending content. */
    UPDATED = "UPDATED",
    /** The item is live; publishing the draft deletes it. */
    DELETED = "DELETED"
}
/**
 * Public view of a catalog item's pending draft change: its state only.
 */
export declare const CatalogItemDraftStatusSchema: z.ZodObject<{
    state: z.ZodEnum<typeof CatalogItemDraftState>;
}, z.core.$strip>;
export type CatalogItemDraftStatus = z.infer<typeof CatalogItemDraftStatusSchema>;
export declare enum CalendarProvider {
    GOOGLE = "google",
    OUTLOOK = "outlook",
    CALENDLY = "calendly",
    YANDEX = "yandex",
    CUSTOM = "custom"
}
/**
 * Reservation resource type.
 * Identifies the kind of resource used by reservation and resource-management schemas.
 *
 * @enum {string}
 */
export declare enum ResourceType {
    TABLE = "table",
    ROOM = "room",
    RENTAL = "rental",
    RESOURCE = "resource"
}
export declare enum ResourceReservationDurationUnit {
    MINUTES = "minutes",
    HOURS = "hours",
    NIGHTS = "nights"
}
export declare enum ReservationSettingType {
    CAPACITY = "capacity",
    RESOURCE_SPECIFIC = "resource_specific"
}
/**
 * Reservation lifecycle status.
 * Shared status enum for table and room reservation workflows.
 *
 * @enum {string}
 */
export declare enum ReservationStatus {
    PENDING = "pending",
    CONFIRMED = "confirmed",
    ARRIVED = "arrived",
    SEATED = "seated",
    FINISHING = "finishing",
    COMPLETED = "completed",
    NO_SHOW = "no_show",
    CANCELLED = "cancelled",
    /** A table party waiting for a table: no table held, no payment taken. Seated or cleared by the host. */
    WAITLISTED = "waitlisted"
}
export declare enum AppointmentStatus {
    PENDING = "pending",
    CONFIRMED = "confirmed",
    CANCELLED = "cancelled",
    COMPLETED = "completed",
    NO_SHOW = "no_show"
}
export declare enum ServiceProviderTimeOffType {
    RECURRING = "recurring",
    SPECIFIC = "specific"
}
export declare enum ServiceProviderTimeOffStatus {
    APPROVED = "approved",
    PENDING = "pending",
    REJECTED = "rejected"
}
export declare enum OrderStatus {
    PENDING = "pending",
    CONFIRMED = "confirmed",
    PREPARING = "preparing",
    READY = "ready",
    /** Parcel label bought and tracking assigned; with the carrier for delivery. */
    SHIPPED = "shipped",
    OUT_FOR_DELIVERY = "out_for_delivery",
    COMPLETED = "completed",
    CANCELLED = "cancelled",
    RETURNED = "returned"
}
export declare enum PaymentStatus {
    NOT_REQUIRED = "not_required",
    PENDING = "pending",
    PAID = "paid",
    PARTIAL = "partial",
    FAILED = "failed",
    REFUNDED = "refunded"
}
export declare enum MenuOrderType {
    DINE_IN = "dine_in",
    TAKEOUT = "takeout",
    DELIVERY = "delivery",
    /** Ordered from a hotel room and taken to it. */
    ROOM_SERVICE = "room_service"
}
/**
 * Where an order, appointment or reservation was created. Server-owned and read-only.
 *
 * @enum {string}
 */
export declare enum CatalogTransactionCreationOrigin {
    WIIL = "WIIL",
    EXTERNAL = "EXTERNAL",
    UNKNOWN = "UNKNOWN"
}
export declare const CatalogTransactionCreationOriginSchema: z.ZodEnum<typeof CatalogTransactionCreationOrigin>;
export declare enum InventoryUnit {
    EACH = "each",// Single item
    PACK = "pack",// Small group/package (e.g., 6-pack)
    BOX = "box",// Boxed items
    CASE = "case",// Larger shipping case
    DOZEN = "dozen",// 12 items
    PAIR = "pair",// Shoes, gloves, etc.
    GRAM = "gram",// For small quantities (e.g., spices)
    POUNDS = "lbs",// Pounds
    KILOGRAM = "kg",// Kilogram
    MILLILITER = "ml",// Milliliter
    LITER = "l",// Liter
    METER = "m",// Meter
    CENTIMETER = "cm",// Centimeter
    ROLL = "rl",// Roll
    SET = "set",// Set
    OTHER = "other"
}
export declare enum StockStatus {
    IN_STOCK = "in_stock",
    LOW_STOCK = "low_stock",
    OUT_OF_STOCK = "out_of_stock",
    DISCONTINUED = "discontinued"
}
/**
 * Time slot schema for scheduling.
 * Defines a start and end time in HH:MM format.
 */
export declare const TimeSlotSchema: z.ZodObject<{
    start: z.ZodString;
    end: z.ZodString;
}, z.core.$strip>;
/**
 * Break time schema (alias for TimeSlotSchema).
 */
export declare const BreakTimeSchema: z.ZodObject<{
    start: z.ZodString;
    end: z.ZodString;
}, z.core.$strip>;
/**
 * Simple day schedule schema.
 * Defines basic availability for a single day.
 */
export declare const SimpleDayScheduleSchema: z.ZodObject<{
    isOpen: z.ZodBoolean;
    startTime: z.ZodString;
    endTime: z.ZodString;
}, z.core.$strip>;
/**
 * Day schedule schema with break times.
 * Extends simple day schedule with break periods.
 */
export declare const DayScheduleSchema: z.ZodObject<{
    isOpen: z.ZodBoolean;
    startTime: z.ZodString;
    endTime: z.ZodString;
    breakTimes: z.ZodOptional<z.ZodArray<z.ZodObject<{
        start: z.ZodString;
        end: z.ZodString;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Simple weekly schedule schema.
 * Record of day index (0-6) to simple day schedule.
 */
export declare const SimpleWeeklyScheduleSchema: z.ZodRecord<z.ZodString, z.ZodObject<{
    isOpen: z.ZodBoolean;
    startTime: z.ZodString;
    endTime: z.ZodString;
}, z.core.$strip>>;
/**
 * Weekly schedule schema with breaks.
 * Record of day index (0-6) to full day schedule with breaks.
 */
export declare const WeeklyScheduleSchema: z.ZodRecord<z.ZodString, z.ZodObject<{
    isOpen: z.ZodBoolean;
    startTime: z.ZodString;
    endTime: z.ZodString;
    breakTimes: z.ZodOptional<z.ZodArray<z.ZodObject<{
        start: z.ZodString;
        end: z.ZodString;
    }, z.core.$strip>>>;
}, z.core.$strip>>;
export type TimeSlot = z.infer<typeof TimeSlotSchema>;
export type BreakTime = z.infer<typeof BreakTimeSchema>;
export type SimpleDaySchedule = z.infer<typeof SimpleDayScheduleSchema>;
export type DaySchedule = z.infer<typeof DayScheduleSchema>;
export type SimpleWeeklySchedule = z.infer<typeof SimpleWeeklyScheduleSchema>;
export type WeeklySchedule = z.infer<typeof WeeklyScheduleSchema>;
export declare enum PreferredContactMethod {
    EMAIL = "email",
    PHONE = "phone",
    SMS = "sms"
}
export declare enum BestTimeToCall {
    MORNING = "morning",
    AFTERNOON = "afternoon",
    EVENING = "evening",
    ANYTIME = "anytime"
}
export declare enum PropertyType {
    RESIDENTIAL = "residential",
    COMMERCIAL = "commercial",
    LAND = "land"
}
export declare enum PropertySubType {
    HOUSE = "house",
    APARTMENT = "apartment",
    CONDO = "condo",
    TOWNHOUSE = "townhouse",
    VILLA = "villa",
    OFFICE = "office",
    RETAIL = "retail",
    WAREHOUSE = "warehouse",
    INDUSTRIAL = "industrial",
    LOT = "lot",
    FARM = "farm",
    ACREAGE = "acreage"
}
export declare enum ListingType {
    SALE = "sale",
    RENT = "rent",
    BOTH = "both"
}
export declare enum ListingStatus {
    DRAFT = "draft",
    ACTIVE = "active",
    UNDER_OFFER = "under_offer",
    SOLD = "sold",
    LEASED = "leased",
    WITHDRAWN = "withdrawn"
}
export declare enum PropertyCondition {
    NEW = "new",
    EXCELLENT = "excellent",
    GOOD = "good",
    FAIR = "fair",
    NEEDS_WORK = "needs_work"
}
export declare enum RentalPeriod {
    DAILY = "daily",
    WEEKLY = "weekly",
    MONTHLY = "monthly",
    YEARLY = "yearly"
}
export declare enum DepositStatus {
    PENDING = "pending",
    PAID = "paid",
    RETURNED = "returned",
    FORFEITED = "forfeited"
}
export declare enum PropertyInquiryType {
    OFFER = "offer",
    GENERAL = "general"
}
export declare enum PropertyInquiryStatus {
    NEW = "new",
    CONTACTED = "contacted",
    VIEWING_SCHEDULED = "viewing_scheduled",
    FOLLOW_UP = "follow_up",
    CONVERTED = "converted",
    CLOSED = "closed"
}
export declare enum TaxScope {
    ORDER = "ORDER",
    ITEM = "ITEM",
    SERVICE = "SERVICE",
    DELIVERY = "DELIVERY"
}
export declare enum TaxRateType {
    PERCENTAGE = "PERCENTAGE",
    FIXED = "FIXED"
}
export declare enum TaxCatalogScope {
    ROOM = "ROOM",
    RENTAL = "RENTAL",
    ALL = "ALL",
    MENU = "MENU",
    PRODUCT = "PRODUCT",
    SERVICE = "SERVICE",
    SET = "SET",
    MEMBERSHIP = "MEMBERSHIP"
}
export declare enum DiscountScope {
    ORDER = "ORDER",
    ITEM = "ITEM",
    SHIPPING = "SHIPPING",
    SET = "SET"
}
export declare enum DiscountType {
    PERCENTAGE = "PERCENTAGE",
    FIXED = "FIXED"
}
export declare enum DiscountCatalogScope {
    ROOM = "ROOM",
    RENTAL = "RENTAL",
    ALL = "ALL",
    MENU = "MENU",
    PRODUCT = "PRODUCT",
    SERVICE = "SERVICE",
    SET = "SET"
}
export declare enum PricingRuleApplyLevel {
    ITEM = "ITEM",
    ORDER = "ORDER"
}
export declare enum PricingRuleAdjustmentType {
    PERCENTAGE = "PERCENTAGE",
    FIXED = "FIXED",
    OVERRIDE = "OVERRIDE"
}
export declare enum PricingChannel {
    ALL = "ALL",
    DIRECT = "DIRECT",
    ONLINE = "ONLINE",
    PHONE = "PHONE",
    WALK_IN = "WALK_IN"
}
export declare enum VariantAxisType {
    SWATCH = "swatch",
    TEXT = "text",
    IMAGE = "image",
    NUMERIC = "numeric"
}
