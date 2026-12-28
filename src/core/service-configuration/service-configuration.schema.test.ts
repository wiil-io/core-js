import { expect, test } from "vitest";
import {
    AgentConfigurationSchema,
    CreateAgentConfigurationSchema,
    UpdateAgentConfigurationSchema,
} from "./agent-config.schema";
import { AgentGraphSchema } from "./agent-graph.schema";
import {
    CreateInstructionConfigurationSchema,
    InstructionConfigurationSchema,
    UpdateInstructionConfigurationSchema,
} from "./instruction-config.schema";
import { KnowledgeSourceSchema } from "./knowledge.schema";
import {
    CreateChainDeploymentConfigurationSchema,
    CreateDeploymentConfigurationSchema,
    DeploymentConfigurationResultSchema,
    DeploymentConfigurationSchema,
    UpdateDeploymentConfigurationSchema,
} from "./deployment-config.schema";
import {
    CreateDeploymentChannelSchema,
    DeploymentChannelSchema,
    DeploymentChannelUpdateRequestSchema,
} from "./interaction-channels.schema";
import { PhoneConfigurationSchema, UpdatePhoneConfigurationSchema } from "./phone-config.schema";
import { BasePhoneNumberInfoSchema, PhoneNumberPricingSchema, PhoneNumberPurchaseSchema } from "./phone-number.schema";
import { WiilSupportModelSchema } from "./support-llm";
import { ProvisioningConfigChainSchema } from "./provisioning-config";
import {
    DynamicPhoneAgentSchema,
    DynamicPhoneAgentSetupResultSchema,
    DynamicWebAgentSchema,
    DynamicWebAgentSetupResultSchema,
    UpdateDynamicPhoneAgentSchema,
    UpdateDynamicWebAgentSchema,
} from "./dynamic_setup";

const audit = {
    organizationId: "org_1",
    createdBy: "user_1",
    updatedBy: "user_1",
    deletedAt: null,
    deletedBy: null,
    uniqueKey: "uk_1",
    version: 3,
};

const supportModelRecord = {
    modelId: "MDL_QWEN_1",
    proprietor: "Qwen",
    name: "Qwen Max",
    provider_model_id: "qwen-max",
    description: "Text model",
    type: "text",
    kitType: "qwen-kit",
    priority: 10,
    discontinued: false,
    travnexSupported: true,
    supportSTS: false,
    endpoint: "https://internal.example.com",
    supportedVoices: null,
    supportLanguages: [{ languageId: "en-US", name: "English (US)", code: "en-US" }],
};

const agentRecord = {
    id: "agent_1",
    ...audit,
    createdAt: 1700000000000,
    updatedAt: 1700000000001,
    modelId: "MDL_QWEN_1",
    name: "A rather long agent name created in the dashboard",
    defaultFunctionState: "multi_mode",
    usesTravnexSupportModel: true,
    usesWiilSupportModel: true,
    isDefault: true,
    instructionConfigurationId: "instr_1",
    assistantType: "phone",
    call_transfer_config: [
        { bridgeId: "bridge_sales", destinationType: "HUMAN_UNIT" },
        { bridgeId: "bridge_ai", destinationType: "AGENT" },
    ],
    disableMultiMode: null,
    useCustomModel: false,
    textProcessingModelId: null,
    enableAutomaticLanguageSwitch: true,
    supportLanguages: ["en-US", "es-US"],
    model: supportModelRecord,
};

const knowledgeRecord = {
    id: "ks_1",
    name: "Policies",
    organizationId: "org_1",
    sourceType: "corpus",
    request_success: true,
    processingStatus: "completed",
    content: null,
    storage_tier: "cloud_storage_coldline",
    createdAt: null,
    access_count: 2,
    is_compressed: false,
    metadata: {},
};

const instructionRecord = {
    id: "instr_1",
    ...audit,
    instructionName: "support-agent",
    role: "Support Specialist",
    instructions: "Help customers.",
    guardrails: "Be safe.",
    supportedServices: ["table_reservation_management"],
    isTemplate: false,
    isPrimary: false,
    knowledgeSourceIds: ["ks_1"],
    activeDeployments: 2,
    knowledgeSources: [knowledgeRecord],
    isSystemManaged: null,
    translationKeys: { role: "k.role" },
};

