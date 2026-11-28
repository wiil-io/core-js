import { z } from 'zod';

/**
 * @fileoverview Pagination schema definitions for paginated API responses.
 * @module request/models/paginated-result
 */

/**
 * Pagination metadata schema.
 *
 * @typedef {Object} PaginationMeta
 * @property {number} page - Current page number (1-based indexing)
 * @property {number} pageSize - Number of items per page - limited to 1000 for performance
 * @property {number} totalCount - Total number of items across all pages
 * @property {number} totalPages - Total number of pages available
 * @property {boolean} hasNextPage - Whether there is a next page available for navigation
 * @property {boolean} hasPreviousPage - Whether there is a previous page available for navigation
 */
export const PaginationMetaSchema = z.object({
    page: z.number().int().positive().describe("Current page number (1-based indexing)"),
    pageSize: z.number().int().positive().max(1000).describe("Number of items per page - limited to 1000 for performance"),
    totalCount: z.number().int().nonnegative().describe("Total number of items across all pages"),
    totalPages: z.number().int().nonnegative().describe("Total number of pages available"),
    hasNextPage: z.boolean().describe("Whether there is a next page available for navigation"),
    hasPreviousPage: z.boolean().describe("Whether there is a previous page available for navigation"),
});

/**
 * Generic function to create a paginated result schema.
 * Use this with any data schema to create typed paginated responses.
 *
 * @example
 * const PaginatedCustomers = createPaginatedResultSchema(CustomerSchema);
 */
export const createPaginatedResultSchema = <T extends z.ZodTypeAny>(dataSchema: T) => {
    return z.object({
        data: z.array(dataSchema).describe("Array of data items for the current page"),
        meta: PaginationMetaSchema.describe("Pagination metadata including page info and navigation flags"),
    });
};

/**
 * Basic paginated result schema for any data type.
 * Use this when you need a flexible paginated result without specific data typing.
 *
 * @typedef {Object} BasePaginatedResult
 * @property {Array} data - Array of data items for the current page
 * @property {Object} meta - Pagination metadata including page info and navigation flags
 */
export const BasePaginatedResultSchema = z.object({
    data: z.array(z.any()).describe("Array of data items for the current page"),
    meta: PaginationMetaSchema.describe("Pagination metadata including page info and navigation flags"),
});

/**
 * Schema for paginated account requests.
 *
 * The organization is resolved from the API credentials, so it is not part of the request.
 *
 * @typedef {Object} PaginatedAccountRequest
 * @property {number} page - Page number to retrieve (1-based)
 * @property {number} pageSize - Number of items per page (max 1000)
 */
export const PaginatedAccountRequestSchema = z.object({
    page: z.number().int().positive().default(1).describe("Page number to retrieve (1-based)"),
    pageSize: z.number().int().positive().max(1000).default(20).describe("Number of items per page (max 1000)"),
});

/**
 * Generic pagination request schema.
 *
 * @typedef {Object} PaginationRequest
 * @property {number} page - Page number to retrieve (1-based)
 * @property {number} pageSize - Number of items per page (max 1000)
 * @property {string} [sortBy] - Field name to sort by
 * @property {string} sortDirection - Sort direction - ascending or descending
 */
export const PaginationRequestSchema = z.object({
    page: z.number().int().positive().default(1).describe("Page number to retrieve (1-based)"),
    pageSize: z.number().int().positive().max(1000).default(20).describe("Number of items per page (max 1000)"),
    sortBy: z.string().optional().describe("Field name to sort by"),
    sortDirection: z.enum(['asc', 'desc']).default('asc').describe("Sort direction - ascending or descending"),
});

/**
 * Schema for search-enabled pagination requests.
 *
 * @typedef {Object} SearchablePaginationRequest
 * @property {number} page - Page number to retrieve
 * @property {number} pageSize - Number of items per page
 * @property {string} [sortBy] - Field name to sort by
 * @property {string} sortDirection - Sort direction
 * @property {string} [search] - Search query to filter results
 * @property {string[]} [searchFields] - Specific fields to search within
 */
export const SearchablePaginationRequestSchema = PaginationRequestSchema.safeExtend({
    search: z.string().optional().describe("Search query to filter results"),
    searchFields: z.array(z.string()).optional().describe("Specific fields to search within"),
});

// Type exports
export type PaginationMetaType = z.infer<typeof PaginationMetaSchema>;
export type BasePaginatedResult = z.infer<typeof BasePaginatedResultSchema>;
export type PaginatedAccountRequest = z.infer<typeof PaginatedAccountRequestSchema>;
export type PaginationRequest = z.infer<typeof PaginationRequestSchema>;
export type SearchablePaginationRequest = z.infer<typeof SearchablePaginationRequestSchema>;

/**
 * Helper type for creating typed paginated results.
 */
export type PaginatedResultType<T> = {
    data: T[];
    meta: PaginationMetaType;
};
