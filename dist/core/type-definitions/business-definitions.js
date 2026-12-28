"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VariantAxisType = exports.PricingChannel = exports.PricingRuleAdjustmentType = exports.PricingRuleApplyLevel = exports.DiscountCatalogScope = exports.DiscountType = exports.DiscountScope = exports.TaxCatalogScope = exports.TaxRateType = exports.TaxScope = exports.PropertyInquiryStatus = exports.PropertyInquiryType = exports.DepositStatus = exports.RentalPeriod = exports.PropertyCondition = exports.ListingStatus = exports.ListingType = exports.PropertySubType = exports.PropertyType = exports.BestTimeToCall = exports.PreferredContactMethod = exports.WeeklyScheduleSchema = exports.SimpleWeeklyScheduleSchema = exports.DayScheduleSchema = exports.SimpleDayScheduleSchema = exports.BreakTimeSchema = exports.TimeSlotSchema = exports.StockStatus = exports.InventoryUnit = exports.CatalogTransactionCreationOriginSchema = exports.CatalogTransactionCreationOrigin = exports.MenuOrderType = exports.PaymentStatus = exports.OrderStatus = exports.ServiceProviderTimeOffStatus = exports.ServiceProviderTimeOffType = exports.AppointmentStatus = exports.ReservationStatus = exports.ReservationSettingType = exports.ResourceReservationDurationUnit = exports.ResourceType = exports.CalendarProvider = exports.CatalogItemDraftStatusSchema = exports.CatalogItemDraftState = exports.ExternalRefSchema = exports.BusinessIntegrationChannelMappingBaseSchema = exports.BusinessIntegrationProvider = void 0;
const zod_1 = __importDefault(require("zod"));
/**
 * External business platform a record is integrated with.
 *
 * @enum {string}
 */
var BusinessIntegrationProvider;
(function (BusinessIntegrationProvider) {
    BusinessIntegrationProvider["SQUARE"] = "SQUARE";
    BusinessIntegrationProvider["TOAST"] = "TOAST";
    BusinessIntegrationProvider["CLOVER"] = "CLOVER";
    BusinessIntegrationProvider["HUBSPOT"] = "HUBSPOT";
    BusinessIntegrationProvider["HIGHLEVEL"] = "HIGHLEVEL";
    BusinessIntegrationProvider["SALESFORCE"] = "SALESFORCE";
    BusinessIntegrationProvider["SHOPIFY"] = "SHOPIFY";
    BusinessIntegrationProvider["ETSY"] = "ETSY";
    BusinessIntegrationProvider["ZOHO"] = "ZOHO";
    BusinessIntegrationProvider["ZOHO_BOOKINGS"] = "ZOHO_BOOKINGS";
    BusinessIntegrationProvider["ZOHO_COMMERCE"] = "ZOHO_COMMERCE";
    BusinessIntegrationProvider["LIGHTSPEED"] = "LIGHTSPEED";
    BusinessIntegrationProvider["MEWS"] = "MEWS";
    BusinessIntegrationProvider["CLOUDBEDS"] = "CLOUDBEDS";
    BusinessIntegrationProvider["STRIPE"] = "STRIPE";
    BusinessIntegrationProvider["STRIPE_CONNECT"] = "STRIPE_CONNECT";
    BusinessIntegrationProvider["OPENTABLE"] = "OPENTABLE";
    BusinessIntegrationProvider["UBER_EATS"] = "UBER_EATS";
    BusinessIntegrationProvider["WOLT"] = "WOLT";
    BusinessIntegrationProvider["BOLT_FOOD"] = "BOLT_FOOD";
    BusinessIntegrationProvider["DOORDASH"] = "DOORDASH";
    BusinessIntegrationProvider["ZEN_PLANNER"] = "ZEN_PLANNER";
    BusinessIntegrationProvider["QUICKBOOKS_ONLINE"] = "QUICKBOOKS_ONLINE";
    BusinessIntegrationProvider["XERO"] = "XERO";
    BusinessIntegrationProvider["EASYPOST"] = "EASYPOST";
    BusinessIntegrationProvider["SHIPPO"] = "SHIPPO";
    BusinessIntegrationProvider["UBER_DIRECT"] = "UBER_DIRECT";
    BusinessIntegrationProvider["TERMINAL_AFRICA"] = "TERMINAL_AFRICA";
    BusinessIntegrationProvider["CHOWDECK"] = "CHOWDECK";
    BusinessIntegrationProvider["DOORDASH_DRIVE"] = "DOORDASH_DRIVE";
    BusinessIntegrationProvider["OTHER"] = "OTHER";
})(BusinessIntegrationProvider || (exports.BusinessIntegrationProvider = BusinessIntegrationProvider = {}));
/**
 * Business integration identity shared by every external entity mapping.
 */
