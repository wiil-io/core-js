"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReplaceRoomReservationOccupantsSchema = exports.RoomReservationOccupantInputSchema = exports.CreateRoomReservationOccupantSchema = exports.RoomReservationOccupantSchema = exports.RoomReservationOccupantRole = void 0;
const zod_1 = require("zod");
const base_schema_1 = require("../../base.schema");
var RoomReservationOccupantRole;
(function (RoomReservationOccupantRole) {
    RoomReservationOccupantRole["PRIMARY"] = "primary";
    RoomReservationOccupantRole["ADDITIONAL"] = "additional";
})(RoomReservationOccupantRole || (exports.RoomReservationOccupantRole = RoomReservationOccupantRole = {}));
const RoomReservationOccupantFieldsSchema = zod_1.z.object({
    reservationId: zod_1.z.string().trim().min(1),
    customerId: zod_1.z.string().trim().min(1),
    role: zod_1.z.enum(RoomReservationOccupantRole).default(RoomReservationOccupantRole.ADDITIONAL),
});
exports.RoomReservationOccupantSchema = base_schema_1.BaseModelSchema.safeExtend(RoomReservationOccupantFieldsSchema.shape);
exports.CreateRoomReservationOccupantSchema = exports.RoomReservationOccupantSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
});
exports.RoomReservationOccupantInputSchema = exports.CreateRoomReservationOccupantSchema.omit({
    reservationId: true,
});
exports.ReplaceRoomReservationOccupantsSchema = zod_1.z
    .array(exports.RoomReservationOccupantInputSchema)
    .min(1)
    .superRefine((occupants, context) => {
    const customerIds = occupants.map(({ customerId }) => customerId);
    if (new Set(customerIds).size !== customerIds.length) {
        context.addIssue({
            code: "custom",
            message: "A customer can only appear once in a room reservation",
        });
    }
    const primaryCount = occupants.filter(({ role }) => role === RoomReservationOccupantRole.PRIMARY).length;
    if (primaryCount !== 1) {
        context.addIssue({
            code: "custom",
            message: "A room reservation must have exactly one primary occupant",
        });
    }
});