const channelRecords = {
    calls: {
        id: "ch_call", ...audit, deploymentType: "calls", channelName: "Main line", recordingEnabled: true,
        isSystemChannel: false, channelIdentifier: "+12125551234",
        configuration: { phoneConfigurationId: "pc_1", hasForwardingEnabled: true, forwardingPhoneNumber: "+12125550000" },
    },
    sms: {
        id: "ch_sms", ...audit, deploymentType: "sms", recordingEnabled: false, isSystemChannel: false,
        channelIdentifier: "+12125551234", configuration: { phoneConfigurationId: "pc_1" },
    },
    web: {
        id: "ch_web", ...audit, deploymentType: "web", recordingEnabled: true, isSystemChannel: true,
        channelIdentifier: "https://example.com", allowedOrigins: ["https://www.example.com", "staging.example.com"],
        configuration: {
            communicationType: "text",
            customCssUrl: "https://cdn.example.com/widget.css",
            widgetConfiguration: { position: "left", theme: "dark", customTheme: { primaryColor: "#000000" } },
        },
    },
    mobile: {
        id: "ch_mobile", ...audit, deploymentType: "mobile-app", recordingEnabled: true, isSystemChannel: false,
        channelIdentifier: "com.example.app", configuration: { packageName: "com.example.app", platform: "android" },
    },
    social: {
        id: "ch_social", ...audit, deploymentType: "social-messaging", recordingEnabled: true, isSystemChannel: false,
        channelIdentifier: "+12125559999",
        configuration: { socialMessagingConfigurationId: "smc_1", channelType: "WHATSAPP", channelMode: "unified" },
    },
    email: {
        id: "ch_email", ...audit, deploymentType: "email", recordingEnabled: true, isSystemChannel: false,
        channelIdentifier: "support@example.com", configuration: { emailConfigurationId: "ec_1" },
    },
};

const deploymentRecord = {
    id: "dep_1",
    ...audit,
    createdAt: 1700000000000,
    projectId: "proj_1",
    locationId: "loc_1",
    deploymentChannelId: "ch_web",
    deploymentName: "Website",
    agentConfigurationId: "agent_1",
    instructionConfigurationId: "instr_1",
    deploymentStatus: "paused",
    provisioningType: null,
    provisioningConfigChainId: null,
    isActive: true,
    widgetFaqs: ["faq_1", "faq_2"],
    supportDataCatalog: true,
    isSystemManaged: false,
    agent: {
        id: "agent_1", name: "Sarah", modelId: "MDL_QWEN_1", textProcessingModelId: null,
        defaultFunctionState: "text", createdAt: null, instructionConfigurationId: "instr_1",
    },
    instruction: { id: "instr_1", instructionName: "support-agent", role: "Support Specialist" },
    channel: channelRecords.web,
};

test("agent configuration parses an upstream record with wiring, new fields and long names", () => {
    const agent = AgentConfigurationSchema.parse(agentRecord);
    expect(agent.name).toBe(agentRecord.name);
    expect(agent.isDefault).toBe(true);
    expect(agent.supportLanguages).toEqual(["en-US", "es-US"]);
    expect(agent.enableAutomaticLanguageSwitch).toBe(true);
    expect(agent.disableMultiMode).toBeNull();
    expect(agent.call_transfer_config).toEqual(agentRecord.call_transfer_config);
    expect(agent.model?.proprietor).toBe("Qwen");
    expect(agent).not.toHaveProperty("organizationId");
    expect(agent).not.toHaveProperty("createdBy");
    expect(agent).not.toHaveProperty("usesTravnexSupportModel");
    expect(agent.model).not.toHaveProperty("kitType");
});

test("agent configuration discards a legacy call transfer value instead of failing", () => {
    const agent = AgentConfigurationSchema.parse({
        ...agentRecord,
        call_transfer_config: [{ transfer_number: "+15551234567", transfer_type: "warm", transfer_conditions: ["sales"] }],
    });
    expect(agent.call_transfer_config).toBeUndefined();
    expect(AgentConfigurationSchema.parse({ ...agentRecord, call_transfer_config: null }).call_transfer_config).toBeNull();
});

