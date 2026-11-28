import { expect, test } from "vitest";
import { DynamicPhoneAgentSetupResultSchema } from "./phone-agent-setup";
import { DynamicWebAgentSetupResultSchema } from "./web-agent-setup";

const result = {
    id: "setup_1",
    processingState: { status: "completed", progressPercentage: 100, message: "Done" },
    success: true,
    agentConfigurationId: "agent_1",
    instructionConfigurationId: "instr_1",
};

const pending = {
    id: "setup_1",
    processingState: { status: "pending", progressPercentage: 0, message: "Initializing web agent setup" },
};

test("phone agent setup result carries the phone number once set up", () => {
    expect(DynamicPhoneAgentSetupResultSchema.parse({ ...result, phoneNumber: "+12125551234" }).phoneNumber).toBe("+12125551234");
});

test("phone agent setup result accepts a pending setup without a phone number", () => {
    expect(DynamicPhoneAgentSetupResultSchema.parse(pending)).not.toHaveProperty("phoneNumber");
    expect(DynamicPhoneAgentSetupResultSchema.parse({ ...pending, phoneNumber: null }).phoneNumber).toBeNull();
});

test("web agent setup result carries the integration snippets once set up", () => {
    const snippets = ["<script src=\"https://cdn.example.com/widget.js\"></script>"];
    expect(DynamicWebAgentSetupResultSchema.parse({ ...result, integrationSnippets: snippets }).integrationSnippets).toEqual(snippets);
    expect(DynamicWebAgentSetupResultSchema.parse({ ...result, integrationSnippets: [] }).integrationSnippets).toEqual([]);
});

test("web agent setup result accepts a pending setup without integration snippets", () => {
    expect(DynamicWebAgentSetupResultSchema.parse(pending)).not.toHaveProperty("integrationSnippets");
    expect(DynamicWebAgentSetupResultSchema.parse({ ...pending, integrationSnippets: null }).integrationSnippets).toBeNull();
});