exports.BusinessIntegrationChannelMappingBaseSchema = zod_1.default.object({
    businessIntegrationConfigurationId: zod_1.default.string().describe("Business integration configuration ID for this mapping"),
    businessIntegrationProvider: zod_1.default.enum(BusinessIntegrationProvider).describe("Business integration provider for this mapping"),
}).describe("Business integration identity fields for external entity mappings");
/**
 * External reference schema for records synchronized with or imported from an external system.
 */
exports.ExternalRefSchema = exports.BusinessIntegrationChannelMappingBaseSchema.safeExtend({
    externalId: zod_1.default.string().describe("Record ID in external system"),
    url: zod_1.default.url().nullable().optional().describe("Direct link to record in external system"),
    syncedAt: zod_1.default.number().nullable().optional().describe("Last sync timestamp"),
}).describe("External system reference for imported/synced records");
/**
 * Pending change a working draft holds on a catalog item.
 *
 * @enum {string}
 */
var CatalogItemDraftState;
(function (CatalogItemDraftState) {
    /** The item was created in the draft and is not live until the draft is published. */
    CatalogItemDraftState["CREATED"] = "CREATED";
    /** The item is live; the draft holds its pending content. */
    CatalogItemDraftState["UPDATED"] = "UPDATED";
    /** The item is live; publishing the draft deletes it. */
    CatalogItemDraftState["DELETED"] = "DELETED";
})(CatalogItemDraftState || (exports.CatalogItemDraftState = CatalogItemDraftState = {}));
/**
 * Public view of a catalog item's pending draft change: its state only.
 */
exports.CatalogItemDraftStatusSchema = zod_1.default.object({
    state: zod_1.default.enum(CatalogItemDraftState).describe("What publishing the draft does to the item"),
}).describe("Pending change of the working draft; absent when the item has none");
var CalendarProvider;
(function (CalendarProvider) {
    CalendarProvider["GOOGLE"] = "google";
    CalendarProvider["OUTLOOK"] = "outlook";
    CalendarProvider["CALENDLY"] = "calendly";
    CalendarProvider["YANDEX"] = "yandex";
    CalendarProvider["CUSTOM"] = "custom";
})(CalendarProvider || (exports.CalendarProvider = CalendarProvider = {}));
/**
 * Reservation resource type.
 * Identifies the kind of resource used by reservation and resource-management schemas.
 *
 * @enum {string}
 */
var ResourceType;
(function (ResourceType) {
    ResourceType["TABLE"] = "table";
    ResourceType["ROOM"] = "room";
    ResourceType["RENTAL"] = "rental";
    ResourceType["RESOURCE"] = "resource";
})(ResourceType || (exports.ResourceType = ResourceType = {}));
var ResourceReservationDurationUnit;
(function (ResourceReservationDurationUnit) {
    ResourceReservationDurationUnit["MINUTES"] = "minutes";
    ResourceReservationDurationUnit["HOURS"] = "hours";
    ResourceReservationDurationUnit["NIGHTS"] = "nights";
})(ResourceReservationDurationUnit || (exports.ResourceReservationDurationUnit = ResourceReservationDurationUnit = {}));
var ReservationSettingType;
(function (ReservationSettingType) {
    ReservationSettingType["CAPACITY"] = "capacity";
    ReservationSettingType["RESOURCE_SPECIFIC"] = "resource_specific";
})(ReservationSettingType || (exports.ReservationSettingType = ReservationSettingType = {}));
/**
 * Reservation lifecycle status.
 * Shared status enum for table and room reservation workflows.
 *
 * @enum {string}
 */