test("agent create accepts new fields, drops call transfer wiring and limits the name", () => {
    const created = CreateAgentConfigurationSchema.parse({
        modelId: "MDL_1",
        name: "James",
        instructionConfigurationId: "instr_1",
        supportLanguages: ["en-US"],
        enableAutomaticLanguageSwitch: false,
        disableMultiMode: true,
        call_transfer_config: [{ bridgeId: "b", destinationType: "AGENT" }],
    });
    expect(created).not.toHaveProperty("call_transfer_config");
    expect(created.isDefault).toBe(false);
    expect(created.defaultFunctionState).toBe("multi_mode");
    expect(created.assistantType).toBe("general");
    expect(CreateAgentConfigurationSchema.safeParse({ modelId: "m", name: "x".repeat(31), instructionConfigurationId: "i" }).success).toBe(false);
});

test("agent update applies no defaults and cannot change the assistant type", () => {
    const update = UpdateAgentConfigurationSchema.parse({ id: "agent_1", name: "Alex", assistantType: "web" });
    expect(update).toEqual({ id: "agent_1", name: "Alex" });
    expect(UpdateAgentConfigurationSchema.parse({ id: "agent_1", isDefault: true, supportLanguages: null }))
        .toEqual({ id: "agent_1", isDefault: true, supportLanguages: null });
});

test("instruction configuration parses hydrated knowledge sources and read-only fields", () => {
    const instruction = InstructionConfigurationSchema.parse(instructionRecord);
    expect(instruction.introductionMessage).toBeUndefined();
    expect(instruction.activeDeployments).toBe(2);
    expect(instruction.isSystemManaged).toBeNull();
    expect(instruction.knowledgeSources[0]?.createdAt).toBeNull();
    expect(instruction).not.toHaveProperty("translationKeys");
    expect(instruction).not.toHaveProperty("organizationId");
});

test("instruction create omits read-only fields and update keeps template flags fixed", () => {
    const created = CreateInstructionConfigurationSchema.parse({
        instructionName: "sales", role: "Sales", instructions: "Sell.", guardrails: "Be honest.",
        activeDeployments: 5, knowledgeSources: [], isSystemManaged: true,
    });
    expect(created).not.toHaveProperty("activeDeployments");
    expect(created).not.toHaveProperty("knowledgeSources");
    expect(created).not.toHaveProperty("isSystemManaged");
    expect(created.introductionMessage).toBeUndefined();

    const update = UpdateInstructionConfigurationSchema.parse({
        id: "instr_1", supportedServices: null, knowledgeSourceIds: null, isTemplate: true, isPrimary: true,
    });
    expect(update).toEqual({ id: "instr_1", supportedServices: null, knowledgeSourceIds: null });
});

test("knowledge source accepts a null creation time", () => {
    expect(KnowledgeSourceSchema.parse(knowledgeRecord).createdAt).toBeNull();
});

test.each(Object.entries(channelRecords))("deployment channel keeps the %s configuration of its own type", (_type, record) => {
    const channel = DeploymentChannelSchema.parse(record);
    expect(channel.deploymentType).toBe(record.deploymentType);
    expect(channel.configuration).toMatchObject(record.configuration);
    expect(channel).not.toHaveProperty("organizationId");
    expect(channel).not.toHaveProperty("version");
});

test("deployment channel exposes web-only fields and forwarding defaults", () => {
    const web = DeploymentChannelSchema.parse(channelRecords.web);
    expect(web.isSystemChannel).toBe(true);
    expect(web).toMatchObject({ allowedOrigins: channelRecords.web.allowedOrigins });
    const sms = DeploymentChannelSchema.parse(channelRecords.sms);
    expect(sms.configuration).toEqual({ phoneConfigurationId: "pc_1", hasForwardingEnabled: false });
    const mobile = DeploymentChannelSchema.parse(channelRecords.mobile);
    expect(mobile.configuration).toEqual({ packageName: "com.example.app", platform: "android" });
});

