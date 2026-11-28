import { expect, test } from "vitest";
import { z } from "zod";
import { withoutUpdateDefaults } from "./update-schema.utils";
import { UpdateMenuOrderSchema } from "../business-mgt/menu-management/menu.order.schema";
import { UpdateBusinessLocationSchema } from "../business-mgt/business-location.schema";

const Record = z.object({
    name: z.string(),
    isActive: z.boolean().default(true).describe("Whether the record is active"),
    notes: z.string().nullable().default(null),
    duration: z.number().default(30).optional(),
});

test("leaves omitted fields absent instead of applying their defaults", () => {
    const Update = withoutUpdateDefaults(Record.partial());
    expect(Update.parse({ name: "renamed" })).toEqual({ name: "renamed" });
});

test("keeps supplied values, field rules, and descriptions", () => {
    const Update = withoutUpdateDefaults(Record.partial());
    expect(Update.parse({ isActive: false, notes: null })).toEqual({ isActive: false, notes: null });
    expect(Update.safeParse({ isActive: "no" }).success).toBe(false);
    expect(Update.shape.isActive.description).toBe("Whether the record is active");
});

test("keeps refinements and unknown-key behavior", () => {
    const Strict = Record.partial().strict().superRefine((value, ctx) => {
        if (value.name === "") ctx.addIssue({ code: "custom", message: "name is empty" });
    });
    const Update = withoutUpdateDefaults(Strict);
    expect(Update.safeParse({ name: "" }).success).toBe(false);
    expect(Update.safeParse({ unknown: 1 }).success).toBe(false);
});

test("a cancellation leaves the menu order's payment and details untouched", () => {
    expect(UpdateMenuOrderSchema.parse({ id: "order", status: "cancelled", cancelReason: "changed mind" }))
        .toEqual({ id: "order", status: "cancelled", cancelReason: "changed mind" });
});

test("renaming a location leaves its primary and active state untouched", () => {
    expect(UpdateBusinessLocationSchema.parse({ id: "location", name: "Downtown" }))
        .toEqual({ id: "location", name: "Downtown" });
});