var ReservationStatus;
(function (ReservationStatus) {
    ReservationStatus["PENDING"] = "pending";
    ReservationStatus["CONFIRMED"] = "confirmed";
    ReservationStatus["ARRIVED"] = "arrived";
    ReservationStatus["SEATED"] = "seated";
    ReservationStatus["FINISHING"] = "finishing";
    ReservationStatus["COMPLETED"] = "completed";
    ReservationStatus["NO_SHOW"] = "no_show";
    ReservationStatus["CANCELLED"] = "cancelled";
    /** A table party waiting for a table: no table held, no payment taken. Seated or cleared by the host. */
    ReservationStatus["WAITLISTED"] = "waitlisted";
})(ReservationStatus || (exports.ReservationStatus = ReservationStatus = {}));
var AppointmentStatus;
(function (AppointmentStatus) {
    AppointmentStatus["PENDING"] = "pending";
    AppointmentStatus["CONFIRMED"] = "confirmed";
    AppointmentStatus["CANCELLED"] = "cancelled";
    AppointmentStatus["COMPLETED"] = "completed";
    AppointmentStatus["NO_SHOW"] = "no_show"; // For revenue tracking
})(AppointmentStatus || (exports.AppointmentStatus = AppointmentStatus = {}));
var ServiceProviderTimeOffType;
(function (ServiceProviderTimeOffType) {
    ServiceProviderTimeOffType["RECURRING"] = "recurring";
    ServiceProviderTimeOffType["SPECIFIC"] = "specific";
})(ServiceProviderTimeOffType || (exports.ServiceProviderTimeOffType = ServiceProviderTimeOffType = {}));
var ServiceProviderTimeOffStatus;
(function (ServiceProviderTimeOffStatus) {
    ServiceProviderTimeOffStatus["APPROVED"] = "approved";
    ServiceProviderTimeOffStatus["PENDING"] = "pending";
    ServiceProviderTimeOffStatus["REJECTED"] = "rejected";
})(ServiceProviderTimeOffStatus || (exports.ServiceProviderTimeOffStatus = ServiceProviderTimeOffStatus = {}));
var OrderStatus;
(function (OrderStatus) {
    OrderStatus["PENDING"] = "pending";
    OrderStatus["CONFIRMED"] = "confirmed";
    OrderStatus["PREPARING"] = "preparing";
    OrderStatus["READY"] = "ready";
    /** Parcel label bought and tracking assigned; with the carrier for delivery. */
    OrderStatus["SHIPPED"] = "shipped";
    OrderStatus["OUT_FOR_DELIVERY"] = "out_for_delivery";
    OrderStatus["COMPLETED"] = "completed";
    OrderStatus["CANCELLED"] = "cancelled";
    OrderStatus["RETURNED"] = "returned";
})(OrderStatus || (exports.OrderStatus = OrderStatus = {}));
var PaymentStatus;
(function (PaymentStatus) {
    PaymentStatus["NOT_REQUIRED"] = "not_required";
    PaymentStatus["PENDING"] = "pending";
    PaymentStatus["PAID"] = "paid";
    PaymentStatus["PARTIAL"] = "partial";
    PaymentStatus["FAILED"] = "failed";
    PaymentStatus["REFUNDED"] = "refunded";
})(PaymentStatus || (exports.PaymentStatus = PaymentStatus = {}));
var MenuOrderType;
(function (MenuOrderType) {
    MenuOrderType["DINE_IN"] = "dine_in";
    MenuOrderType["TAKEOUT"] = "takeout";
    MenuOrderType["DELIVERY"] = "delivery";
    /** Ordered from a hotel room and taken to it. */
    MenuOrderType["ROOM_SERVICE"] = "room_service";
})(MenuOrderType || (exports.MenuOrderType = MenuOrderType = {}));
;
/**
 * Where an order, appointment or reservation was created. Server-owned and read-only.
 *
 * @enum {string}
 */
var CatalogTransactionCreationOrigin;
(function (CatalogTransactionCreationOrigin) {
    CatalogTransactionCreationOrigin["WIIL"] = "WIIL";
    CatalogTransactionCreationOrigin["EXTERNAL"] = "EXTERNAL";
    CatalogTransactionCreationOrigin["UNKNOWN"] = "UNKNOWN";
})(CatalogTransactionCreationOrigin || (exports.CatalogTransactionCreationOrigin = CatalogTransactionCreationOrigin = {}));
exports.CatalogTransactionCreationOriginSchema = zod_1.default.enum(CatalogTransactionCreationOrigin)
    .describe("Where the transaction was created (server-owned, read-only)");
