import { z } from "zod";
/**
 * @fileoverview Read-only agent graph composite view.
 * @module service-configuration/agent-graph
 *
 * Fully hydrated graph of an agent and all its related entities, intended for
 * API responses, management UIs, and graph-aware operations. Read-only by design
 * — no Create/Update variants.
 */
/**
 * A single deployment node within the agent graph, pairing a deployment
 * configuration with its resolved channel.
 */
export declare const AgentDeploymentNodeSchema: z.ZodObject<{
    deployment: z.ZodObject<{
        id: z.ZodString;
        createdAt: z.ZodOptional<z.ZodNumber>;
        updatedAt: z.ZodOptional<z.ZodNumber>;
        projectId: z.ZodString;
        locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        deploymentChannelId: z.ZodString;
        deploymentName: z.ZodOptional<z.ZodString>;
        agentConfigurationId: z.ZodString;
        instructionConfigurationId: z.ZodString;
        deploymentStatus: z.ZodEnum<typeof import("..").DeploymentStatus>;
        provisioningType: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof import("..").DeploymentProvisioningType>>>;
        provisioningConfigChainId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        isActive: z.ZodDefault<z.ZodBoolean>;
        widgetFaqs: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
        supportDataCatalog: z.ZodDefault<z.ZodBoolean>;
        isSystemManaged: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        channel: z.ZodNullable<z.ZodOptional<z.ZodIntersection<z.ZodObject<{
            id: z.ZodString;
            createdAt: z.ZodOptional<z.ZodNumber>;
            updatedAt: z.ZodOptional<z.ZodNumber>;
            deploymentType: z.ZodEnum<typeof import("..").DeploymentType>;
            channelName: z.ZodOptional<z.ZodString>;
            recordingEnabled: z.ZodDefault<z.ZodBoolean>;
            isSystemChannel: z.ZodDefault<z.ZodBoolean>;
            channelIdentifier: z.ZodString;
        }, z.core.$strip>, z.ZodDiscriminatedUnion<[z.ZodObject<{
            deploymentType: z.ZodLiteral<import("..").DeploymentType.CALLS>;
            channelIdentifier: z.ZodString;
            configuration: z.ZodObject<{
                phoneConfigurationId: z.ZodString;
                hasForwardingEnabled: z.ZodDefault<z.ZodBoolean>;
                forwardingPhoneNumber: z.ZodNullable<z.ZodOptional<z.ZodString>>;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            deploymentType: z.ZodLiteral<import("..").DeploymentType.SMS>;
            channelIdentifier: z.ZodString;
            configuration: z.ZodObject<{
                phoneConfigurationId: z.ZodString;
                hasForwardingEnabled: z.ZodDefault<z.ZodBoolean>;
                forwardingPhoneNumber: z.ZodNullable<z.ZodOptional<z.ZodString>>;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            deploymentType: z.ZodLiteral<import("..").DeploymentType.WEB>;
            channelIdentifier: z.ZodString;
            allowedOrigins: z.ZodOptional<z.ZodArray<z.ZodString>>;
            configuration: z.ZodObject<{
                communicationType: z.ZodDefault<z.ZodEnum<typeof import("..").OttCommunicationType>>;
                customCssUrl: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodURL>>>;
                widgetConfiguration: z.ZodOptional<z.ZodObject<{
                    position: z.ZodDefault<z.ZodEnum<{
                        left: "left";
                        right: "right";
                    }>>;
                    theme: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                        custom: "custom";
                        light: "light";
                        dark: "dark";
                    }>>>;
                    customTheme: z.ZodDefault<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>>;
                }, z.core.$strip>>;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            deploymentType: z.ZodLiteral<import("..").DeploymentType.MOBILE>;
            channelIdentifier: z.ZodString;
            configuration: z.ZodObject<{
                packageName: z.ZodDefault<z.ZodString>;
                platform: z.ZodDefault<z.ZodEnum<typeof import("..").MobilePlatform>>;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            deploymentType: z.ZodLiteral<import("..").DeploymentType.SOCIAL_MESSAGING>;
            channelIdentifier: z.ZodString;
            configuration: z.ZodObject<{
                socialMessagingConfigurationId: z.ZodString;
                channelType: z.ZodEnum<typeof import("./interaction-channels.schema").SocialChannelType>;
                channelMode: z.ZodDefault<z.ZodEnum<typeof import("./interaction-channels.schema").SocialMessagingChannelMode>>;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            deploymentType: z.ZodLiteral<import("..").DeploymentType.EMAIL>;
            channelIdentifier: z.ZodEmail;
            configuration: z.ZodObject<{
                emailConfigurationId: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>], "deploymentType">>>>;
        project: z.ZodNullable<z.ZodOptional<z.ZodObject<{
            id: z.ZodString;
            createdAt: z.ZodOptional<z.ZodNumber>;
            updatedAt: z.ZodOptional<z.ZodNumber>;
            name: z.ZodString;
            regionId: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodString>;
            compliance: z.ZodOptional<z.ZodArray<z.ZodString>>;
            isDefault: z.ZodDefault<z.ZodBoolean>;
            serviceStatus: z.ZodDefault<z.ZodEnum<typeof import("..").ServiceStatus>>;
            metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        }, z.core.$strip>>>;
        agent: z.ZodNullable<z.ZodOptional<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
            modelId: z.ZodString;
            textProcessingModelId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            defaultFunctionState: z.ZodEnum<typeof import("..").LLMType>;
            createdAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            instructionConfigurationId: z.ZodString;
        }, z.core.$strip>>>;
        instruction: z.ZodNullable<z.ZodOptional<z.ZodObject<{
            id: z.ZodString;
            instructionName: z.ZodString;
            role: z.ZodString;
        }, z.core.$strip>>>;
    }, z.core.$strip>;
    channel: z.ZodOptional<z.ZodNullable<z.ZodIntersection<z.ZodObject<{
        id: z.ZodString;
        createdAt: z.ZodOptional<z.ZodNumber>;
        updatedAt: z.ZodOptional<z.ZodNumber>;
        deploymentType: z.ZodEnum<typeof import("..").DeploymentType>;
        channelName: z.ZodOptional<z.ZodString>;
        recordingEnabled: z.ZodDefault<z.ZodBoolean>;
        isSystemChannel: z.ZodDefault<z.ZodBoolean>;
        channelIdentifier: z.ZodString;
    }, z.core.$strip>, z.ZodDiscriminatedUnion<[z.ZodObject<{
        deploymentType: z.ZodLiteral<import("..").DeploymentType.CALLS>;
        channelIdentifier: z.ZodString;
        configuration: z.ZodObject<{
            phoneConfigurationId: z.ZodString;
            hasForwardingEnabled: z.ZodDefault<z.ZodBoolean>;
            forwardingPhoneNumber: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        deploymentType: z.ZodLiteral<import("..").DeploymentType.SMS>;
        channelIdentifier: z.ZodString;
        configuration: z.ZodObject<{
            phoneConfigurationId: z.ZodString;
            hasForwardingEnabled: z.ZodDefault<z.ZodBoolean>;
            forwardingPhoneNumber: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        deploymentType: z.ZodLiteral<import("..").DeploymentType.WEB>;
        channelIdentifier: z.ZodString;
        allowedOrigins: z.ZodOptional<z.ZodArray<z.ZodString>>;
        configuration: z.ZodObject<{
            communicationType: z.ZodDefault<z.ZodEnum<typeof import("..").OttCommunicationType>>;
            customCssUrl: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodURL>>>;
            widgetConfiguration: z.ZodOptional<z.ZodObject<{
                position: z.ZodDefault<z.ZodEnum<{
                    left: "left";
                    right: "right";
                }>>;
                theme: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                    custom: "custom";
                    light: "light";
                    dark: "dark";
                }>>>;
                customTheme: z.ZodDefault<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>>;
            }, z.core.$strip>>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        deploymentType: z.ZodLiteral<import("..").DeploymentType.MOBILE>;
        channelIdentifier: z.ZodString;
        configuration: z.ZodObject<{
            packageName: z.ZodDefault<z.ZodString>;
            platform: z.ZodDefault<z.ZodEnum<typeof import("..").MobilePlatform>>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        deploymentType: z.ZodLiteral<import("..").DeploymentType.SOCIAL_MESSAGING>;
        channelIdentifier: z.ZodString;
        configuration: z.ZodObject<{
            socialMessagingConfigurationId: z.ZodString;
            channelType: z.ZodEnum<typeof import("./interaction-channels.schema").SocialChannelType>;
            channelMode: z.ZodDefault<z.ZodEnum<typeof import("./interaction-channels.schema").SocialMessagingChannelMode>>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        deploymentType: z.ZodLiteral<import("..").DeploymentType.EMAIL>;
        channelIdentifier: z.ZodEmail;
        configuration: z.ZodObject<{
            emailConfigurationId: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>], "deploymentType">>>>;
}, z.core.$strip>;
/**
 * Full read-only agent graph.
 *
 * Root: AgentConfiguration
 *   ├── instruction: InstructionConfiguration
 *   │     └── knowledgeSources: KnowledgeSource[]
 *   └── deployments: AgentDeploymentNode[]
 *         └── channel: DeploymentChannel
 */
export declare const AgentGraphSchema: z.ZodObject<{
    agent: z.ZodObject<{
        id: z.ZodString;
        createdAt: z.ZodOptional<z.ZodNumber>;
        updatedAt: z.ZodOptional<z.ZodNumber>;
        modelId: z.ZodString;
        name: z.ZodString;
        defaultFunctionState: z.ZodDefault<z.ZodEnum<typeof import("..").LLMType>>;
        usesWiilSupportModel: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
        requiredModelConfig: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        isDefault: z.ZodDefault<z.ZodBoolean>;
        useCustomModel: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
        textProcessingModelId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        instructionConfigurationId: z.ZodString;
        assistantType: z.ZodDefault<z.ZodEnum<typeof import("..").AssistantType>>;
        disableMultiMode: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        enableAutomaticLanguageSwitch: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        supportLanguages: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
        call_transfer_config: z.ZodCatch<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            bridgeId: z.ZodString;
            destinationType: z.ZodEnum<typeof import("./call-transfer-config.schema").HandoverDestinationType>;
        }, z.core.$strip>>>>>;
        metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        model: z.ZodOptional<z.ZodObject<{
            modelId: z.ZodString;
            proprietor: z.ZodEnum<typeof import("..").SupportedProprietor>;
            name: z.ZodString;
            provider_model_id: z.ZodString;
            description: z.ZodString;
            type: z.ZodEnum<typeof import("..").LLMType>;
            discontinued: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
            supportedVoices: z.ZodNullable<z.ZodOptional<z.ZodArray<z.ZodObject<{
                voiceId: z.ZodString;
                name: z.ZodString;
                description: z.ZodString;
                gender: z.ZodEnum<{
                    female: "female";
                    male: "male";
                    neutral: "neutral";
                }>;
                language: z.ZodNullable<z.ZodOptional<z.ZodString>>;
                isDefault: z.ZodDefault<z.ZodBoolean>;
            }, z.core.$strip>>>>;
            supportLanguages: z.ZodNullable<z.ZodOptional<z.ZodArray<z.ZodObject<{
                languageId: z.ZodString;
                name: z.ZodString;
                code: z.ZodString;
                isDefault: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
                isExperimental: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
            }, z.core.$strip>>>>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    instruction: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        id: z.ZodString;
        createdAt: z.ZodOptional<z.ZodNumber>;
        updatedAt: z.ZodOptional<z.ZodNumber>;
        instructionName: z.ZodString;
        role: z.ZodString;
        introductionMessage: z.ZodOptional<z.ZodString>;
        instructions: z.ZodString;
        guardrails: z.ZodString;
        requiredSkills: z.ZodOptional<z.ZodArray<z.ZodString>>;
        validationRules: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        serviceId: z.ZodOptional<z.ZodString>;
        supportedServices: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("..").BusinessSupportServices>>>>;
        tools: z.ZodOptional<z.ZodArray<z.ZodString>>;
        isTemplate: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
        isPrimary: z.ZodDefault<z.ZodBoolean>;
        metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        knowledgeSourceIds: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodString>>>;
        knowledgeSources: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            updatedAt: z.ZodOptional<z.ZodNumber>;
            name: z.ZodString;
            sourceType: z.ZodEnum<typeof import("..").KnowledgeTypes>;
            request_success: z.ZodBoolean;
            processingStatus: z.ZodDefault<z.ZodEnum<typeof import("..").KnowledgeBaseProcessingStatus>>;
            content: z.ZodNullable<z.ZodOptional<z.ZodString>>;
            prepped_content: z.ZodNullable<z.ZodOptional<z.ZodString>>;
            content_path: z.ZodNullable<z.ZodOptional<z.ZodString>>;
            prepped_content_path: z.ZodNullable<z.ZodOptional<z.ZodString>>;
            original_content_url: z.ZodNullable<z.ZodOptional<z.ZodString>>;
            stored_content_url: z.ZodNullable<z.ZodOptional<z.ZodString>>;
            prepped_content_url: z.ZodNullable<z.ZodOptional<z.ZodString>>;
            content_size: z.ZodOptional<z.ZodNumber>;
            prepped_content_size: z.ZodOptional<z.ZodNumber>;
            storage_tier: z.ZodDefault<z.ZodEnum<typeof import("..").StorageTier>>;
            createdAt: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
            last_accessed: z.ZodOptional<z.ZodNumber>;
            access_count: z.ZodDefault<z.ZodNumber>;
            is_compressed: z.ZodDefault<z.ZodBoolean>;
            compression_ratio: z.ZodOptional<z.ZodNumber>;
            metadata: z.ZodDefault<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>>;
            original_content_type: z.ZodNullable<z.ZodOptional<z.ZodString>>;
            content_hash: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        }, z.core.$strip>>>>;
        activeDeployments: z.ZodDefault<z.ZodNumber>;
        isSystemManaged: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    }, z.core.$strip>>>;
    knowledgeSources: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        updatedAt: z.ZodOptional<z.ZodNumber>;
        name: z.ZodString;
        sourceType: z.ZodEnum<typeof import("..").KnowledgeTypes>;
        request_success: z.ZodBoolean;
        processingStatus: z.ZodDefault<z.ZodEnum<typeof import("..").KnowledgeBaseProcessingStatus>>;
        content: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        prepped_content: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        content_path: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        prepped_content_path: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        original_content_url: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        stored_content_url: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        prepped_content_url: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        content_size: z.ZodOptional<z.ZodNumber>;
        prepped_content_size: z.ZodOptional<z.ZodNumber>;
        storage_tier: z.ZodDefault<z.ZodEnum<typeof import("..").StorageTier>>;
        createdAt: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
        last_accessed: z.ZodOptional<z.ZodNumber>;
        access_count: z.ZodDefault<z.ZodNumber>;
        is_compressed: z.ZodDefault<z.ZodBoolean>;
        compression_ratio: z.ZodOptional<z.ZodNumber>;
        metadata: z.ZodDefault<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>>;
        original_content_type: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        content_hash: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    }, z.core.$strip>>>;
    deployments: z.ZodDefault<z.ZodArray<z.ZodObject<{
        deployment: z.ZodObject<{
            id: z.ZodString;
            createdAt: z.ZodOptional<z.ZodNumber>;
            updatedAt: z.ZodOptional<z.ZodNumber>;
            projectId: z.ZodString;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            deploymentChannelId: z.ZodString;
            deploymentName: z.ZodOptional<z.ZodString>;
            agentConfigurationId: z.ZodString;
            instructionConfigurationId: z.ZodString;
            deploymentStatus: z.ZodEnum<typeof import("..").DeploymentStatus>;
            provisioningType: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof import("..").DeploymentProvisioningType>>>;
            provisioningConfigChainId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
            isActive: z.ZodDefault<z.ZodBoolean>;
            widgetFaqs: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
            supportDataCatalog: z.ZodDefault<z.ZodBoolean>;
            isSystemManaged: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            channel: z.ZodNullable<z.ZodOptional<z.ZodIntersection<z.ZodObject<{
                id: z.ZodString;
                createdAt: z.ZodOptional<z.ZodNumber>;
                updatedAt: z.ZodOptional<z.ZodNumber>;
                deploymentType: z.ZodEnum<typeof import("..").DeploymentType>;
                channelName: z.ZodOptional<z.ZodString>;
                recordingEnabled: z.ZodDefault<z.ZodBoolean>;
                isSystemChannel: z.ZodDefault<z.ZodBoolean>;
                channelIdentifier: z.ZodString;
            }, z.core.$strip>, z.ZodDiscriminatedUnion<[z.ZodObject<{
                deploymentType: z.ZodLiteral<import("..").DeploymentType.CALLS>;
                channelIdentifier: z.ZodString;
                configuration: z.ZodObject<{
                    phoneConfigurationId: z.ZodString;
                    hasForwardingEnabled: z.ZodDefault<z.ZodBoolean>;
                    forwardingPhoneNumber: z.ZodNullable<z.ZodOptional<z.ZodString>>;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodObject<{
                deploymentType: z.ZodLiteral<import("..").DeploymentType.SMS>;
                channelIdentifier: z.ZodString;
                configuration: z.ZodObject<{
                    phoneConfigurationId: z.ZodString;
                    hasForwardingEnabled: z.ZodDefault<z.ZodBoolean>;
                    forwardingPhoneNumber: z.ZodNullable<z.ZodOptional<z.ZodString>>;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodObject<{
                deploymentType: z.ZodLiteral<import("..").DeploymentType.WEB>;
                channelIdentifier: z.ZodString;
                allowedOrigins: z.ZodOptional<z.ZodArray<z.ZodString>>;
                configuration: z.ZodObject<{
                    communicationType: z.ZodDefault<z.ZodEnum<typeof import("..").OttCommunicationType>>;
                    customCssUrl: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodURL>>>;
                    widgetConfiguration: z.ZodOptional<z.ZodObject<{
                        position: z.ZodDefault<z.ZodEnum<{
                            left: "left";
                            right: "right";
                        }>>;
                        theme: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                            custom: "custom";
                            light: "light";
                            dark: "dark";
                        }>>>;
                        customTheme: z.ZodDefault<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodObject<{
                deploymentType: z.ZodLiteral<import("..").DeploymentType.MOBILE>;
                channelIdentifier: z.ZodString;
                configuration: z.ZodObject<{
                    packageName: z.ZodDefault<z.ZodString>;
                    platform: z.ZodDefault<z.ZodEnum<typeof import("..").MobilePlatform>>;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodObject<{
                deploymentType: z.ZodLiteral<import("..").DeploymentType.SOCIAL_MESSAGING>;
                channelIdentifier: z.ZodString;
                configuration: z.ZodObject<{
                    socialMessagingConfigurationId: z.ZodString;
                    channelType: z.ZodEnum<typeof import("./interaction-channels.schema").SocialChannelType>;
                    channelMode: z.ZodDefault<z.ZodEnum<typeof import("./interaction-channels.schema").SocialMessagingChannelMode>>;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodObject<{
                deploymentType: z.ZodLiteral<import("..").DeploymentType.EMAIL>;
                channelIdentifier: z.ZodEmail;
                configuration: z.ZodObject<{
                    emailConfigurationId: z.ZodString;
                }, z.core.$strip>;
            }, z.core.$strip>], "deploymentType">>>>;
            project: z.ZodNullable<z.ZodOptional<z.ZodObject<{
                id: z.ZodString;
                createdAt: z.ZodOptional<z.ZodNumber>;
                updatedAt: z.ZodOptional<z.ZodNumber>;
                name: z.ZodString;
                regionId: z.ZodOptional<z.ZodString>;
                description: z.ZodOptional<z.ZodString>;
                compliance: z.ZodOptional<z.ZodArray<z.ZodString>>;
                isDefault: z.ZodDefault<z.ZodBoolean>;
                serviceStatus: z.ZodDefault<z.ZodEnum<typeof import("..").ServiceStatus>>;
                metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
            }, z.core.$strip>>>;
            agent: z.ZodNullable<z.ZodOptional<z.ZodObject<{
                id: z.ZodString;
                name: z.ZodString;
                modelId: z.ZodString;
                textProcessingModelId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                defaultFunctionState: z.ZodEnum<typeof import("..").LLMType>;
                createdAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                instructionConfigurationId: z.ZodString;
            }, z.core.$strip>>>;
            instruction: z.ZodNullable<z.ZodOptional<z.ZodObject<{
                id: z.ZodString;
                instructionName: z.ZodString;
                role: z.ZodString;
            }, z.core.$strip>>>;
        }, z.core.$strip>;
        channel: z.ZodOptional<z.ZodNullable<z.ZodIntersection<z.ZodObject<{
            id: z.ZodString;
            createdAt: z.ZodOptional<z.ZodNumber>;
            updatedAt: z.ZodOptional<z.ZodNumber>;
            deploymentType: z.ZodEnum<typeof import("..").DeploymentType>;
            channelName: z.ZodOptional<z.ZodString>;
            recordingEnabled: z.ZodDefault<z.ZodBoolean>;
            isSystemChannel: z.ZodDefault<z.ZodBoolean>;
            channelIdentifier: z.ZodString;
        }, z.core.$strip>, z.ZodDiscriminatedUnion<[z.ZodObject<{
            deploymentType: z.ZodLiteral<import("..").DeploymentType.CALLS>;
            channelIdentifier: z.ZodString;
            configuration: z.ZodObject<{
                phoneConfigurationId: z.ZodString;
                hasForwardingEnabled: z.ZodDefault<z.ZodBoolean>;
                forwardingPhoneNumber: z.ZodNullable<z.ZodOptional<z.ZodString>>;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            deploymentType: z.ZodLiteral<import("..").DeploymentType.SMS>;
            channelIdentifier: z.ZodString;
            configuration: z.ZodObject<{
                phoneConfigurationId: z.ZodString;
                hasForwardingEnabled: z.ZodDefault<z.ZodBoolean>;
                forwardingPhoneNumber: z.ZodNullable<z.ZodOptional<z.ZodString>>;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            deploymentType: z.ZodLiteral<import("..").DeploymentType.WEB>;
            channelIdentifier: z.ZodString;
            allowedOrigins: z.ZodOptional<z.ZodArray<z.ZodString>>;
            configuration: z.ZodObject<{
                communicationType: z.ZodDefault<z.ZodEnum<typeof import("..").OttCommunicationType>>;
                customCssUrl: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodURL>>>;
                widgetConfiguration: z.ZodOptional<z.ZodObject<{
                    position: z.ZodDefault<z.ZodEnum<{
                        left: "left";
                        right: "right";
                    }>>;
                    theme: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                        custom: "custom";
                        light: "light";
                        dark: "dark";
                    }>>>;
                    customTheme: z.ZodDefault<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>>;
                }, z.core.$strip>>;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            deploymentType: z.ZodLiteral<import("..").DeploymentType.MOBILE>;
            channelIdentifier: z.ZodString;
            configuration: z.ZodObject<{
                packageName: z.ZodDefault<z.ZodString>;
                platform: z.ZodDefault<z.ZodEnum<typeof import("..").MobilePlatform>>;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            deploymentType: z.ZodLiteral<import("..").DeploymentType.SOCIAL_MESSAGING>;
            channelIdentifier: z.ZodString;
            configuration: z.ZodObject<{
                socialMessagingConfigurationId: z.ZodString;
                channelType: z.ZodEnum<typeof import("./interaction-channels.schema").SocialChannelType>;
                channelMode: z.ZodDefault<z.ZodEnum<typeof import("./interaction-channels.schema").SocialMessagingChannelMode>>;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            deploymentType: z.ZodLiteral<import("..").DeploymentType.EMAIL>;
            channelIdentifier: z.ZodEmail;
            configuration: z.ZodObject<{
                emailConfigurationId: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>], "deploymentType">>>>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
export type AgentDeploymentNode = z.infer<typeof AgentDeploymentNodeSchema>;
export type AgentGraph = z.infer<typeof AgentGraphSchema>;