test("deployment channel rejects voice mode on non-WhatsApp social channels", () => {
    const record = {
        ...channelRecords.social,
        configuration: { socialMessagingConfigurationId: "smc_1", channelType: "TELEGRAM", channelMode: "voice" },
    };
    expect(DeploymentChannelSchema.safeParse(record).success).toBe(false);
});

test("deployment channel create validates each deployment type", () => {
    expect(CreateDeploymentChannelSchema.parse({
        deploymentType: "social-messaging",
        channelIdentifier: "@examplebot",
        configuration: { socialMessagingConfigurationId: "smc_1", channelType: "TELEGRAM" },
    }).recordingEnabled).toBe(true);
    expect(CreateDeploymentChannelSchema.safeParse({
        deploymentType: "email", channelIdentifier: "support@example.com", configuration: { emailConfigurationId: "ec_1" },
    }).success).toBe(true);
    expect(CreateDeploymentChannelSchema.safeParse({
        deploymentType: "web", channelIdentifier: "https://example.com",
        configuration: { widgetConfiguration: { position: "left", theme: "custom", customTheme: { primaryColor: "#fff" } } },
    }).success).toBe(true);

    const invalid = CreateDeploymentChannelSchema.safeParse({
        deploymentType: "calls", channelIdentifier: "+12125551234", configuration: {},
    });
    expect(invalid.success).toBe(false);
    expect(invalid.error?.issues[0]?.path).toEqual(["configuration", "phoneConfigurationId"]);

    expect(DeploymentChannelUpdateRequestSchema.parse({ id: "ch_1", isSystemChannel: true })).toEqual({ id: "ch_1" });
});

test("deployment configuration parses populated agent and instruction references", () => {
    const deployment = DeploymentConfigurationSchema.parse(deploymentRecord);
    expect(deployment.agent).toEqual(deploymentRecord.agent);
    expect(deployment.instruction).toEqual(deploymentRecord.instruction);
    expect(deployment.channel?.deploymentType).toBe("web");
    expect(deployment.provisioningType).toBeNull();
});

test("deployment configuration result exposes the new fields without internal ones", () => {
    const result = DeploymentConfigurationResultSchema.parse(deploymentRecord);
    expect(result).toMatchObject({
        locationId: "loc_1",
        widgetFaqs: ["faq_1", "faq_2"],
        supportDataCatalog: true,
        isSystemManaged: false,
        deploymentStatus: "paused",
        provisioningType: null,
    });
    expect(result).not.toHaveProperty("agent");
    expect(result).not.toHaveProperty("organizationId");
    const withoutProvisioning = DeploymentConfigurationResultSchema.parse({ ...deploymentRecord, provisioningType: undefined });
    expect(withoutProvisioning.provisioningType).toBeUndefined();
});

test("deployment configuration create and update requests", () => {
    const created = CreateDeploymentConfigurationSchema.parse({
        projectId: "proj_1", deploymentChannelId: "ch_1", agentConfigurationId: "agent_1",
        instructionConfigurationId: "instr_1", locationId: "loc_1", widgetFaqs: ["faq_1"], isSystemManaged: true,
    });
    expect(created).toMatchObject({ isActive: false, supportDataCatalog: false, locationId: "loc_1", widgetFaqs: ["faq_1"] });
    expect(created).not.toHaveProperty("isSystemManaged");

    const chain = CreateChainDeploymentConfigurationSchema.parse({
        projectId: "proj_1", deploymentChannelId: "ch_1", agentConfigurationId: "agent_1",
        instructionConfigurationId: "instr_1", provisioningConfigChainId: "chain_1", deploymentStatus: "pending",
    });
    expect(chain.provisioningType).toBe("chained");

    expect(UpdateDeploymentConfigurationSchema.parse({ id: "dep_1", supportDataCatalog: true }))
        .toEqual({ id: "dep_1", supportDataCatalog: true });
});

test("agent graph parses a fully hydrated upstream graph", () => {
    const graph = AgentGraphSchema.parse({
        agent: agentRecord,
        instruction: instructionRecord,
        knowledgeSources: [knowledgeRecord],
        deployments: [{ deployment: deploymentRecord, channel: channelRecords.web }],
    });
    expect(graph.deployments[0]?.deployment.agent?.name).toBe("Sarah");
    expect(graph.deployments[0]?.channel?.deploymentType).toBe("web");
    expect(graph.agent.call_transfer_config).toHaveLength(2);
});

