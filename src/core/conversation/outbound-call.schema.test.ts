import { describe, expect, test } from "vitest";
import { BusinessCallRequestSchema, CreateCallRequestSchema, UpdateCallRequestSchema } from "./outbound-call.schema";

describe("BusinessCallRequestSchema", () => {
    test("parses a stored call request without from or agent configuration", () => {
        const call = BusinessCallRequestSchema.parse({
            id: "call_1",
            createdAt: 1,
            createdBy: "key_1",
            deletedAt: null,
            organizationId: "org_1",
            notificationContext: { channel: "phone" },
            phoneConfigurationId: "phone_1",
            to: "+12125551234",
            from: null,
            agentConfigurationId: null,
            maxDuration: 90.5,
            scheduleType: "immediate",
            retryCount: 2,
            status: "in_progress",
        });
        expect(call).toEqual({
            id: "call_1",
            createdAt: 1,
            phoneConfigurationId: "phone_1",
            to: "+12125551234",
            from: null,
            agentConfigurationId: null,
            maxDuration: 90.5,
            scheduleType: "immediate",
            retryCount: 2,
            status: "in_progress",
        });
    });

    test("defaults status and retryCount for stored records that omit them", () => {
        const call = BusinessCallRequestSchema.parse({ id: "call_2", to: "+12125551234", agentConfigurationId: "agent_1", scheduleType: "scheduled" });
        expect(call.status).toBe("pending");
        expect(call.retryCount).toBe(0);
    });
});

describe("CreateCallRequestSchema", () => {
    test("accepts each caller source on its own", () => {
        for (const source of [{ phoneConfigurationId: "phone_1" }, { from: "+18005559999" }, { agentConfigurationId: "agent_1" }]) {
            const result = CreateCallRequestSchema.safeParse({ to: "+12125551234", scheduleType: "immediate", ...source });
            expect(result.success).toBe(true);
        }
    });

    test("requires at least one caller source", () => {
        const result = CreateCallRequestSchema.safeParse({ to: "+12125551234", scheduleType: "immediate", from: null });
        expect(result.success).toBe(false);
        expect(result.error?.issues[0]?.path).toEqual(["phoneConfigurationId"]);
    });

    test("produces a payload with defaults and without system-managed fields", () => {
        const payload = CreateCallRequestSchema.parse({
            to: "+12125551234",
            agentConfigurationId: "agent_1",
            scheduleType: "scheduled",
            scheduledAt: 1_700_000_000_000,
            timeZone: "America/New_York",
            callingHours: { startTime: "09:00", endTime: "17:00" },
            maxRetries: 2,
            retryCount: 5,
        });
        expect(payload).toEqual({
            to: "+12125551234",
            agentConfigurationId: "agent_1",
            scheduleType: "scheduled",
            scheduledAt: 1_700_000_000_000,
            timeZone: "America/New_York",
            callingHours: { startTime: "09:00", endTime: "17:00", daysOfWeek: [1, 2, 3, 4, 5] },
            maxRetries: 2,
            status: "pending",
        });
    });
});

describe("UpdateCallRequestSchema", () => {
    test("accepts a partial update without a caller source and leaves omitted fields absent", () => {
        expect(UpdateCallRequestSchema.parse({ id: "call_1", maxRetries: 1 })).toEqual({ id: "call_1", maxRetries: 1 });
    });
});
