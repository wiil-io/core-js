[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / AgentConfiguration

# Type Alias: AgentConfiguration

```ts
type AgentConfiguration = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  modelId: string;
  name: string;
  defaultFunctionState: LLMType;
  usesWiilSupportModel: boolean;
  requiredModelConfig?: Record<string, any>;
  isDefault: boolean;
  useCustomModel: boolean;
  textProcessingModelId?: string | null;
  instructionConfigurationId: string;
  assistantType: AssistantType;
  disableMultiMode?: boolean | null;
  enableAutomaticLanguageSwitch?: boolean | null;
  supportLanguages?: string[] | null;
  call_transfer_config?:   | {
     bridgeId: string;
     destinationType: HandoverDestinationType;
   }[]
     | null;
  metadata?: Record<string, any>;
  model?: {
     modelId: string;
     proprietor: SupportedProprietor;
     name: string;
     provider_model_id: string;
     description: string;
     type: LLMType;
     discontinued: boolean;
     supportedVoices?:   | {
        voiceId: string;
        name: string;
        description: string;
        gender: "female" | "male" | "neutral";
        language?: string | null;
        isDefault: boolean;
      }[]
        | null;
     supportLanguages?:   | {
        languageId: string;
        name: string;
        code: string;
        isDefault: boolean;
        isExperimental: boolean;
      }[]
        | null;
  };
};
```

Defined in: [src/core/service-configuration/agent-config.schema.ts:107](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/agent-config.schema.ts#L107)

Type definition for Agent Configuration.

Represents a complete agent configuration including all metadata,
model settings, and operational parameters.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/base.schema.ts#L10) |
| <a id="modelid"></a> `modelId` | `string` | [src/core/service-configuration/agent-config.schema.ts:83](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/agent-config.schema.ts#L83) |
| <a id="name"></a> `name` | `string` | [src/core/service-configuration/agent-config.schema.ts:84](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/agent-config.schema.ts#L84) |
| <a id="defaultfunctionstate"></a> `defaultFunctionState` | [`LLMType`](../../type-definitions/enumerations/LLMType.md) | [src/core/service-configuration/agent-config.schema.ts:85](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/agent-config.schema.ts#L85) |
| <a id="useswiilsupportmodel"></a> `usesWiilSupportModel` | `boolean` | [src/core/service-configuration/agent-config.schema.ts:86](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/agent-config.schema.ts#L86) |
| <a id="requiredmodelconfig"></a> `requiredModelConfig?` | `Record`\<`string`, `any`\> | [src/core/service-configuration/agent-config.schema.ts:87](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/agent-config.schema.ts#L87) |
| <a id="isdefault"></a> `isDefault` | `boolean` | [src/core/service-configuration/agent-config.schema.ts:88](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/agent-config.schema.ts#L88) |
| <a id="usecustommodel"></a> `useCustomModel` | `boolean` | [src/core/service-configuration/agent-config.schema.ts:89](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/agent-config.schema.ts#L89) |
| <a id="textprocessingmodelid"></a> `textProcessingModelId?` | `string` \| `null` | [src/core/service-configuration/agent-config.schema.ts:90](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/agent-config.schema.ts#L90) |
| <a id="instructionconfigurationid"></a> `instructionConfigurationId` | `string` | [src/core/service-configuration/agent-config.schema.ts:91](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/agent-config.schema.ts#L91) |
| <a id="assistanttype"></a> `assistantType` | [`AssistantType`](../../type-definitions/enumerations/AssistantType.md) | [src/core/service-configuration/agent-config.schema.ts:92](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/agent-config.schema.ts#L92) |
| <a id="disablemultimode"></a> `disableMultiMode?` | `boolean` \| `null` | [src/core/service-configuration/agent-config.schema.ts:93](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/agent-config.schema.ts#L93) |
| <a id="enableautomaticlanguageswitch"></a> `enableAutomaticLanguageSwitch?` | `boolean` \| `null` | [src/core/service-configuration/agent-config.schema.ts:94](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/agent-config.schema.ts#L94) |
| <a id="supportlanguages"></a> `supportLanguages?` | `string`[] \| `null` | [src/core/service-configuration/agent-config.schema.ts:95](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/agent-config.schema.ts#L95) |
| <a id="call_transfer_config"></a> `call_transfer_config?` | \| \{ `bridgeId`: `string`; `destinationType`: [`HandoverDestinationType`](../enumerations/HandoverDestinationType.md); \}[] \| `null` | [src/core/service-configuration/agent-config.schema.ts:96](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/agent-config.schema.ts#L96) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> | [src/core/service-configuration/agent-config.schema.ts:97](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/agent-config.schema.ts#L97) |
| <a id="model"></a> `model?` | \{ `modelId`: `string`; `proprietor`: [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md); `name`: `string`; `provider_model_id`: `string`; `description`: `string`; `type`: [`LLMType`](../../type-definitions/enumerations/LLMType.md); `discontinued`: `boolean`; `supportedVoices?`: \| \{ `voiceId`: `string`; `name`: `string`; `description`: `string`; `gender`: `"female"` \| `"male"` \| `"neutral"`; `language?`: `string` \| `null`; `isDefault`: `boolean`; \}[] \| `null`; `supportLanguages?`: \| \{ `languageId`: `string`; `name`: `string`; `code`: `string`; `isDefault`: `boolean`; `isExperimental`: `boolean`; \}[] \| `null`; \} | [src/core/service-configuration/agent-config.schema.ts:98](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/agent-config.schema.ts#L98) |
| `model.modelId` | `string` | [src/core/service-configuration/support-llm.ts:66](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/support-llm.ts#L66) |
| `model.proprietor` | [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md) | [src/core/service-configuration/support-llm.ts:67](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/support-llm.ts#L67) |
| `model.name` | `string` | [src/core/service-configuration/support-llm.ts:68](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/support-llm.ts#L68) |
| `model.provider_model_id` | `string` | [src/core/service-configuration/support-llm.ts:69](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/support-llm.ts#L69) |
| `model.description` | `string` | [src/core/service-configuration/support-llm.ts:70](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/support-llm.ts#L70) |
| `model.type` | [`LLMType`](../../type-definitions/enumerations/LLMType.md) | [src/core/service-configuration/support-llm.ts:71](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/support-llm.ts#L71) |
| `model.discontinued` | `boolean` | [src/core/service-configuration/support-llm.ts:72](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/support-llm.ts#L72) |
| `model.supportedVoices?` | \| \{ `voiceId`: `string`; `name`: `string`; `description`: `string`; `gender`: `"female"` \| `"male"` \| `"neutral"`; `language?`: `string` \| `null`; `isDefault`: `boolean`; \}[] \| `null` | [src/core/service-configuration/support-llm.ts:73](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/support-llm.ts#L73) |
| `model.supportLanguages?` | \| \{ `languageId`: `string`; `name`: `string`; `code`: `string`; `isDefault`: `boolean`; `isExperimental`: `boolean`; \}[] \| `null` | [src/core/service-configuration/support-llm.ts:74](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/support-llm.ts#L74) |
