import { describe, expect, test } from "vitest";
import {
    CreateEmailRequestSchema,
    EmailRecipientSchema,
    EmailRecordType,
    EmailRequestSchema,
    UpdateEmailRequestSchema,
} from "./outbound-email.schema";

const storedEmail = {
    id: "email_1",
    createdAt: 1,
    createdBy: "key_1",
    version: 2,
    organizationId: "org_1",
    emailRecordType: "customer_notification",
    notificationContext: { channel: "email" },
    to: [{ email: "customer@example.com", name: "Jane Doe" }],
    cc: null,
    bcc: null,
    replyTo: null,
    subject: "Your order shipped",
    bodyHtml: "<p>On its way</p>",
    attachments: null,
    status: "opened",
    serviceConversationConfigId: null,
    retryCount: 0,
};

describe("EmailRequestSchema", () => {
    test("parses a stored email request and exposes its record type", () => {
        const email = EmailRequestSchema.parse(storedEmail);
        expect(email.emailRecordType).toBe(EmailRecordType.CUSTOMER_NOTIFICATION);
        expect(email.status).toBe("opened");
        expect(email).not.toHaveProperty("organizationId");
        expect(email).not.toHaveProperty("notificationContext");
        expect(email).not.toHaveProperty("createdBy");
    });

    test("parses every upstream email status", () => {
        for (const status of [
            "pending", "scheduled", "in_progress", "queued", "sent", "received", "delivered",
            "opened", "clicked", "bounced", "failed", "complained", "cancelled",
        ]) {
            expect(EmailRequestSchema.parse({ ...storedEmail, status }).status).toBe(status);
        }
    });

    test("defaults status to pending and record type to merchant_request", () => {
        const { status: _status, emailRecordType: _type, ...withoutDefaults } = storedEmail;
        const email = EmailRequestSchema.parse(withoutDefaults);
        expect(email.status).toBe("pending");
        expect(email.emailRecordType).toBe("merchant_request");
    });
});

describe("EmailRecipientSchema", () => {
    test("trims display names", () => {
        expect(EmailRecipientSchema.parse({ email: "a@example.com", name: "  Jane  " })).toEqual({ email: "a@example.com", name: "Jane" });
    });

    test("rejects blank names and unknown keys", () => {
        expect(EmailRecipientSchema.safeParse({ email: "a@example.com", name: "   " }).success).toBe(false);
        expect(EmailRecipientSchema.safeParse({ email: "a@example.com", type: "to" }).success).toBe(false);
    });
});

describe("CreateEmailRequestSchema", () => {
    test("produces a payload without system-managed fields", () => {
        const payload = CreateEmailRequestSchema.parse({
            to: [{ email: "customer@example.com" }],
            cc: [{ email: "sales@company.com", name: "Sales" }],
            subject: "Hello {{firstName}}",
            bodyHtml: "<p>Hello {{firstName}}</p>",
            variables: { firstName: "Jane" },
            attachments: [{ filename: "guide.pdf", content: "JVBERi0=", contentType: "application/pdf" }],
            emailRecordType: "inbound",
            retryCount: 4,
        });
        expect(payload).toEqual({
            to: [{ email: "customer@example.com" }],
            cc: [{ email: "sales@company.com", name: "Sales" }],
            subject: "Hello {{firstName}}",
            bodyHtml: "<p>Hello {{firstName}}</p>",
            variables: { firstName: "Jane" },
            attachments: [{ filename: "guide.pdf", content: "JVBERi0=", contentType: "application/pdf" }],
            status: "pending",
        });
    });

    test("requires at least one recipient", () => {
        expect(CreateEmailRequestSchema.safeParse({ to: [], subject: "s", bodyHtml: "<p>b</p>" }).success).toBe(false);
    });
});

describe("UpdateEmailRequestSchema", () => {
    test("leaves omitted fields absent", () => {
        expect(UpdateEmailRequestSchema.parse({ id: "email_1", subject: "New" })).toEqual({ id: "email_1", subject: "New" });
    });
});
