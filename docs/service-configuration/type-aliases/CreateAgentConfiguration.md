[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / CreateAgentConfiguration

# Type Alias: CreateAgentConfiguration

```ts
type CreateAgentConfiguration = {
  modelId: string;
  defaultFunctionState?:   | STS
     | TTS
     | STT
     | TRANSCRIBE
     | TEXT_PROCESSING
     | MULTI_MODE;
  usesWiilSupportModel?: boolean;
  requiredModelConfig?: Record<string, any>;
  isDefault?: boolean;
  useCustomModel?: boolean;
  textProcessingModelId?: string | null;
  instructionConfigurationId: string;
  assistantType?:   | PHONE
     | WEB
     | EMAIL
     | GENERAL;
  disableMultiMode?: boolean | null;
  enableAutomaticLanguageSwitch?: boolean | null;
  supportLanguages?: string[] | null;
  metadata?: Record<string, any>;
  name: string;
};
```

Defined in: [src/core/service-configuration/agent-config.schema.ts:153](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/agent-config.schema.ts#L153)

Type definition for creating a new agent configuration.

Represents the payload required to create a new agent, excluding
system-generated fields.

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="modelid"></a> `modelId` | `string` | - | [src/core/service-configuration/agent-config.schema.ts:83](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/agent-config.schema.ts#L83) |
| <a id="defaultfunctionstate"></a> `defaultFunctionState?` | \| [`STS`](../../type-definitions/enumerations/LLMType.md#sts) \| [`TTS`](../../type-definitions/enumerations/LLMType.md#tts) \| [`STT`](../../type-definitions/enumerations/LLMType.md#stt) \| [`TRANSCRIBE`](../../type-definitions/enumerations/LLMType.md#transcribe) \| [`TEXT_PROCESSING`](../../type-definitions/enumerations/LLMType.md#text_processing) \| [`MULTI_MODE`](../../type-definitions/enumerations/LLMType.md#multi_mode) | - | [src/core/service-configuration/agent-config.schema.ts:85](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/agent-config.schema.ts#L85) |
| <a id="useswiilsupportmodel"></a> `usesWiilSupportModel?` | `boolean` | - | [src/core/service-configuration/agent-config.schema.ts:86](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/agent-config.schema.ts#L86) |
| <a id="requiredmodelconfig"></a> `requiredModelConfig?` | `Record`\<`string`, `any`\> | - | [src/core/service-configuration/agent-config.schema.ts:87](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/agent-config.schema.ts#L87) |
| <a id="isdefault"></a> `isDefault?` | `boolean` | - | [src/core/service-configuration/agent-config.schema.ts:88](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/agent-config.schema.ts#L88) |
| <a id="usecustommodel"></a> `useCustomModel?` | `boolean` | - | [src/core/service-configuration/agent-config.schema.ts:89](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/agent-config.schema.ts#L89) |
| <a id="textprocessingmodelid"></a> `textProcessingModelId?` | `string` \| `null` | - | [src/core/service-configuration/agent-config.schema.ts:90](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/agent-config.schema.ts#L90) |
| <a id="instructionconfigurationid"></a> `instructionConfigurationId` | `string` | - | [src/core/service-configuration/agent-config.schema.ts:91](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/agent-config.schema.ts#L91) |
| <a id="assistanttype"></a> `assistantType?` | \| [`PHONE`](../../type-definitions/enumerations/AssistantType.md#phone) \| [`WEB`](../../type-definitions/enumerations/AssistantType.md#web) \| [`EMAIL`](../../type-definitions/enumerations/AssistantType.md#email) \| [`GENERAL`](../../type-definitions/enumerations/AssistantType.md#general) | - | [src/core/service-configuration/agent-config.schema.ts:92](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/agent-config.schema.ts#L92) |
| <a id="disablemultimode"></a> `disableMultiMode?` | `boolean` \| `null` | - | [src/core/service-configuration/agent-config.schema.ts:93](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/agent-config.schema.ts#L93) |
| <a id="enableautomaticlanguageswitch"></a> `enableAutomaticLanguageSwitch?` | `boolean` \| `null` | - | [src/core/service-configuration/agent-config.schema.ts:94](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/agent-config.schema.ts#L94) |
| <a id="supportlanguages"></a> `supportLanguages?` | `string`[] \| `null` | - | [src/core/service-configuration/agent-config.schema.ts:95](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/agent-config.schema.ts#L95) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> | - | [src/core/service-configuration/agent-config.schema.ts:97](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/agent-config.schema.ts#L97) |
| <a id="name"></a> `name` | `string` | `AgentNameInputSchema` | [src/core/service-configuration/agent-config.schema.ts:144](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/agent-config.schema.ts#L144) |
