"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateMaintenanceBlockSchema = exports.CreateMaintenanceBlockSchema = exports.MaintenanceBlockSchema = exports.MaintenanceBlockChannelMappingSchema = void 0;
const zod_1 = require("zod");
const base_schema_1 = require("../../base.schema");
const type_definitions_1 = require("../../type-definitions");
const update_schema_utils_1 = require("../../utils/update-schema.utils");
/**
 * @fileoverview Reservation maintenance block schema definitions.
 * @module business-mgt/reservation-mgt/maintenance-block
 */
// ============================================================================
// CHANNEL MAPPING SCHEMAS
// ============================================================================
/**
 * Maintenance block channel mapping schema.
 * Maps a maintenance block to its resource-block ID in a connected business integration.
 *
 * @typedef {Object} MaintenanceBlockChannelMapping
 * @property {string} businessIntegrationConfigurationId - Business integration configuration ID
 * @property {BusinessIntegrationProvider} businessIntegrationProvider - Business integration provider
 * @property {string} externalMaintenanceBlockId - Maintenance or resource-block ID in the external system
 */
exports.MaintenanceBlockChannelMappingSchema = type_definitions_1.BusinessIntegrationChannelMappingBaseSchema.safeExtend({
    externalMaintenanceBlockId: zod_1.z.string().min(1).describe("External maintenance/resource-block ID for this integration."),
}).describe("Per-integration external maintenance block ID mapping");
// ============================================================================
// MAINTENANCE BLOCK SCHEMA
// ============================================================================
/**
 * Maintenance block schema.
 * Represents a time period when a reservable resource instance is unavailable.
 *
 * @typedef {Object} MaintenanceBlock
 * @property {string} [locationId] - Business location where maintenance applies
 * @property {string} resourceInstanceId - Physical resource instance under maintenance
 * @property {number} startDate - Maintenance block start as Unix epoch seconds
 * @property {number} endDate - Maintenance block end as Unix epoch seconds
 * @property {string} [reason] - Operational reason for the maintenance block
 * @property {MaintenanceBlockChannelMapping[]} [channelMappings] - Per-integration resource-block mappings
 */
exports.MaintenanceBlockSchema = base_schema_1.BaseModelSchema.safeExtend({
    locationId: zod_1.z.string().nullable().optional().describe("Business location ID where the maintenance block applies. Null applies when the resource is not location-specific."),
    resourceInstanceId: zod_1.z.string().describe("Room/resource instance ID under maintenance"),
    startDate: zod_1.z.number().describe("Maintenance block start as Unix epoch seconds"),
    endDate: zod_1.z.number().describe("Maintenance block end as Unix epoch seconds"),
    reason: zod_1.z.string().nullable().optional().describe("Reason for maintenance block"),
    channelMappings: zod_1.z.array(exports.MaintenanceBlockChannelMappingSchema).optional().describe("Per-integration external resource-block mappings."),
}).superRefine((data, ctx) => {
    if (data.endDate < data.startDate) {
        ctx.addIssue({
            code: "custom",
            path: ["endDate"],
            message: "endDate must be greater than or equal to startDate",
        });
    }
});
// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================
/**
 * Schema for creating a new maintenance block.
 * Omits auto-generated fields.
 */
exports.CreateMaintenanceBlockSchema = exports.MaintenanceBlockSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
});
/**
 * Schema for updating an existing maintenance block.
 * All fields optional except id.
 */
exports.UpdateMaintenanceBlockSchema = (0, update_schema_utils_1.withoutUpdateDefaults)(exports.CreateMaintenanceBlockSchema.partial().safeExtend({
    id: zod_1.z.string().describe("Unique identifier of the maintenance block to update."),
}));
