import { describe, expect, test } from "vitest";
import { CreateSmsRequestSchema, SmsRequestSchema, UpdateSmsRequestSchema } from "./outbound-sms.schema";

describe("SmsRequestSchema", () => {
    test("parses stored SMS requests in every lifecycle status", () => {
        for (const status of ["pending", "scheduled", "in_progress", "completed", "failed", "cancelled"]) {
            const sms = SmsRequestSchema.parse({
                id: "sms_1",
                organizationId: "org_1",
                notificationContext: { channel: "sms" },
                updatedBy: "system",
                to: "+12125551234",
                from: null,
                body: "Your appointment is confirmed.",
                templateId: null,
                variables: null,
                status,
                retryCount: 1,
                metadata: null,
            });
            expect(sms.status).toBe(status);
            expect(sms).not.toHaveProperty("organizationId");
            expect(sms).not.toHaveProperty("notificationContext");
        }
    });

    test("defaults status to pending", () => {
        expect(SmsRequestSchema.parse({ id: "sms_2", to: "+12125551234", body: "Hi" }).status).toBe("pending");
    });

    test("rejects the retired SMS delivery statuses", () => {
        expect(SmsRequestSchema.safeParse({ id: "sms_3", to: "+12125551234", body: "Hi", status: "queued" }).success).toBe(false);
    });
});

describe("CreateSmsRequestSchema", () => {
    test("produces a payload with the upstream default status and without the retry counter", () => {
        expect(CreateSmsRequestSchema.parse({ to: "+12125551234", body: "Code 123456", retryCount: 3 })).toEqual({
            to: "+12125551234",
            body: "Code 123456",
            status: "pending",
        });
    });
});

describe("UpdateSmsRequestSchema", () => {
    test("leaves omitted fields absent", () => {
        expect(UpdateSmsRequestSchema.parse({ id: "sms_1", body: "Updated" })).toEqual({ id: "sms_1", body: "Updated" });
    });
});
