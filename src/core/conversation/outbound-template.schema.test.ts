import { describe, expect, test } from "vitest";
import {
    CreateEmailTemplateSchema,
    CreateSmsTemplateSchema,
    OutboundTemplateSchema,
    UpdateWhatsappTemplateSchema,
} from "./outbound-template.schema";

describe("OutboundTemplateSchema", () => {
    test("parses a stored email template whose reply-to is not a strict email address", () => {
        const template = OutboundTemplateSchema.parse({
            id: "tmpl_1",
            createdAt: 1,
            createdBy: "user_1",
            organizationId: "org_1",
            name: "Welcome",
            code: "WELCOME",
            channel: "EMAIL",
            subjectTemplate: "Welcome {{name}}",
            bodyHtmlTemplate: "<p>Hi {{name}}</p>",
            bodyTextTemplate: null,
            defaultReplyTo: "Support <support@example.com>",
        });
        expect(template).toEqual({
            id: "tmpl_1",
            createdAt: 1,
            name: "Welcome",
            code: "WELCOME",
            channel: "EMAIL",
            isActive: true,
            variables: [],
            tags: [],
            subjectTemplate: "Welcome {{name}}",
            bodyHtmlTemplate: "<p>Hi {{name}}</p>",
            bodyTextTemplate: null,
            defaultReplyTo: "Support <support@example.com>",
        });
    });

    test("parses stored SMS and WhatsApp templates", () => {
        for (const channel of ["SMS", "WHATSAPP"]) {
            const template = OutboundTemplateSchema.parse({
                id: "tmpl_2",
                organizationId: "org_1",
                name: "Reminder",
                code: "REMINDER",
                channel,
                bodyTemplate: "See you at {{time}}",
                variables: [{ key: "time", required: true }],
                tags: ["reminders"],
                metadata: { owner: "ops" },
            });
            expect(template.channel).toBe(channel);
        }
    });
});

describe("template request schemas", () => {
    test("create payloads carry template defaults", () => {
        expect(CreateSmsTemplateSchema.parse({ name: "Reminder", code: "REMINDER", channel: "SMS", bodyTemplate: "Hi" })).toEqual({
            name: "Reminder",
            code: "REMINDER",
            channel: "SMS",
            bodyTemplate: "Hi",
            isActive: true,
            variables: [],
            tags: [],
        });
    });

    test("metadata may be omitted but not null, matching upstream", () => {
        const base = { name: "Welcome", code: "WELCOME", channel: "EMAIL", subjectTemplate: "s", bodyHtmlTemplate: "<p>b</p>" };
        expect(CreateEmailTemplateSchema.safeParse(base).success).toBe(true);
        expect(CreateEmailTemplateSchema.safeParse({ ...base, metadata: null }).success).toBe(false);
    });

    test("update leaves omitted fields absent", () => {
        expect(UpdateWhatsappTemplateSchema.parse({ id: "tmpl_2", bodyTemplate: "New" })).toEqual({ id: "tmpl_2", bodyTemplate: "New" });
    });
});