var InventoryUnit;
(function (InventoryUnit) {
    InventoryUnit["EACH"] = "each";
    InventoryUnit["PACK"] = "pack";
    InventoryUnit["BOX"] = "box";
    InventoryUnit["CASE"] = "case";
    InventoryUnit["DOZEN"] = "dozen";
    InventoryUnit["PAIR"] = "pair";
    InventoryUnit["GRAM"] = "gram";
    InventoryUnit["POUNDS"] = "lbs";
    InventoryUnit["KILOGRAM"] = "kg";
    InventoryUnit["MILLILITER"] = "ml";
    InventoryUnit["LITER"] = "l";
    InventoryUnit["METER"] = "m";
    InventoryUnit["CENTIMETER"] = "cm";
    InventoryUnit["ROLL"] = "rl";
    InventoryUnit["SET"] = "set";
    InventoryUnit["OTHER"] = "other"; // Catch-all for anything else
})(InventoryUnit || (exports.InventoryUnit = InventoryUnit = {}));
var StockStatus;
(function (StockStatus) {
    StockStatus["IN_STOCK"] = "in_stock";
    StockStatus["LOW_STOCK"] = "low_stock";
    StockStatus["OUT_OF_STOCK"] = "out_of_stock";
    StockStatus["DISCONTINUED"] = "discontinued";
})(StockStatus || (exports.StockStatus = StockStatus = {}));
// ============================================================================
// SHARED TIME AND SCHEDULE SCHEMAS
// ============================================================================
/**
 * Time slot schema for scheduling.
 * Defines a start and end time in HH:MM format.
 */
exports.TimeSlotSchema = zod_1.default.object({
    start: zod_1.default.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format (HH:MM)').describe("Start time in HH:MM format"),
    end: zod_1.default.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format (HH:MM)').describe("End time in HH:MM format"),
});
/**
 * Break time schema (alias for TimeSlotSchema).
 */
exports.BreakTimeSchema = exports.TimeSlotSchema;
/**
 * Simple day schedule schema.
 * Defines basic availability for a single day.
 */
exports.SimpleDayScheduleSchema = zod_1.default.object({
    isOpen: zod_1.default.boolean().describe("Whether available this day"),
    startTime: zod_1.default.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format (HH:MM)').describe("Start time"),
    endTime: zod_1.default.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format (HH:MM)').describe("End time"),
});
/**
 * Day schedule schema with break times.
 * Extends simple day schedule with break periods.
 */
exports.DayScheduleSchema = exports.SimpleDayScheduleSchema.extend({
    breakTimes: zod_1.default.array(exports.BreakTimeSchema).optional().describe("Break periods during the day"),
});
/**
 * Simple weekly schedule schema.
 * Record of day index (0-6) to simple day schedule.
 */
exports.SimpleWeeklyScheduleSchema = zod_1.default.record(zod_1.default.string().regex(/^[0-6]$/, 'Day must be 0-6'), exports.SimpleDayScheduleSchema).describe("Weekly schedule without breaks");
/**
 * Weekly schedule schema with breaks.
 * Record of day index (0-6) to full day schedule with breaks.
 */
