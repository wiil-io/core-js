import { z } from "zod";
import { BaseModelSchema } from "../../base.schema";
import { TableReservationSchema } from "./reservation-table.schema";

export enum TableStatusState {
    OUT_OF_SERVICE = "out_of_service",
}

export const TableStatusSchema = BaseModelSchema.safeExtend({
    locationId: z.string().min(1),
    tablePlacementId: z.string().min(1),
    state: z.enum(TableStatusState),
    since: z.number().int().nonnegative(),
    reason: z.string().trim().max(200).nullable().default(null),
});

export const SeatWalkInSchema = z.object({
    partySize: z.number().int().positive(),
    partyName: z.string().trim().min(1).max(120).nullable().optional(),
    customerId: z.string().min(1).nullable().optional(),
}).strict();

export const SeatPartySchema = z.union([
    z.object({ reservationId: z.string().min(1) }).strict(),
    z.object({ walkIn: SeatWalkInSchema }).strict(),
]);

export const SeatPartyRequestSchema = z.object({
    party: SeatPartySchema,
    tablePlacementIds: z.array(z.string().min(1)).min(1)
        .refine((ids) => new Set(ids).size === ids.length, "Name each table once"),
    serverId: z.string().min(1).nullable().optional(),
}).strict();

export const SeatedTabSchema = BaseModelSchema.safeExtend({
    tableId: z.string().nullable(),
    tableNumber: z.string().nullable(),
    status: z.literal("open"),
    serviceMode: z.literal("dine_in"),
    guestCount: z.number().int().positive().nullable(),
    serverId: z.string().nullable(),
    reservationId: z.string().nullable(),
    openedAt: z.number(),
});

export const SeatPartyResultSchema = z.object({
    reservation: TableReservationSchema,
    tab: SeatedTabSchema,
    tablePlacementIds: z.array(z.string()),
});

export const JoinWaitlistRequestSchema = z.object({
    locationId: z.string().min(1),
    partySize: z.number().int().positive(),
    partyName: z.string().trim().min(1).max(120).nullable().optional(),
    customerId: z.string().min(1).nullable().optional(),
    time: z.number().int().positive().optional(),
    notes: z.string().trim().max(500).nullable().optional(),
}).strict();

export const TableOutOfServiceRequestSchema = z.object({
    reason: z.string().trim().min(1).max(200).nullable().optional(),
}).strict();

export const RestoreTableResultSchema = z.object({
    restored: z.boolean(),
});

export enum FloorTableState {
    FREE = "free",
    HELD = "held",
    SEATED = "seated",
    OUT_OF_SERVICE = "out_of_service",
}

export const FloorTableViewSchema = z.object({
    tablePlacementId: z.string(),
    number: z.string(),
    sectionId: z.string(),
    minParty: z.number().int(),
    maxParty: z.number().int(),
    combinableWith: z.array(z.string()),
    serverSectionId: z.string().nullable(),
    state: z.enum(FloorTableState),
    hold: z.object({
        reservationId: z.string(),
        partyName: z.string().nullable(),
        partySize: z.number().int(),
        at: z.number().int(),
    }).nullable(),
    tab: z.object({
        tabId: z.string(),
        guestCount: z.number().int().nullable(),
        openedAt: z.number().int(),
        serverId: z.string().nullable(),
        reservationId: z.string().nullable(),
    }).nullable(),
    since: z.number().int().nullable(),
    reason: z.string().nullable(),
});

export const FloorSectionViewSchema = z.object({
    sectionId: z.string(),
    name: z.string(),
    color: z.string().nullable(),
    isActive: z.boolean(),
    tables: z.array(FloorTableViewSchema),
});

export const FloorViewSchema = z.object({
    locationId: z.string(),
    floorPlanId: z.string(),
    tableHoldMinutes: z.number().int(),
    waitlistEnabled: z.boolean(),
    sections: z.array(FloorSectionViewSchema),
    arriving: z.array(TableReservationSchema),
    waiting: z.array(TableReservationSchema),
});

export enum SeatingErrorCode {
    TABLE_NOT_FREE = "SEATING_TABLE_NOT_FREE",
    PARTY_TOO_LARGE = "SEATING_PARTY_TOO_LARGE",
    TABLES_NOT_COMBINABLE = "SEATING_TABLES_NOT_COMBINABLE",
    PARTY_ALREADY_SEATED = "SEATING_PARTY_ALREADY_SEATED",
    RESERVATION_STATE = "SEATING_RESERVATION_STATE",
    WAITLIST_DISABLED = "SEATING_WAITLIST_DISABLED",
    TABLE_NOT_FOUND = "SEATING_TABLE_NOT_FOUND",
    CHANGED = "SEATING_CHANGED",
}

export type TableStatus = z.infer<typeof TableStatusSchema>;
export type SeatWalkIn = z.infer<typeof SeatWalkInSchema>;
export type SeatParty = z.infer<typeof SeatPartySchema>;
export type SeatPartyRequest = z.infer<typeof SeatPartyRequestSchema>;
export type SeatedTab = z.infer<typeof SeatedTabSchema>;
export type SeatPartyResult = z.infer<typeof SeatPartyResultSchema>;
export type JoinWaitlistRequest = z.infer<typeof JoinWaitlistRequestSchema>;
export type TableOutOfServiceRequest = z.infer<typeof TableOutOfServiceRequestSchema>;
export type RestoreTableResult = z.infer<typeof RestoreTableResultSchema>;
export type FloorTableView = z.infer<typeof FloorTableViewSchema>;
export type FloorSectionView = z.infer<typeof FloorSectionViewSchema>;
export type FloorView = z.infer<typeof FloorViewSchema>;
