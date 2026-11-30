"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeatingErrorCode = exports.FloorViewSchema = exports.FloorSectionViewSchema = exports.FloorTableViewSchema = exports.FloorTableState = exports.RestoreTableResultSchema = exports.TableOutOfServiceRequestSchema = exports.JoinWaitlistRequestSchema = exports.SeatPartyResultSchema = exports.SeatedTabSchema = exports.SeatPartyRequestSchema = exports.SeatPartySchema = exports.SeatWalkInSchema = exports.TableStatusSchema = exports.TableStatusState = void 0;
const zod_1 = require("zod");
const base_schema_1 = require("../../base.schema");
const reservation_table_schema_1 = require("./reservation-table.schema");
var TableStatusState;
(function (TableStatusState) {
    TableStatusState["OUT_OF_SERVICE"] = "out_of_service";
})(TableStatusState || (exports.TableStatusState = TableStatusState = {}));
exports.TableStatusSchema = base_schema_1.BaseModelSchema.safeExtend({
    locationId: zod_1.z.string().min(1),
    tablePlacementId: zod_1.z.string().min(1),
    state: zod_1.z.enum(TableStatusState),
    since: zod_1.z.number().int().nonnegative(),
    reason: zod_1.z.string().trim().max(200).nullable().default(null),
});
exports.SeatWalkInSchema = zod_1.z.object({
    partySize: zod_1.z.number().int().positive(),
    partyName: zod_1.z.string().trim().min(1).max(120).nullable().optional(),
    customerId: zod_1.z.string().min(1).nullable().optional(),
}).strict();
exports.SeatPartySchema = zod_1.z.union([
    zod_1.z.object({ reservationId: zod_1.z.string().min(1) }).strict(),
    zod_1.z.object({ walkIn: exports.SeatWalkInSchema }).strict(),
]);
exports.SeatPartyRequestSchema = zod_1.z.object({
    party: exports.SeatPartySchema,
    tablePlacementIds: zod_1.z.array(zod_1.z.string().min(1)).min(1)
        .refine((ids) => new Set(ids).size === ids.length, "Name each table once"),
    serverId: zod_1.z.string().min(1).nullable().optional(),
}).strict();
exports.SeatedTabSchema = base_schema_1.BaseModelSchema.safeExtend({
    tableId: zod_1.z.string().nullable(),
    tableNumber: zod_1.z.string().nullable(),
    status: zod_1.z.literal("open"),
    serviceMode: zod_1.z.literal("dine_in"),
    guestCount: zod_1.z.number().int().positive().nullable(),
    serverId: zod_1.z.string().nullable(),
    reservationId: zod_1.z.string().nullable(),
    openedAt: zod_1.z.number(),
});
exports.SeatPartyResultSchema = zod_1.z.object({
    reservation: reservation_table_schema_1.TableReservationSchema,
    tab: exports.SeatedTabSchema,
    tablePlacementIds: zod_1.z.array(zod_1.z.string()),
});
exports.JoinWaitlistRequestSchema = zod_1.z.object({
    locationId: zod_1.z.string().min(1),
    partySize: zod_1.z.number().int().positive(),
    partyName: zod_1.z.string().trim().min(1).max(120).nullable().optional(),
    customerId: zod_1.z.string().min(1).nullable().optional(),
    time: zod_1.z.number().int().positive().optional(),
    notes: zod_1.z.string().trim().max(500).nullable().optional(),
}).strict();
exports.TableOutOfServiceRequestSchema = zod_1.z.object({
    reason: zod_1.z.string().trim().min(1).max(200).nullable().optional(),
}).strict();
exports.RestoreTableResultSchema = zod_1.z.object({
    restored: zod_1.z.boolean(),
});
var FloorTableState;
(function (FloorTableState) {
    FloorTableState["FREE"] = "free";
    FloorTableState["HELD"] = "held";
    FloorTableState["SEATED"] = "seated";
    FloorTableState["OUT_OF_SERVICE"] = "out_of_service";
})(FloorTableState || (exports.FloorTableState = FloorTableState = {}));
exports.FloorTableViewSchema = zod_1.z.object({
    tablePlacementId: zod_1.z.string(),
    number: zod_1.z.string(),
    sectionId: zod_1.z.string(),
    minParty: zod_1.z.number().int(),
    maxParty: zod_1.z.number().int(),
    combinableWith: zod_1.z.array(zod_1.z.string()),
    serverSectionId: zod_1.z.string().nullable(),
    state: zod_1.z.enum(FloorTableState),
    hold: zod_1.z.object({
        reservationId: zod_1.z.string(),
        partyName: zod_1.z.string().nullable(),
        partySize: zod_1.z.number().int(),
        at: zod_1.z.number().int(),
    }).nullable(),
    tab: zod_1.z.object({
        tabId: zod_1.z.string(),
        guestCount: zod_1.z.number().int().nullable(),
        openedAt: zod_1.z.number().int(),
        serverId: zod_1.z.string().nullable(),
        reservationId: zod_1.z.string().nullable(),
    }).nullable(),
    since: zod_1.z.number().int().nullable(),
    reason: zod_1.z.string().nullable(),
});
exports.FloorSectionViewSchema = zod_1.z.object({
    sectionId: zod_1.z.string(),
    name: zod_1.z.string(),
    color: zod_1.z.string().nullable(),
    isActive: zod_1.z.boolean(),
    tables: zod_1.z.array(exports.FloorTableViewSchema),
});
exports.FloorViewSchema = zod_1.z.object({
    locationId: zod_1.z.string(),
    floorPlanId: zod_1.z.string(),
    tableHoldMinutes: zod_1.z.number().int(),
    waitlistEnabled: zod_1.z.boolean(),
    sections: zod_1.z.array(exports.FloorSectionViewSchema),
    arriving: zod_1.z.array(reservation_table_schema_1.TableReservationSchema),
    waiting: zod_1.z.array(reservation_table_schema_1.TableReservationSchema),
});
var SeatingErrorCode;
(function (SeatingErrorCode) {
    SeatingErrorCode["TABLE_NOT_FREE"] = "SEATING_TABLE_NOT_FREE";
    SeatingErrorCode["PARTY_TOO_LARGE"] = "SEATING_PARTY_TOO_LARGE";
    SeatingErrorCode["TABLES_NOT_COMBINABLE"] = "SEATING_TABLES_NOT_COMBINABLE";
    SeatingErrorCode["PARTY_ALREADY_SEATED"] = "SEATING_PARTY_ALREADY_SEATED";
    SeatingErrorCode["RESERVATION_STATE"] = "SEATING_RESERVATION_STATE";
    SeatingErrorCode["WAITLIST_DISABLED"] = "SEATING_WAITLIST_DISABLED";
    SeatingErrorCode["TABLE_NOT_FOUND"] = "SEATING_TABLE_NOT_FOUND";
    SeatingErrorCode["CHANGED"] = "SEATING_CHANGED";
})(SeatingErrorCode || (exports.SeatingErrorCode = SeatingErrorCode = {}));