exports.WeeklyScheduleSchema = zod_1.default.record(zod_1.default.string().regex(/^[0-6]$/, 'Day must be 0-6'), exports.DayScheduleSchema).describe("Weekly business hours schedule with breaks");
// Customer-related enums
var PreferredContactMethod;
(function (PreferredContactMethod) {
    PreferredContactMethod["EMAIL"] = "email";
    PreferredContactMethod["PHONE"] = "phone";
    PreferredContactMethod["SMS"] = "sms";
})(PreferredContactMethod || (exports.PreferredContactMethod = PreferredContactMethod = {}));
var BestTimeToCall;
(function (BestTimeToCall) {
    BestTimeToCall["MORNING"] = "morning";
    BestTimeToCall["AFTERNOON"] = "afternoon";
    BestTimeToCall["EVENING"] = "evening";
    BestTimeToCall["ANYTIME"] = "anytime";
})(BestTimeToCall || (exports.BestTimeToCall = BestTimeToCall = {}));
// Property Management Enums
var PropertyType;
(function (PropertyType) {
    PropertyType["RESIDENTIAL"] = "residential";
    PropertyType["COMMERCIAL"] = "commercial";
    PropertyType["LAND"] = "land";
})(PropertyType || (exports.PropertyType = PropertyType = {}));
var PropertySubType;
(function (PropertySubType) {
    // Residential
    PropertySubType["HOUSE"] = "house";
    PropertySubType["APARTMENT"] = "apartment";
    PropertySubType["CONDO"] = "condo";
    PropertySubType["TOWNHOUSE"] = "townhouse";
    PropertySubType["VILLA"] = "villa";
    // Commercial
    PropertySubType["OFFICE"] = "office";
    PropertySubType["RETAIL"] = "retail";
    PropertySubType["WAREHOUSE"] = "warehouse";
    PropertySubType["INDUSTRIAL"] = "industrial";
    // Land
    PropertySubType["LOT"] = "lot";
    PropertySubType["FARM"] = "farm";
    PropertySubType["ACREAGE"] = "acreage";
})(PropertySubType || (exports.PropertySubType = PropertySubType = {}));
var ListingType;
(function (ListingType) {
    ListingType["SALE"] = "sale";
    ListingType["RENT"] = "rent";
    ListingType["BOTH"] = "both";
})(ListingType || (exports.ListingType = ListingType = {}));
var ListingStatus;
(function (ListingStatus) {
    ListingStatus["DRAFT"] = "draft";
    ListingStatus["ACTIVE"] = "active";
    ListingStatus["UNDER_OFFER"] = "under_offer";
    ListingStatus["SOLD"] = "sold";
    ListingStatus["LEASED"] = "leased";
    ListingStatus["WITHDRAWN"] = "withdrawn";
})(ListingStatus || (exports.ListingStatus = ListingStatus = {}));
var PropertyCondition;
(function (PropertyCondition) {
    PropertyCondition["NEW"] = "new";
    PropertyCondition["EXCELLENT"] = "excellent";
    PropertyCondition["GOOD"] = "good";
    PropertyCondition["FAIR"] = "fair";
    PropertyCondition["NEEDS_WORK"] = "needs_work";
})(PropertyCondition || (exports.PropertyCondition = PropertyCondition = {}));
var RentalPeriod;
(function (RentalPeriod) {
    RentalPeriod["DAILY"] = "daily";
    RentalPeriod["WEEKLY"] = "weekly";
    RentalPeriod["MONTHLY"] = "monthly";
    RentalPeriod["YEARLY"] = "yearly";
})(RentalPeriod || (exports.RentalPeriod = RentalPeriod = {}));
var DepositStatus;
(function (DepositStatus) {
    DepositStatus["PENDING"] = "pending";
    DepositStatus["PAID"] = "paid";
    DepositStatus["RETURNED"] = "returned";
    DepositStatus["FORFEITED"] = "forfeited";
})(DepositStatus || (exports.DepositStatus = DepositStatus = {}));
var PropertyInquiryType;
(function (PropertyInquiryType) {
    PropertyInquiryType["OFFER"] = "offer";
    PropertyInquiryType["GENERAL"] = "general";
})(PropertyInquiryType || (exports.PropertyInquiryType = PropertyInquiryType = {}));
var PropertyInquiryStatus;
(function (PropertyInquiryStatus) {
    PropertyInquiryStatus["NEW"] = "new";
    PropertyInquiryStatus["CONTACTED"] = "contacted";
    PropertyInquiryStatus["VIEWING_SCHEDULED"] = "viewing_scheduled";
    PropertyInquiryStatus["FOLLOW_UP"] = "follow_up";
    PropertyInquiryStatus["CONVERTED"] = "converted";
    PropertyInquiryStatus["CLOSED"] = "closed";
})(PropertyInquiryStatus || (exports.PropertyInquiryStatus = PropertyInquiryStatus = {}));
// Tax Rule Enums
var TaxScope;
(function (TaxScope) {
    TaxScope["ORDER"] = "ORDER";
    TaxScope["ITEM"] = "ITEM";
    TaxScope["SERVICE"] = "SERVICE";
    TaxScope["DELIVERY"] = "DELIVERY";
})(TaxScope || (exports.TaxScope = TaxScope = {}));
var TaxRateType;
(function (TaxRateType) {
    TaxRateType["PERCENTAGE"] = "PERCENTAGE";
    TaxRateType["FIXED"] = "FIXED";
})(TaxRateType || (exports.TaxRateType = TaxRateType = {}));
var TaxCatalogScope;
(function (TaxCatalogScope) {
    TaxCatalogScope["ROOM"] = "ROOM";
    TaxCatalogScope["RENTAL"] = "RENTAL";
    TaxCatalogScope["ALL"] = "ALL";
    TaxCatalogScope["MENU"] = "MENU";
    TaxCatalogScope["PRODUCT"] = "PRODUCT";
    TaxCatalogScope["SERVICE"] = "SERVICE";
    TaxCatalogScope["SET"] = "SET";
    TaxCatalogScope["MEMBERSHIP"] = "MEMBERSHIP";
})(TaxCatalogScope || (exports.TaxCatalogScope = TaxCatalogScope = {}));
// Discount Rule Enums
var DiscountScope;
(function (DiscountScope) {
    DiscountScope["ORDER"] = "ORDER";
    DiscountScope["ITEM"] = "ITEM";
    DiscountScope["SHIPPING"] = "SHIPPING";
    DiscountScope["SET"] = "SET";
})(DiscountScope || (exports.DiscountScope = DiscountScope = {}));
var DiscountType;
(function (DiscountType) {
    DiscountType["PERCENTAGE"] = "PERCENTAGE";
    DiscountType["FIXED"] = "FIXED";
})(DiscountType || (exports.DiscountType = DiscountType = {}));
var DiscountCatalogScope;
(function (DiscountCatalogScope) {
    DiscountCatalogScope["ROOM"] = "ROOM";
    DiscountCatalogScope["RENTAL"] = "RENTAL";
    DiscountCatalogScope["ALL"] = "ALL";
    DiscountCatalogScope["MENU"] = "MENU";
    DiscountCatalogScope["PRODUCT"] = "PRODUCT";
    DiscountCatalogScope["SERVICE"] = "SERVICE";
    DiscountCatalogScope["SET"] = "SET";
})(DiscountCatalogScope || (exports.DiscountCatalogScope = DiscountCatalogScope = {}));
// Pricing Rule Enums
var PricingRuleApplyLevel;
(function (PricingRuleApplyLevel) {
    PricingRuleApplyLevel["ITEM"] = "ITEM";
    PricingRuleApplyLevel["ORDER"] = "ORDER";
})(PricingRuleApplyLevel || (exports.PricingRuleApplyLevel = PricingRuleApplyLevel = {}));
var PricingRuleAdjustmentType;
(function (PricingRuleAdjustmentType) {
    PricingRuleAdjustmentType["PERCENTAGE"] = "PERCENTAGE";
    PricingRuleAdjustmentType["FIXED"] = "FIXED";
    PricingRuleAdjustmentType["OVERRIDE"] = "OVERRIDE";
})(PricingRuleAdjustmentType || (exports.PricingRuleAdjustmentType = PricingRuleAdjustmentType = {}));
var PricingChannel;
(function (PricingChannel) {
    PricingChannel["ALL"] = "ALL";
    PricingChannel["DIRECT"] = "DIRECT";
    PricingChannel["ONLINE"] = "ONLINE";
    PricingChannel["PHONE"] = "PHONE";
    PricingChannel["WALK_IN"] = "WALK_IN";
})(PricingChannel || (exports.PricingChannel = PricingChannel = {}));
// Variant Axis Enums
var VariantAxisType;
(function (VariantAxisType) {
    VariantAxisType["SWATCH"] = "swatch";
    VariantAxisType["TEXT"] = "text";
    VariantAxisType["IMAGE"] = "image";
    VariantAxisType["NUMERIC"] = "numeric";
})(VariantAxisType || (exports.VariantAxisType = VariantAxisType = {}));
