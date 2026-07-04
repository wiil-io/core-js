[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.81**](../../README.md)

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
  textKnowledgeSource?: {
     name?: string | null;
     content: string;
  };
  language?: string;
  voice?: string;
  providerType?:   | OPENAI
     | GOOGLE
     | ANTHROPIC
     | GROQ
     | XAI
     | DEEPGRAM
     | ELEVENLABS
     | DEEPSEEK
     | CARTESIA
     | null;
  providerModelId?: string | null;
  websiteUrl?: string;
  communicationType?:   | TEXT
     | VOICE
     | UNIFIED;
  sttConfiguration?:   | {
     providerType: SupportedProprietor;
     providerModelId: string;
     languageId: string;
   }
     | null;
  ttsConfiguration?:   | {
     providerType: SupportedProprietor;
     providerModelId: string;
     languageId: string;
     voiceId?: string;
   }
     | null;
  id: string;
};
```

Defined in: [src/core/service-configuration/dynamic\_setup/web-agent-setup.ts:61](https://github.com/wiil-io/core-js/blob/c22703b12be59cfb6349f7ab875bee2b4c409d69/src/core/service-configuration/dynamic_setup/web-agent-setup.ts#L61)

Schema for updating an existing web agent configuration.
All fields are optional except id.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="assistantname"></a> `assistantName?` | `string` | [src/core/service-configuration/base-agent-setup.ts:42](https://github.com/wiil-io/core-js/blob/c22703b12be59cfb6349f7ab875bee2b4c409d69/src/core/service-configuration/base-agent-setup.ts#L42) |
| <a id="instructionconfigurationid"></a> `instructionConfigurationId?` | `string` | [src/core/service-configuration/base-agent-setup.ts:43](https://github.com/wiil-io/core-js/blob/c22703b12be59cfb6349f7ab875bee2b4c409d69/src/core/service-configuration/base-agent-setup.ts#L43) |
| <a id="role_template_identifier"></a> `role_template_identifier?` | \| [`CUSTOMER_SUPPORT_GENERAL`](../../type-definitions/enumerations/AgentRoleTemplateIdentifier.md#customer_support_general) \| [`TECHNICAL_SUPPORT_SPECIALIST`](../../type-definitions/enumerations/AgentRoleTemplateIdentifier.md#technical_support_specialist) \| [`SALES_REPRESENTATIVE`](../../type-definitions/enumerations/AgentRoleTemplateIdentifier.md#sales_representative) \| [`ONBOARDING_SPECIALIST`](../../type-definitions/enumerations/AgentRoleTemplateIdentifier.md#onboarding_specialist) \| [`BILLING_SUPPORT_SPECIALIST`](../../type-definitions/enumerations/AgentRoleTemplateIdentifier.md#billing_support_specialist) | [src/core/service-configuration/base-agent-setup.ts:44](https://github.com/wiil-io/core-js/blob/c22703b12be59cfb6349f7ab875bee2b4c409d69/src/core/service-configuration/base-agent-setup.ts#L44) |
| <a id="capabilities"></a> `capabilities?` | [`BusinessSupportServices`](../../type-definitions/enumerations/BusinessSupportServices.md)[] | [src/core/service-configuration/base-agent-setup.ts:45](https://github.com/wiil-io/core-js/blob/c22703b12be59cfb6349f7ab875bee2b4c409d69/src/core/service-configuration/base-agent-setup.ts#L45) |
| <a id="knowledgesourceids"></a> `knowledgeSourceIds?` | `string`[] | [src/core/service-configuration/base-agent-setup.ts:46](https://github.com/wiil-io/core-js/blob/c22703b12be59cfb6349f7ab875bee2b4c409d69/src/core/service-configuration/base-agent-setup.ts#L46) |
| <a id="textknowledgesource"></a> `textKnowledgeSource?` | \{ `name?`: `string` \| `null`; `content`: `string`; \} | [src/core/service-configuration/base-agent-setup.ts:47](https://github.com/wiil-io/core-js/blob/c22703b12be59cfb6349f7ab875bee2b4c409d69/src/core/service-configuration/base-agent-setup.ts#L47) |
| `textKnowledgeSource.name?` | `string` \| `null` | [src/core/service-configuration/base-agent-setup.ts:22](https://github.com/wiil-io/core-js/blob/c22703b12be59cfb6349f7ab875bee2b4c409d69/src/core/service-configuration/base-agent-setup.ts#L22) |
| `textKnowledgeSource.content` | `string` | [src/core/service-configuration/base-agent-setup.ts:23](https://github.com/wiil-io/core-js/blob/c22703b12be59cfb6349f7ab875bee2b4c409d69/src/core/service-configuration/base-agent-setup.ts#L23) |
| <a id="language"></a> `language?` | `string` | [src/core/service-configuration/base-agent-setup.ts:48](https://github.com/wiil-io/core-js/blob/c22703b12be59cfb6349f7ab875bee2b4c409d69/src/core/service-configuration/base-agent-setup.ts#L48) |
| <a id="voice"></a> `voice?` | `string` | [src/core/service-configuration/base-agent-setup.ts:49](https://github.com/wiil-io/core-js/blob/c22703b12be59cfb6349f7ab875bee2b4c409d69/src/core/service-configuration/base-agent-setup.ts#L49) |
| <a id="providertype"></a> `providerType?` | \| [`OPENAI`](../../type-definitions/enumerations/SupportedProprietor.md#openai) \| [`GOOGLE`](../../type-definitions/enumerations/SupportedProprietor.md#google) \| [`ANTHROPIC`](../../type-definitions/enumerations/SupportedProprietor.md#anthropic) \| [`GROQ`](../../type-definitions/enumerations/SupportedProprietor.md#groq) \| [`XAI`](../../type-definitions/enumerations/SupportedProprietor.md#xai) \| [`DEEPGRAM`](../../type-definitions/enumerations/SupportedProprietor.md#deepgram) \| [`ELEVENLABS`](../../type-definitions/enumerations/SupportedProprietor.md#elevenlabs) \| [`DEEPSEEK`](../../type-definitions/enumerations/SupportedProprietor.md#deepseek) \| [`CARTESIA`](../../type-definitions/enumerations/SupportedProprietor.md#cartesia) \| `null` | [src/core/service-configuration/base-agent-setup.ts:50](https://github.com/wiil-io/core-js/blob/c22703b12be59cfb6349f7ab875bee2b4c409d69/src/core/service-configuration/base-agent-setup.ts#L50) |
| <a id="providermodelid"></a> `providerModelId?` | `string` \| `null` | [src/core/service-configuration/base-agent-setup.ts:51](https://github.com/wiil-io/core-js/blob/c22703b12be59cfb6349f7ab875bee2b4c409d69/src/core/service-configuration/base-agent-setup.ts#L51) |
| <a id="websiteurl"></a> `websiteUrl?` | `string` | [src/core/service-configuration/dynamic\_setup/web-agent-setup.ts:24](https://github.com/wiil-io/core-js/blob/c22703b12be59cfb6349f7ab875bee2b4c409d69/src/core/service-configuration/dynamic_setup/web-agent-setup.ts#L24) |
| <a id="communicationtype"></a> `communicationType?` | \| [`TEXT`](../../type-definitions/enumerations/OttCommunicationType.md#text) \| [`VOICE`](../../type-definitions/enumerations/OttCommunicationType.md#voice) \| [`UNIFIED`](../../type-definitions/enumerations/OttCommunicationType.md#unified) | [src/core/service-configuration/dynamic\_setup/web-agent-setup.ts:25](https://github.com/wiil-io/core-js/blob/c22703b12be59cfb6349f7ab875bee2b4c409d69/src/core/service-configuration/dynamic_setup/web-agent-setup.ts#L25) |
| <a id="sttconfiguration"></a> `sttConfiguration?` | \| \{ `providerType`: [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md); `providerModelId`: `string`; `languageId`: `string`; \} \| `null` | [src/core/service-configuration/dynamic\_setup/web-agent-setup.ts:26](https://github.com/wiil-io/core-js/blob/c22703b12be59cfb6349f7ab875bee2b4c409d69/src/core/service-configuration/dynamic_setup/web-agent-setup.ts#L26) |
| <a id="ttsconfiguration"></a> `ttsConfiguration?` | \| \{ `providerType`: [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md); `providerModelId`: `string`; `languageId`: `string`; `voiceId?`: `string`; \} \| `null` | [src/core/service-configuration/dynamic\_setup/web-agent-setup.ts:27](https://github.com/wiil-io/core-js/blob/c22703b12be59cfb6349f7ab875bee2b4c409d69/src/core/service-configuration/dynamic_setup/web-agent-setup.ts#L27) |
| <a id="id"></a> `id` | `string` | [src/core/service-configuration/dynamic\_setup/web-agent-setup.ts:56](https://github.com/wiil-io/core-js/blob/c22703b12be59cfb6349f7ab875bee2b4c409d69/src/core/service-configuration/dynamic_setup/web-agent-setup.ts#L56) |
