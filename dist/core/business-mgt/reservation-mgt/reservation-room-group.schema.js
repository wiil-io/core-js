"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReplaceRoomReservationGroupMembersSchema = exports.CreateRoomReservationGroupMemberSchema = exports.RoomReservationGroupMemberSchema = exports.UpdateRoomReservationGroupSchema = exports.CreateRoomReservationGroupSchema = exports.RoomReservationGroupSchema = void 0;
const zod_1 = require("zod");
const base_schema_1 = require("../../base.schema");
const type_definitions_1 = require("../../type-definitions");
const update_schema_utils_1 = require("../../utils/update-schema.utils");
const RoomReservationGroupFieldsSchema = zod_1.z.object({
    locationId: zod_1.z.string().nullable().optional(),
    primaryContactId: zod_1.z.string().nullable().optional(),
    source: zod_1.z.string().nullable().optional(),
    notes: zod_1.z.string().nullable().optional(),
    externalRef: type_definitions_1.ExternalRefSchema.nullable().optional(),
    metadata: zod_1.z.record(zod_1.z.string(), zod_1.z.unknown()).nullable().optional(),
});
exports.RoomReservationGroupSchema = base_schema_1.BaseModelSchema.safeExtend(RoomReservationGroupFieldsSchema.shape);
exports.CreateRoomReservationGroupSchema = exports.RoomReservationGroupSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
});
exports.UpdateRoomReservationGroupSchema = (0, update_schema_utils_1.withoutUpdateDefaults)(exports.CreateRoomReservationGroupSchema.partial().safeExtend({
    id: zod_1.z.string(),
}));
exports.RoomReservationGroupMemberSchema = base_schema_1.BaseModelSchema.safeExtend({
    groupId: zod_1.z.string(),
    reservationId: zod_1.z.string(),
});
exports.CreateRoomReservationGroupMemberSchema = exports.RoomReservationGroupMemberSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
});
exports.ReplaceRoomReservationGroupMembersSchema = zod_1.z
    .array(zod_1.z.string().trim().min(1))
    .refine((reservationIds) => new Set(reservationIds).size === reservationIds.length, {
    message: "A reservation can only appear once in a group",
});