test("phone configuration parses new provider and messaging fields", () => {
    const phone = PhoneConfigurationSchema.parse({
        id: "pc_1",
        ...audit,
        phoneNumber: "MYCOMPANY",
        providerPhoneNumberId: "PN_1",
        phoneRequestId: "REQ_1",
        friendlyName: null,
        providerType: "custom",
        providerAccountId: "AC_123",
        status: "CALL_ACTIVE",
        smsSendingEnabled: true,
        whatsappEnabled: true,
        useExternalConfiguration: true,
        voiceChannel: {
            id: "ch_call", organizationId: "org_1", deploymentType: "calls", channelIdentifier: "+12125551234",
            configuration: { phoneConfigurationId: "pc_1" },
            deployment: {
                id: "dep_1", projectId: "proj_1", organizationId: "org_1", deploymentChannelId: "ch_call",
                agentConfigurationId: "agent_1", instructionConfigurationId: "instr_1", deploymentStatus: "active",
                createdAt: 1700000000000,
            },
        },
        smsChannel: null,
    });
    expect(phone).toMatchObject({
        providerType: "custom",
        providerAccountId: "AC_123",
        smsSendingEnabled: true,
        whatsappEnabled: true,
        useExternalConfiguration: true,
        isUSSMSPermitted: false,
    });
    expect(phone.voiceChannel?.configuration).toEqual({ phoneConfigurationId: "pc_1", hasForwardingEnabled: false });
    expect(phone).not.toHaveProperty("organizationId");
    expect(UpdatePhoneConfigurationSchema.parse({ id: "pc_1", friendlyName: "Support", status: "ACTIVE" }))
        .toEqual({ id: "pc_1", friendlyName: "Support" });
});

test("phone number purchase parses upstream purchase records", () => {
    const purchase = PhoneNumberPurchaseSchema.parse({
        id: "pur_1",
        ...audit,
        friendlyName: "Main line",
        phoneNumber: "12345",
        requestTime: 1700000000000,
        providerType: "telnyx",
        countryCode: "GBR",
        amount: 2.5,
        monthlyPrice: 2.5,
        chargedCredits: null,
        phoneNumberInfo: { internal: true },
        status: "completed",
        numberType: "short-code",
        providerPhoneNumberId: null,
        transactionId: "tx_1",
    });
    expect(purchase).toMatchObject({ providerType: "telnyx", amount: 2.5, currency: "USD", chargedCredits: null, transactionId: "tx_1" });
    expect(purchase.phoneNumberInfo).toEqual({ internal: true });
    expect(PhoneNumberPurchaseSchema.safeParse({ ...purchase, chargedCredits: 0 }).success).toBe(true);
});

test("phone number info and pricing accept provider type and monthly price", () => {
    const info = BasePhoneNumberInfoSchema.parse({
        friendlyName: "(212) 555-1234", phoneNumber: "+12125551234", countryCode: "US",
        capabilities: { voice: true, SMS: true, MMS: false }, beta: false, numberType: "toll-free", providerType: "signal-wire",
        latitude: "40.7",
    });
    expect(info.providerType).toBe("signal-wire");
    const pricing = { number_type: "local", country: "United States", countryCode: "US", phoneNumberPrices: [], price: 1, priceUnit: "per month", providerType: "signal-wire" };
    expect(PhoneNumberPricingSchema.parse(pricing).currency).toBe("USD");
    expect(PhoneNumberPricingSchema.parse({ ...pricing, monthlyPrice: 1.5, providerType: "twilio" })).toMatchObject({ monthlyPrice: 1.5, providerType: "twilio" });
});

test("support model accepts every proprietor and drops internal registry fields", () => {
    for (const proprietor of ["Soniox", "Qwen", "Meta", "Custom Model", "Microsoft"]) {
        const model = WiilSupportModelSchema.parse({ ...supportModelRecord, proprietor });
        expect(model.proprietor).toBe(proprietor);
        expect(model).not.toHaveProperty("priority");
        expect(model).not.toHaveProperty("endpoint");
        expect(model).not.toHaveProperty("travnexSupported");
    }
});

