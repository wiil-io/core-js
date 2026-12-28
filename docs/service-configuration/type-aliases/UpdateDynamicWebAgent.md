[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / UpdateDynamicWebAgent

# Type Alias: UpdateDynamicWebAgent

```ts
type UpdateDynamicWebAgent = {
  assistantName?: string;
  instructionConfigurationId?: string;
  role_template_identifier?:   | CUSTOMER_SUPPORT_GENERAL
     | TECHNICAL_SUPPORT_SPECIALIST
     | SALES_REPRESENTATIVE
     | ONBOARDING_SPECIALIST
     | BILLING_SUPPORT_SPECIALIST;
  capabilities?: BusinessSupportServices[];
  knowledgeSourceIds?: string[];
  textKnowledgeSource?:   | {
     name?: string | null;
     content: string;
   }
     | null;
  language?: string;
  voice?: string;
  isCustomVoice?: boolean;
  enableAutomaticLanguageSwitch?: boolean | null;
  supportLanguages?: string[] | null;
  providerType?:   | OPENAI
     | GOOGLE
     | ANTHROPIC
     | GROQ
     | XAI
     | DEEPGRAM
     | ELEVENLABS
     | DEEPSEEK
     | CARTESIA
     | MICROSOFT
     | SONIOX
     | QWEN
     | META
     | CUSTOM_MODEL
     | null;
  providerModelId?: string | null;
  websiteUrl?: string;
  communicationType?:   | TEXT
     | VOICE
     | UNIFIED;
  widgetConfiguration?: Record<string, string> | null;
  id: string;
  sttConfiguration?:   | {
     providerType: SupportedProprietor;
     providerModelId: string;
     languageId?: string;
   }
     | null;
  ttsConfiguration?:   | {
     providerType: SupportedProprietor;
     providerModelId: string;
     languageId?: string;
     voiceId?: string;
     isCustomVoice?: boolean;
     voiceSettings?: Record<string, any>;
   }
     | null;
};
```

Defined in: [src/core/service-configuration/dynamic\_setup/web-agent-setup.ts:78](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/dynamic_setup/web-agent-setup.ts#L78)

Schema for updating an existing web agent configuration.

All fields are optional except id and keep no defaults. STT/TTS configurations use the update
variants, whose languageId and isCustomVoice keep no defaults.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="assistantname"></a> `assistantName?` | `string` | [src/core/service-configuration/base-agent-setup.ts:39](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/base-agent-setup.ts#L39) |
| <a id="instructionconfigurationid"></a> `instructionConfigurationId?` | `string` | [src/core/service-configuration/base-agent-setup.ts:40](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/base-agent-setup.ts#L40) |
| <a id="role_template_identifier"></a> `role_template_identifier?` | \| [`CUSTOMER_SUPPORT_GENERAL`](../../type-definitions/enumerations/AgentRoleTemplateIdentifier.md#customer_support_general) \| [`TECHNICAL_SUPPORT_SPECIALIST`](../../type-definitions/enumerations/AgentRoleTemplateIdentifier.md#technical_support_specialist) \| [`SALES_REPRESENTATIVE`](../../type-definitions/enumerations/AgentRoleTemplateIdentifier.md#sales_representative) \| [`ONBOARDING_SPECIALIST`](../../type-definitions/enumerations/AgentRoleTemplateIdentifier.md#onboarding_specialist) \| [`BILLING_SUPPORT_SPECIALIST`](../../type-definitions/enumerations/AgentRoleTemplateIdentifier.md#billing_support_specialist) | [src/core/service-configuration/base-agent-setup.ts:41](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/base-agent-setup.ts#L41) |
| <a id="capabilities"></a> `capabilities?` | [`BusinessSupportServices`](../../type-definitions/enumerations/BusinessSupportServices.md)[] | [src/core/service-configuration/base-agent-setup.ts:42](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/base-agent-setup.ts#L42) |
| <a id="knowledgesourceids"></a> `knowledgeSourceIds?` | `string`[] | [src/core/service-configuration/base-agent-setup.ts:43](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/base-agent-setup.ts#L43) |
| <a id="textknowledgesource"></a> `textKnowledgeSource?` | \| \{ `name?`: `string` \| `null`; `content`: `string`; \} \| `null` | [src/core/service-configuration/base-agent-setup.ts:44](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/base-agent-setup.ts#L44) |
| <a id="language"></a> `language?` | `string` | [src/core/service-configuration/base-agent-setup.ts:45](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/base-agent-setup.ts#L45) |
| <a id="voice"></a> `voice?` | `string` | [src/core/service-configuration/base-agent-setup.ts:46](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/base-agent-setup.ts#L46) |
| <a id="iscustomvoice"></a> `isCustomVoice?` | `boolean` | [src/core/service-configuration/base-agent-setup.ts:47](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/base-agent-setup.ts#L47) |
| <a id="enableautomaticlanguageswitch"></a> `enableAutomaticLanguageSwitch?` | `boolean` \| `null` | [src/core/service-configuration/base-agent-setup.ts:48](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/base-agent-setup.ts#L48) |
| <a id="supportlanguages"></a> `supportLanguages?` | `string`[] \| `null` | [src/core/service-configuration/base-agent-setup.ts:49](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/base-agent-setup.ts#L49) |
| <a id="providertype"></a> `providerType?` | \| [`OPENAI`](../../type-definitions/enumerations/SupportedProprietor.md#openai) \| [`GOOGLE`](../../type-definitions/enumerations/SupportedProprietor.md#google) \| [`ANTHROPIC`](../../type-definitions/enumerations/SupportedProprietor.md#anthropic) \| [`GROQ`](../../type-definitions/enumerations/SupportedProprietor.md#groq) \| [`XAI`](../../type-definitions/enumerations/SupportedProprietor.md#xai) \| [`DEEPGRAM`](../../type-definitions/enumerations/SupportedProprietor.md#deepgram) \| [`ELEVENLABS`](../../type-definitions/enumerations/SupportedProprietor.md#elevenlabs) \| [`DEEPSEEK`](../../type-definitions/enumerations/SupportedProprietor.md#deepseek) \| [`CARTESIA`](../../type-definitions/enumerations/SupportedProprietor.md#cartesia) \| [`MICROSOFT`](../../type-definitions/enumerations/SupportedProprietor.md#microsoft) \| [`SONIOX`](../../type-definitions/enumerations/SupportedProprietor.md#soniox) \| [`QWEN`](../../type-definitions/enumerations/SupportedProprietor.md#qwen) \| [`META`](../../type-definitions/enumerations/SupportedProprietor.md#meta) \| [`CUSTOM_MODEL`](../../type-definitions/enumerations/SupportedProprietor.md#custom_model) \| `null` | [src/core/service-configuration/base-agent-setup.ts:50](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/base-agent-setup.ts#L50) |
| <a id="providermodelid"></a> `providerModelId?` | `string` \| `null` | [src/core/service-configuration/base-agent-setup.ts:51](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/base-agent-setup.ts#L51) |
| <a id="websiteurl"></a> `websiteUrl?` | `string` | [src/core/service-configuration/dynamic\_setup/web-agent-setup.ts:33](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/dynamic_setup/web-agent-setup.ts#L33) |
| <a id="communicationtype"></a> `communicationType?` | \| [`TEXT`](../../type-definitions/enumerations/OttCommunicationType.md#text) \| [`VOICE`](../../type-definitions/enumerations/OttCommunicationType.md#voice) \| [`UNIFIED`](../../type-definitions/enumerations/OttCommunicationType.md#unified) | [src/core/service-configuration/dynamic\_setup/web-agent-setup.ts:34](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/dynamic_setup/web-agent-setup.ts#L34) |
| <a id="widgetconfiguration"></a> `widgetConfiguration?` | `Record`\<`string`, `string`\> \| `null` | [src/core/service-configuration/dynamic\_setup/web-agent-setup.ts:35](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/dynamic_setup/web-agent-setup.ts#L35) |
| <a id="id"></a> `id` | `string` | [src/core/service-configuration/dynamic\_setup/web-agent-setup.ts:71](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/dynamic_setup/web-agent-setup.ts#L71) |
| <a id="sttconfiguration"></a> `sttConfiguration?` | \| \{ `providerType`: [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md); `providerModelId`: `string`; `languageId?`: `string`; \} \| `null` | [src/core/service-configuration/dynamic\_setup/web-agent-setup.ts:72](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/dynamic_setup/web-agent-setup.ts#L72) |
| <a id="ttsconfiguration"></a> `ttsConfiguration?` | \| \{ `providerType`: [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md); `providerModelId`: `string`; `languageId?`: `string`; `voiceId?`: `string`; `isCustomVoice?`: `boolean`; `voiceSettings?`: `Record`\<`string`, `any`\>; \} \| `null` | [src/core/service-configuration/dynamic\_setup/web-agent-setup.ts:73](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/dynamic_setup/web-agent-setup.ts#L73) |
