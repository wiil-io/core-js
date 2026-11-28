import { describe, expect, test } from "vitest";
import { CreateProjectSchema, ProjectSchema, UpdateProjectSchema } from "./project.schema";

describe("ProjectSchema", () => {
    test("parses a stored project and strips billing and audit internals", () => {
        const project = ProjectSchema.parse({
            id: "proj_1",
            createdAt: 1,
            updatedAt: 2,
            createdBy: "user_1",
            version: 1,
            name: "Production",
            organizationId: "org_1",
            regionId: "us-east",
            compliance: ["SOC2"],
            hasQuota: true,
            hasRate: false,
            currentSubscriptionId: "sub_1",
            isDefault: true,
            serviceStatus: "inactive",
        });
        expect(project).toEqual({
            id: "proj_1",
            createdAt: 1,
            updatedAt: 2,
            name: "Production",
            regionId: "us-east",
            compliance: ["SOC2"],
            isDefault: true,
            serviceStatus: "inactive",
        });
    });

    test("defaults isDefault to false when the stored record omits it", () => {
        const project = ProjectSchema.parse({ id: "proj_2", name: "Staging", regionId: "eu-west" });
        expect(project.isDefault).toBe(false);
        expect(project.serviceStatus).toBe("active");
    });
});

describe("CreateProjectSchema", () => {
    test("accepts a project without regionId, which the API fills from the organization's primary region", () => {
        expect(CreateProjectSchema.parse({ name: "Development" })).toEqual({ name: "Development", serviceStatus: "active" });
    });

    test("rejects a regionId shorter than upstream allows", () => {
        expect(CreateProjectSchema.safeParse({ name: "Development", regionId: "us" }).success).toBe(false);
    });

    test("does not accept the system-managed isDefault flag", () => {
        expect(CreateProjectSchema.parse({ name: "Development", isDefault: true })).not.toHaveProperty("isDefault");
    });
});

describe("UpdateProjectSchema", () => {
    test("leaves omitted fields absent", () => {
        expect(UpdateProjectSchema.parse({ id: "proj_1", name: "Renamed" })).toEqual({ id: "proj_1", name: "Renamed" });
    });
});
