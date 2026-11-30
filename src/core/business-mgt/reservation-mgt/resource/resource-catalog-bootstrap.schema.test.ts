import { describe, expect, test } from "vitest";
import {
    CreateResourceCatalogBootstrapPlanSchema,
    ResourceCatalogBootstrapResultSchema,
} from "./resource-catalog-bootstrap.schema";

describe("resource catalog bootstrap schemas", () => {
    test("accepts public table bootstrap plans without organization or audit fields", () => {
        const plan = CreateResourceCatalogBootstrapPlanSchema.parse({
            proposal: {
                catalogType: "table",
                floorPlans: [{
                    name: "Main floor",
                    description: "Restaurant seating",
                    locationId: "location_1",
                    canvasDimensions: { width: 100, height: 100 },
                    capacity: 2,
                    sections: [{
                        name: "Dining",
                        capacity: 2,
                        color: "#FFFFFF",
                        tables: [{
                            number: "1",
                            x: 0,
                            y: 0,
                            width: 1,
                            height: 1,
                            shape: "square",
                            minParty: 1,
                            maxParty: 2,
                            combinableWith: [],
                        }],
                    }],
                }],
            },
            organizationId: "org_1",
        });

        expect(plan).not.toHaveProperty("organizationId");
    });

    test("rejects malformed catalog types and projects results without tenant IDs", () => {
        expect(CreateResourceCatalogBootstrapPlanSchema.safeParse({
            proposal: { catalogType: "unknown" },
        }).success).toBe(false);
        const result = ResourceCatalogBootstrapResultSchema.parse({
            categoryIds: [],
            resourceIds: ["resource_1"],
            resourceInstanceIds: ["instance_1"],
            floorPlanIds: [],
            organizationId: "org_1",
        });
        expect(result).not.toHaveProperty("organizationId");
    });
});
