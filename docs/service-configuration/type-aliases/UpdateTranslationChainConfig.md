[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.80**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / UpdateTranslationChainConfig

# Type Alias: UpdateTranslationChainConfig

```ts
type UpdateTranslationChainConfig = {
  chainName?: string;
  description?: string;
  sttConfig?: {
     providerType: SupportedProprietor;
     providerModelId: string;
     languageId: string;
  };
  processingConfig?: {
     providerType: SupportedProprietor;
     providerModelId: string;
  };
  ttsConfig?: {
     providerType: SupportedProprietor;
     providerModelId: string;
     languageId: string;
     voiceId?: string;
  };
  isTranslation?: boolean;
  id: string;
};
```

Defined in: [src/core/service-configuration/provisioning-config.ts:350](https://github.com/wiil-io/core-js/blob/a3457c2b2af254ecdbbfb28660425446ab13825e/src/core/service-configuration/provisioning-config.ts#L350)

Type definition for updating a translation chain configuration.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="chainname"></a> `chainName?` | `string` | [src/core/service-configuration/provisioning-config.ts:185](https://github.com/wiil-io/core-js/blob/a3457c2b2af254ecdbbfb28660425446ab13825e/src/core/service-configuration/provisioning-config.ts#L185) |
| <a id="description"></a> `description?` | `string` | [src/core/service-configuration/provisioning-config.ts:186](https://github.com/wiil-io/core-js/blob/a3457c2b2af254ecdbbfb28660425446ab13825e/src/core/service-configuration/provisioning-config.ts#L186) |
| <a id="sttconfig"></a> `sttConfig?` | \{ `providerType`: [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md); `providerModelId`: `string`; `languageId`: `string`; \} | [src/core/service-configuration/provisioning-config.ts:187](https://github.com/wiil-io/core-js/blob/a3457c2b2af254ecdbbfb28660425446ab13825e/src/core/service-configuration/provisioning-config.ts#L187) |
| `sttConfig.providerType` | [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md) | [src/core/service-configuration/base-agent-setup.ts:62](https://github.com/wiil-io/core-js/blob/a3457c2b2af254ecdbbfb28660425446ab13825e/src/core/service-configuration/base-agent-setup.ts#L62) |
| `sttConfig.providerModelId` | `string` | [src/core/service-configuration/base-agent-setup.ts:63](https://github.com/wiil-io/core-js/blob/a3457c2b2af254ecdbbfb28660425446ab13825e/src/core/service-configuration/base-agent-setup.ts#L63) |
| `sttConfig.languageId` | `string` | [src/core/service-configuration/base-agent-setup.ts:75](https://github.com/wiil-io/core-js/blob/a3457c2b2af254ecdbbfb28660425446ab13825e/src/core/service-configuration/base-agent-setup.ts#L75) |
| <a id="processingconfig"></a> `processingConfig?` | \{ `providerType`: [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md); `providerModelId`: `string`; \} | [src/core/service-configuration/provisioning-config.ts:188](https://github.com/wiil-io/core-js/blob/a3457c2b2af254ecdbbfb28660425446ab13825e/src/core/service-configuration/provisioning-config.ts#L188) |
| `processingConfig.providerType` | [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md) | [src/core/service-configuration/base-agent-setup.ts:62](https://github.com/wiil-io/core-js/blob/a3457c2b2af254ecdbbfb28660425446ab13825e/src/core/service-configuration/base-agent-setup.ts#L62) |
| `processingConfig.providerModelId` | `string` | [src/core/service-configuration/base-agent-setup.ts:63](https://github.com/wiil-io/core-js/blob/a3457c2b2af254ecdbbfb28660425446ab13825e/src/core/service-configuration/base-agent-setup.ts#L63) |
| <a id="ttsconfig"></a> `ttsConfig?` | \{ `providerType`: [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md); `providerModelId`: `string`; `languageId`: `string`; `voiceId?`: `string`; \} | [src/core/service-configuration/provisioning-config.ts:189](https://github.com/wiil-io/core-js/blob/a3457c2b2af254ecdbbfb28660425446ab13825e/src/core/service-configuration/provisioning-config.ts#L189) |
| `ttsConfig.providerType` | [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md) | [src/core/service-configuration/base-agent-setup.ts:62](https://github.com/wiil-io/core-js/blob/a3457c2b2af254ecdbbfb28660425446ab13825e/src/core/service-configuration/base-agent-setup.ts#L62) |
| `ttsConfig.providerModelId` | `string` | [src/core/service-configuration/base-agent-setup.ts:63](https://github.com/wiil-io/core-js/blob/a3457c2b2af254ecdbbfb28660425446ab13825e/src/core/service-configuration/base-agent-setup.ts#L63) |
| `ttsConfig.languageId` | `string` | [src/core/service-configuration/base-agent-setup.ts:88](https://github.com/wiil-io/core-js/blob/a3457c2b2af254ecdbbfb28660425446ab13825e/src/core/service-configuration/base-agent-setup.ts#L88) |
| `ttsConfig.voiceId?` | `string` | [src/core/service-configuration/base-agent-setup.ts:89](https://github.com/wiil-io/core-js/blob/a3457c2b2af254ecdbbfb28660425446ab13825e/src/core/service-configuration/base-agent-setup.ts#L89) |
| <a id="istranslation"></a> `isTranslation?` | `boolean` | [src/core/service-configuration/provisioning-config.ts:318](https://github.com/wiil-io/core-js/blob/a3457c2b2af254ecdbbfb28660425446ab13825e/src/core/service-configuration/provisioning-config.ts#L318) |
| <a id="id"></a> `id` | `string` | [src/core/service-configuration/provisioning-config.ts:344](https://github.com/wiil-io/core-js/blob/a3457c2b2af254ecdbbfb28660425446ab13825e/src/core/service-configuration/provisioning-config.ts#L344) |
