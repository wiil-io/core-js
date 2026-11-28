import { describe, expect, test } from "vitest";
import { z } from "zod";
import { AccountPaginatedTimestampQuerySchema, TimestampQuerySchema } from "./paginated-quest.schema";
import {
    createPaginatedResultSchema,
    PaginatedAccountRequestSchema,
    SearchablePaginationRequestSchema,
} from "./paginated-result.schema";

describe("pagination request schemas", () => {
    test("apply page defaults and never carry an organization", () => {
        expect(PaginatedAccountRequestSchema.parse({ organizationId: "org_1" })).toEqual({ page: 1, pageSize: 20 });
        expect(SearchablePaginationRequestSchema.parse({ search: "acme" })).toEqual({
            page: 1,
            pageSize: 20,
            sortDirection: "asc",
            search: "acme",
        });
    });

    test("reject page sizes above the limit", () => {
        expect(PaginatedAccountRequestSchema.safeParse({ pageSize: 1001 }).success).toBe(false);
        expect(AccountPaginatedTimestampQuerySchema.safeParse({ fromTimestamp: 1, pageSize: 101 }).success).toBe(false);
    });
});

describe("timestamp query schemas", () => {
    test("default the timezone to UTC and drop the organization", () => {
        expect(TimestampQuerySchema.parse({ fromTimestamp: 1 })).toEqual({ fromTimestamp: 1, timezone: "UTC" });
        expect(AccountPaginatedTimestampQuerySchema.parse({ fromTimestamp: 1, organizationId: "org_1", timezone: "Europe/London" }))
            .toEqual({ fromTimestamp: 1, timezone: "Europe/London", page: 1, pageSize: 20 });
    });
});

describe("createPaginatedResultSchema", () => {
    test("parses an upstream paginated result", () => {
        const schema = createPaginatedResultSchema(z.object({ id: z.string() }));
        const result = schema.parse({
            data: [{ id: "a", organizationId: "org_1" }],
            meta: { page: 1, pageSize: 20, totalCount: 1, totalPages: 1, hasNextPage: false, hasPreviousPage: false },
        });
        expect(result.data).toEqual([{ id: "a" }]);
    });
});
