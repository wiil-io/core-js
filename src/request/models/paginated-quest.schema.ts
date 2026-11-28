import z from "zod";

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
export const TimestampQuerySchema = z.object({
    fromTimestamp: z.number().describe("Unix timestamp to filter records (e.g., for fetching updates since this time)"),
    toTimestamp: z.number().optional().describe("Optional end Unix timestamp to filter records up to this time"),
    timezone: z.string().min(1).default("UTC").describe("IANA timezone identifier for interpreting the timestamps (e.g., 'America/New_York'). Defaults to UTC."),
}).describe("Schema for queries based on a specific timestamp");

export type TimestampQuery = z.infer<typeof TimestampQuerySchema>;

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
export const AccountPaginatedTimestampQuerySchema = TimestampQuerySchema.safeExtend({
    page: z.number().min(1).default(1).describe("Page number for pagination, starting from 1"),
    pageSize: z.number().min(1).max(100).default(20).describe("Number of records per page, max 100"),
}).describe("Schema for paginated queries based on a specific timestamp");

export type AccountPaginatedTimestampQuery = z.infer<typeof AccountPaginatedTimestampQuerySchema>;
