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
        deploymentChannelId: z.ZodString;
        deploymentName: z.ZodOptional<z.ZodString>;
        agentConfigurationId: z.ZodString;
        instructionConfigurationId: z.ZodString;
        deploymentStatus: z.ZodEnum<typeof import("..").DeploymentStatus>;
        provisioningType: z.ZodDefault<z.ZodEnum<typeof import("..").DeploymentProvisioningType>>;
        provisioningConfigChainId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        isActive: z.ZodDefault<z.ZodBoolean>;
        channel: z.ZodNullable<z.ZodOptional<z.ZodObject<{
            id: z.ZodString;
            createdAt: z.ZodOptional<z.ZodNumber>;
            updatedAt: z.ZodOptional<z.ZodNumber>;
            deploymentType: z.ZodEnum<typeof import("..").DeploymentType>;
            channelName: z.ZodOptional<z.ZodString>;
            recordingEnabled: z.ZodDefault<z.ZodBoolean>;
            channelIdentifier: z.ZodString;
            configuration: z.ZodUnion<readonly [z.ZodObject<{
                phoneConfigurationId: z.ZodString;
            }, z.core.$strip>, z.ZodObject<{
                communicationType: z.ZodDefault<z.ZodEnum<typeof import("..").OttCommunicationType>>;
                widgetConfiguration: z.ZodOptional<z.ZodObject<{
                    position: z.ZodDefault<z.ZodEnum<{
                        left: "left";
                        right: "right";
                    }>>;
                    customTheme: z.ZodDefault<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>>;
                }, z.core.$strip>>;
            }, z.core.$strip>, z.ZodObject<{
                packageName: z.ZodDefault<z.ZodString>;
                platform: z.ZodDefault<z.ZodEnum<typeof import("..").MobilePlatform>>;
            }, z.core.$strip>]>;
        }, z.core.$strip>>>;
        project: z.ZodNullable<z.ZodOptional<z.ZodObject<{
            id: z.ZodString;
            createdAt: z.ZodOptional<z.ZodNumber>;
            updatedAt: z.ZodOptional<z.ZodNumber>;
            name: z.ZodString;
            regionId: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodString>;
            compliance: z.ZodOptional<z.ZodArray<z.ZodString>>;
            isDefault: z.ZodBoolean;
            serviceStatus: z.ZodDefault<z.ZodEnum<typeof import("..").ServiceStatus>>;
            metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        }, z.core.$strip>>>;
        agent: z.ZodNullable<z.ZodOptional<z.ZodObject<{
            id: z.ZodString;
            createdAt: z.ZodOptional<z.ZodNumber>;
            updatedAt: z.ZodOptional<z.ZodNumber>;
            modelId: z.ZodString;
            name: z.ZodString;
            defaultFunctionState: z.ZodDefault<z.ZodEnum<typeof import("..").LLMType>>;
            usesWiilSupportModel: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
            requiredModelConfig: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
            useCustomModel: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
            textProcessingModelId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            instructionConfigurationId: z.ZodString;
            assistantType: z.ZodDefault<z.ZodEnum<typeof import("..").AssistantType>>;
            call_transfer_config: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodObject<{
                transfer_number: z.ZodString;
                transfer_type: z.ZodDefault<z.ZodEnum<{
                    blind: "blind";
                    warm: "warm";
                }>>;
                transfer_conditions: z.ZodArray<z.ZodString>;
            }, z.core.$strip>>>>;
            metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
            model: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                modelId: z.ZodString;
                proprietor: z.ZodEnum<typeof import("..").SupportedProprietor>;
                name: z.ZodString;
                provider_model_id: z.ZodOptional<z.ZodString>;
                description: z.ZodString;
                type: z.ZodEnum<typeof import("..").LLMType>;
                discontinued: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
                supportedVoices: z.ZodNullable<z.ZodOptional<z.ZodArray<z.ZodObject<{
                    voiceId: z.ZodString;
                    name: z.ZodString;
                    description: z.ZodString;
                    gender: z.ZodEnum<{
                        neutral: "neutral";
                        male: "male";
                        female: "female";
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
            }, z.core.$strip>>>;
        }, z.core.$strip>>>;
        instruction: z.ZodNullable<z.ZodOptional<z.ZodObject<{
            id: z.ZodString;
            createdAt: z.ZodOptional<z.ZodNumber>;
            updatedAt: z.ZodOptional<z.ZodNumber>;
            instructionName: z.ZodString;
            role: z.ZodString;
            introductionMessage: z.ZodString;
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
        }, z.core.$strip>>>;
    }, z.core.$strip>;
    channel: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        id: z.ZodString;
        createdAt: z.ZodOptional<z.ZodNumber>;
        updatedAt: z.ZodOptional<z.ZodNumber>;
        deploymentType: z.ZodEnum<typeof import("..").DeploymentType>;
        channelName: z.ZodOptional<z.ZodString>;
        recordingEnabled: z.ZodDefault<z.ZodBoolean>;
        channelIdentifier: z.ZodString;
        configuration: z.ZodUnion<readonly [z.ZodObject<{
            phoneConfigurationId: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            communicationType: z.ZodDefault<z.ZodEnum<typeof import("..").OttCommunicationType>>;
            widgetConfiguration: z.ZodOptional<z.ZodObject<{
                position: z.ZodDefault<z.ZodEnum<{
                    left: "left";
                    right: "right";
                }>>;
                customTheme: z.ZodDefault<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>>;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            packageName: z.ZodDefault<z.ZodString>;
            platform: z.ZodDefault<z.ZodEnum<typeof import("..").MobilePlatform>>;
        }, z.core.$strip>]>;
    }, z.core.$strip>>>;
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
        useCustomModel: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
        textProcessingModelId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        instructionConfigurationId: z.ZodString;
        assistantType: z.ZodDefault<z.ZodEnum<typeof import("..").AssistantType>>;
        call_transfer_config: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodObject<{
            transfer_number: z.ZodString;
            transfer_type: z.ZodDefault<z.ZodEnum<{
                blind: "blind";
                warm: "warm";
            }>>;
            transfer_conditions: z.ZodArray<z.ZodString>;
        }, z.core.$strip>>>>;
        metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        model: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            modelId: z.ZodString;
            proprietor: z.ZodEnum<typeof import("..").SupportedProprietor>;
            name: z.ZodString;
            provider_model_id: z.ZodOptional<z.ZodString>;
            description: z.ZodString;
            type: z.ZodEnum<typeof import("..").LLMType>;
            discontinued: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
            supportedVoices: z.ZodNullable<z.ZodOptional<z.ZodArray<z.ZodObject<{
                voiceId: z.ZodString;
                name: z.ZodString;
                description: z.ZodString;
                gender: z.ZodEnum<{
                    neutral: "neutral";
                    male: "male";
                    female: "female";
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
        }, z.core.$strip>>>;
    }, z.core.$strip>;
    instruction: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        id: z.ZodString;
        createdAt: z.ZodOptional<z.ZodNumber>;
        updatedAt: z.ZodOptional<z.ZodNumber>;
        instructionName: z.ZodString;
        role: z.ZodString;
        introductionMessage: z.ZodString;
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
    }, z.core.$strip>>>;
    knowledgeSources: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        createdAt: z.ZodOptional<z.ZodNumber>;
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
            deploymentChannelId: z.ZodString;
            deploymentName: z.ZodOptional<z.ZodString>;
            agentConfigurationId: z.ZodString;
            instructionConfigurationId: z.ZodString;
            deploymentStatus: z.ZodEnum<typeof import("..").DeploymentStatus>;
            provisioningType: z.ZodDefault<z.ZodEnum<typeof import("..").DeploymentProvisioningType>>;
            provisioningConfigChainId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
            isActive: z.ZodDefault<z.ZodBoolean>;
            channel: z.ZodNullable<z.ZodOptional<z.ZodObject<{
                id: z.ZodString;
                createdAt: z.ZodOptional<z.ZodNumber>;
                updatedAt: z.ZodOptional<z.ZodNumber>;
                deploymentType: z.ZodEnum<typeof import("..").DeploymentType>;
                channelName: z.ZodOptional<z.ZodString>;
                recordingEnabled: z.ZodDefault<z.ZodBoolean>;
                channelIdentifier: z.ZodString;
                configuration: z.ZodUnion<readonly [z.ZodObject<{
                    phoneConfigurationId: z.ZodString;
                }, z.core.$strip>, z.ZodObject<{
                    communicationType: z.ZodDefault<z.ZodEnum<typeof import("..").OttCommunicationType>>;
                    widgetConfiguration: z.ZodOptional<z.ZodObject<{
                        position: z.ZodDefault<z.ZodEnum<{
                            left: "left";
                            right: "right";
                        }>>;
                        customTheme: z.ZodDefault<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>, z.ZodObject<{
                    packageName: z.ZodDefault<z.ZodString>;
                    platform: z.ZodDefault<z.ZodEnum<typeof import("..").MobilePlatform>>;
                }, z.core.$strip>]>;
            }, z.core.$strip>>>;
            project: z.ZodNullable<z.ZodOptional<z.ZodObject<{
                id: z.ZodString;
                createdAt: z.ZodOptional<z.ZodNumber>;
                updatedAt: z.ZodOptional<z.ZodNumber>;
                name: z.ZodString;
                regionId: z.ZodOptional<z.ZodString>;
                description: z.ZodOptional<z.ZodString>;
                compliance: z.ZodOptional<z.ZodArray<z.ZodString>>;
                isDefault: z.ZodBoolean;
                serviceStatus: z.ZodDefault<z.ZodEnum<typeof import("..").ServiceStatus>>;
                metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
            }, z.core.$strip>>>;
            agent: z.ZodNullable<z.ZodOptional<z.ZodObject<{
                id: z.ZodString;
                createdAt: z.ZodOptional<z.ZodNumber>;
                updatedAt: z.ZodOptional<z.ZodNumber>;
                modelId: z.ZodString;
                name: z.ZodString;
                defaultFunctionState: z.ZodDefault<z.ZodEnum<typeof import("..").LLMType>>;
                usesWiilSupportModel: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
                requiredModelConfig: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                useCustomModel: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
                textProcessingModelId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                instructionConfigurationId: z.ZodString;
                assistantType: z.ZodDefault<z.ZodEnum<typeof import("..").AssistantType>>;
                call_transfer_config: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodObject<{
                    transfer_number: z.ZodString;
                    transfer_type: z.ZodDefault<z.ZodEnum<{
                        blind: "blind";
                        warm: "warm";
                    }>>;
                    transfer_conditions: z.ZodArray<z.ZodString>;
                }, z.core.$strip>>>>;
                metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                model: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    modelId: z.ZodString;
                    proprietor: z.ZodEnum<typeof import("..").SupportedProprietor>;
                    name: z.ZodString;
                    provider_model_id: z.ZodOptional<z.ZodString>;
                    description: z.ZodString;
                    type: z.ZodEnum<typeof import("..").LLMType>;
                    discontinued: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
                    supportedVoices: z.ZodNullable<z.ZodOptional<z.ZodArray<z.ZodObject<{
                        voiceId: z.ZodString;
                        name: z.ZodString;
                        description: z.ZodString;
                        gender: z.ZodEnum<{
                            neutral: "neutral";
                            male: "male";
                            female: "female";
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
                }, z.core.$strip>>>;
            }, z.core.$strip>>>;
            instruction: z.ZodNullable<z.ZodOptional<z.ZodObject<{
                id: z.ZodString;
                createdAt: z.ZodOptional<z.ZodNumber>;
                updatedAt: z.ZodOptional<z.ZodNumber>;
                instructionName: z.ZodString;
                role: z.ZodString;
                introductionMessage: z.ZodString;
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
            }, z.core.$strip>>>;
        }, z.core.$strip>;
        channel: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            id: z.ZodString;
            createdAt: z.ZodOptional<z.ZodNumber>;
            updatedAt: z.ZodOptional<z.ZodNumber>;
            deploymentType: z.ZodEnum<typeof import("..").DeploymentType>;
            channelName: z.ZodOptional<z.ZodString>;
            recordingEnabled: z.ZodDefault<z.ZodBoolean>;
            channelIdentifier: z.ZodString;
            configuration: z.ZodUnion<readonly [z.ZodObject<{
                phoneConfigurationId: z.ZodString;
            }, z.core.$strip>, z.ZodObject<{
                communicationType: z.ZodDefault<z.ZodEnum<typeof import("..").OttCommunicationType>>;
                widgetConfiguration: z.ZodOptional<z.ZodObject<{
                    position: z.ZodDefault<z.ZodEnum<{
                        left: "left";
                        right: "right";
                    }>>;
                    customTheme: z.ZodDefault<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>>;
                }, z.core.$strip>>;
            }, z.core.$strip>, z.ZodObject<{
                packageName: z.ZodDefault<z.ZodString>;
                platform: z.ZodDefault<z.ZodEnum<typeof import("..").MobilePlatform>>;
            }, z.core.$strip>]>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
export type AgentDeploymentNode = z.infer<typeof AgentDeploymentNodeSchema>;
export type AgentGraph = z.infer<typeof AgentGraphSchema>;
