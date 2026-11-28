import { expect, test } from "vitest";
import {
    CreateBusinessWebsiteKnowledgeSourceSchema,
    CreateTextKnowledgeSourceSchema,
    KnowledgeSourceSchema,
} from "./knowledge.schema";

const longText = "Our support desk is open Monday to Friday. ".repeat(25);

test("text knowledge create keeps the 1000-character minimum and defaults merge_strategy", () => {
    expect(longText.length).toBeGreaterThanOrEqual(1000);
    expect(CreateTextKnowledgeSourceSchema.parse({ content: longText })).toEqual({ content: longText, merge_strategy: "merge" });
    expect(CreateTextKnowledgeSourceSchema.parse({ content: longText, merge_strategy: "overwrite" }).merge_strategy).toBe("overwrite");
    expect(CreateTextKnowledgeSourceSchema.safeParse({ content: "x".repeat(999) }).success).toBe(false);
    expect(CreateTextKnowledgeSourceSchema.safeParse({ content: longText, merge_strategy: "append" }).success).toBe(false);
});

test("text knowledge create drops server-assigned fields", () => {
    const created = CreateTextKnowledgeSourceSchema.parse({
        content: longText, organizationId: "org_1", sourceType: "corpus", storage_tier: "firestore",
    });
    expect(created).not.toHaveProperty("organizationId");
    expect(created).not.toHaveProperty("sourceType");
    expect(created).not.toHaveProperty("storage_tier");
});

test("business website knowledge create applies upstream crawl defaults", () => {
    const created = CreateBusinessWebsiteKnowledgeSourceSchema.parse({
        name: "Company Website", sourceType: "business_website", websiteUrl: "https://www.example.com", organizationId: "org_1",
    });
    expect(created).toEqual({
        name: "Company Website", sourceType: "business_website", websiteUrl: "https://www.example.com",
        crawlDepth: 2, maxPages: 25, merge_strategy: "merge",
    });
});

test.each([
    ["an empty name", { name: "" }],
    ["another source type", { sourceType: "url" }],
    ["a URL without a scheme", { websiteUrl: "www.example.com" }],
    ["a crawl depth below 1", { crawlDepth: 0 }],
    ["a crawl depth above 5", { crawlDepth: 6 }],
    ["a fractional crawl depth", { crawlDepth: 2.5 }],
    ["more than 25 pages", { maxPages: 26 }],
    ["fewer than 1 page", { maxPages: 0 }],
    ["an unknown merge strategy", { merge_strategy: "append" }],
])("business website knowledge create rejects %s", (_case, override) => {
    const base = { name: "Company Website", sourceType: "business_website", websiteUrl: "https://www.example.com" };
    expect(CreateBusinessWebsiteKnowledgeSourceSchema.safeParse({ ...base, ...override }).success).toBe(false);
});

test("knowledge source defaults a missing creation time and keeps a null one", () => {
    const record = { id: "ks_1", name: "FAQ", sourceType: "corpus", request_success: true };
    const before = Date.now();
    const parsed = KnowledgeSourceSchema.parse(record);
    expect(parsed.createdAt).toBeGreaterThanOrEqual(before);
    expect(KnowledgeSourceSchema.parse({ ...record, createdAt: null }).createdAt).toBeNull();
    expect(KnowledgeSourceSchema.parse({ ...record, createdAt: 1700000000000 }).createdAt).toBe(1700000000000);
});