test("provisioning chain parses custom voices and voice settings", () => {
    const chain = ProvisioningConfigChainSchema.parse({
        id: "chain_1",
        ...audit,
        chainName: "Voice",
        sttConfig: { modelId: "stt_1", defaultLanguage: "en-US" },
        agentConfigurationId: "agent_1",
        ttsConfig: { modelId: "tts_1", voiceId: "custom_voice_9", isCustomVoice: true, voiceSettings: { stability: 0.4 } },
    });
    expect(chain.ttsConfig).toEqual({
        modelId: "tts_1", voiceId: "custom_voice_9", isCustomVoice: true, defaultLanguage: "en-US", voiceSettings: { stability: 0.4 },
    });
    expect(chain).not.toHaveProperty("organizationId");
});

test("dynamic phone agent setup accepts the new voice and language fields", () => {
    const setup = DynamicPhoneAgentSchema.parse({
        assistantName: "Sarah",
        isCustomVoice: true,
        enableAutomaticLanguageSwitch: true,
        supportLanguages: ["en-US", "fr-FR"],
        textKnowledgeSource: { name: "FAQ", content: "x".repeat(1000), metadata: { tag: "faq" } },
        sttConfiguration: { providerType: "Deepgram", providerModelId: "nova-3" },
        ttsConfiguration: { providerType: "ElevenLabs", providerModelId: "eleven_v3", voiceId: "v1", voiceSettings: { stability: 0.5 } },
    });
    expect(setup).toMatchObject({ isCustomVoice: true, enableAutomaticLanguageSwitch: true, supportLanguages: ["en-US", "fr-FR"] });
    expect(setup.textKnowledgeSource).toEqual({ name: "FAQ", content: "x".repeat(1000) });
    expect(setup.ttsConfiguration).toMatchObject({ languageId: "en", isCustomVoice: false, voiceSettings: { stability: 0.5 } });
    expect(DynamicPhoneAgentSchema.safeParse({ assistantName: "x".repeat(31) }).success).toBe(false);
    expect(DynamicPhoneAgentSchema.safeParse({
        assistantName: "Sarah", sttConfiguration: { providerType: "Deepgram", providerModelId: "nova-3" },
    }).success).toBe(false);
    expect(DynamicPhoneAgentSchema.safeParse({ assistantName: "Sarah", textKnowledgeSource: { content: "short" } }).success).toBe(false);
});

test("dynamic agent updates leave omitted nested voice settings untouched", () => {
    const phoneUpdate = UpdateDynamicPhoneAgentSchema.parse({
        id: "agent_1",
        phoneConfigurationId: "pc_2",
        ttsConfiguration: { providerType: "ElevenLabs", providerModelId: "eleven_v3", voiceId: "v2" },
    });
    expect(phoneUpdate).toEqual({
        id: "agent_1",
        ttsConfiguration: { providerType: "ElevenLabs", providerModelId: "eleven_v3", voiceId: "v2" },
    });
    const webUpdate = UpdateDynamicWebAgentSchema.parse({
        id: "agent_1",
        sttConfiguration: { providerType: "Deepgram", providerModelId: "nova-3" },
    });
    expect(webUpdate).toEqual({ id: "agent_1", sttConfiguration: { providerType: "Deepgram", providerModelId: "nova-3" } });
});

test("dynamic web agent setup and results", () => {
    const setup = DynamicWebAgentSchema.parse({ assistantName: "Ava", websiteUrl: "https://example.com", widgetConfiguration: { primaryColor: "#000" } });
    expect(setup.communicationType).toBe("unified");
    expect(setup.isCustomVoice).toBe(false);

    const pending = {
        id: "setup_1", ...audit, createdAt: 1700000000000,
        processingState: { status: "pending", progressPercentage: 0, message: "Initializing" },
        metadata: { assistantName: "Ava" },
    };
    expect(DynamicWebAgentSetupResultSchema.parse({ ...pending, integrationSnippets: [] }).integrationSnippets).toEqual([]);
    expect(DynamicPhoneAgentSetupResultSchema.parse({ ...pending, phoneNumber: "+12125551234" }).phoneNumber).toBe("+12125551234");
});
