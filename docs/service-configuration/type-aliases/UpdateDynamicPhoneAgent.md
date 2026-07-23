[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.85**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / UpdateDynamicPhoneAgent

# Type Alias: UpdateDynamicPhoneAgent

```ts
type UpdateDynamicPhoneAgent = {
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
     metadata?: Record<string, any>;
   }
     | null;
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
  testPhoneNumber?: string | null;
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

Defined in: [src/core/service-configuration/dynamic\_setup/phone-agent-setup.ts:62](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/dynamic_setup/phone-agent-setup.ts#L62)

Schema for updating an existing phone agent configuration.
All fields are optional except id.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="assistantname"></a> `assistantName?` | `string` | [src/core/service-configuration/base-agent-setup.ts:41](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/base-agent-setup.ts#L41) |
| <a id="instructionconfigurationid"></a> `instructionConfigurationId?` | `string` | [src/core/service-configuration/base-agent-setup.ts:42](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/base-agent-setup.ts#L42) |
| <a id="role_template_identifier"></a> `role_template_identifier?` | \| [`CUSTOMER_SUPPORT_GENERAL`](../../type-definitions/enumerations/AgentRoleTemplateIdentifier.md#customer_support_general) \| [`TECHNICAL_SUPPORT_SPECIALIST`](../../type-definitions/enumerations/AgentRoleTemplateIdentifier.md#technical_support_specialist) \| [`SALES_REPRESENTATIVE`](../../type-definitions/enumerations/AgentRoleTemplateIdentifier.md#sales_representative) \| [`ONBOARDING_SPECIALIST`](../../type-definitions/enumerations/AgentRoleTemplateIdentifier.md#onboarding_specialist) \| [`BILLING_SUPPORT_SPECIALIST`](../../type-definitions/enumerations/AgentRoleTemplateIdentifier.md#billing_support_specialist) | [src/core/service-configuration/base-agent-setup.ts:43](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/base-agent-setup.ts#L43) |
| <a id="capabilities"></a> `capabilities?` | [`BusinessSupportServices`](../../type-definitions/enumerations/BusinessSupportServices.md)[] | [src/core/service-configuration/base-agent-setup.ts:44](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/base-agent-setup.ts#L44) |
| <a id="knowledgesourceids"></a> `knowledgeSourceIds?` | `string`[] | [src/core/service-configuration/base-agent-setup.ts:45](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/base-agent-setup.ts#L45) |
| <a id="textknowledgesource"></a> `textKnowledgeSource?` | \| \{ `name?`: `string` \| `null`; `content`: `string`; `metadata?`: `Record`\<`string`, `any`\>; \} \| `null` | [src/core/service-configuration/base-agent-setup.ts:46](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/base-agent-setup.ts#L46) |
| <a id="language"></a> `language?` | `string` | [src/core/service-configuration/base-agent-setup.ts:47](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/base-agent-setup.ts#L47) |
| <a id="voice"></a> `voice?` | `string` | [src/core/service-configuration/base-agent-setup.ts:48](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/base-agent-setup.ts#L48) |
| <a id="providertype"></a> `providerType?` | \| [`OPENAI`](../../type-definitions/enumerations/SupportedProprietor.md#openai) \| [`GOOGLE`](../../type-definitions/enumerations/SupportedProprietor.md#google) \| [`ANTHROPIC`](../../type-definitions/enumerations/SupportedProprietor.md#anthropic) \| [`GROQ`](../../type-definitions/enumerations/SupportedProprietor.md#groq) \| [`XAI`](../../type-definitions/enumerations/SupportedProprietor.md#xai) \| [`DEEPGRAM`](../../type-definitions/enumerations/SupportedProprietor.md#deepgram) \| [`ELEVENLABS`](../../type-definitions/enumerations/SupportedProprietor.md#elevenlabs) \| [`DEEPSEEK`](../../type-definitions/enumerations/SupportedProprietor.md#deepseek) \| [`CARTESIA`](../../type-definitions/enumerations/SupportedProprietor.md#cartesia) \| `null` | [src/core/service-configuration/base-agent-setup.ts:49](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/base-agent-setup.ts#L49) |
| <a id="providermodelid"></a> `providerModelId?` | `string` \| `null` | [src/core/service-configuration/base-agent-setup.ts:50](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/base-agent-setup.ts#L50) |
| <a id="testphonenumber"></a> `testPhoneNumber?` | `string` \| `null` | [src/core/service-configuration/dynamic\_setup/phone-agent-setup.ts:24](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/dynamic_setup/phone-agent-setup.ts#L24) |
| <a id="sttconfiguration"></a> `sttConfiguration?` | \| \{ `providerType`: [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md); `providerModelId`: `string`; `languageId`: `string`; \} \| `null` | [src/core/service-configuration/dynamic\_setup/phone-agent-setup.ts:25](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/dynamic_setup/phone-agent-setup.ts#L25) |
| <a id="ttsconfiguration"></a> `ttsConfiguration?` | \| \{ `providerType`: [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md); `providerModelId`: `string`; `languageId`: `string`; `voiceId?`: `string`; \} \| `null` | [src/core/service-configuration/dynamic\_setup/phone-agent-setup.ts:26](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/dynamic_setup/phone-agent-setup.ts#L26) |
| <a id="id"></a> `id` | `string` | [src/core/service-configuration/dynamic\_setup/phone-agent-setup.ts:55](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/dynamic_setup/phone-agent-setup.ts#L55) |
