"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccountPaginatedTimestampQuerySchema = exports.TimestampQuerySchema = void 0;
const zod_1 = __importDefault(require("zod"));
/**
 * @fileoverview Timestamp-based query schema definitions for filtering records.
 * @module request/models/paginated-quest
 */
/**
 * Schema for queries based on a specific timestamp.
 *
 * @typedef {Object} TimestampQuery
 * @property {number} fromTimestamp - Unix timestamp to filter records (e.g., for fetching updates since this time)
 * @property {number} [toTimestamp] - Optional end Unix timestamp to filter records up to this time
 * @property {string} timezone - IANA timezone for interpreting the timestamps (default: "UTC")
 */
exports.TimestampQuerySchema = zod_1.default.object({
    fromTimestamp: zod_1.default.number().describe("Unix timestamp to filter records (e.g., for fetching updates since this time)"),
    toTimestamp: zod_1.default.number().optional().describe("Optional end Unix timestamp to filter records up to this time"),
    timezone: zod_1.default.string().min(1).default("UTC").describe("IANA timezone identifier for interpreting the timestamps (e.g., 'America/New_York'). Defaults to UTC."),
}).describe("Schema for queries based on a specific timestamp");
/**
 * Schema for paginated queries based on a specific timestamp.
 *
 * The organization is resolved from the API credentials, so it is not part of the query.
 *
 * @typedef {Object} AccountPaginatedTimestampQuery
 * @property {number} fromTimestamp - Unix timestamp to filter records
 * @property {number} [toTimestamp] - Optional end Unix timestamp
 * @property {string} timezone - IANA timezone for interpreting the timestamps (default: "UTC")
 * @property {number} page - Page number for pagination, starting from 1
 * @property {number} pageSize - Number of records per page, max 100
 */
exports.AccountPaginatedTimestampQuerySchema = exports.TimestampQuerySchema.safeExtend({
    page: zod_1.default.number().min(1).default(1).describe("Page number for pagination, starting from 1"),
    pageSize: zod_1.default.number().min(1).max(100).default(20).describe("Number of records per page, max 100"),
}).describe("Schema for paginated queries based on a specific timestamp");
