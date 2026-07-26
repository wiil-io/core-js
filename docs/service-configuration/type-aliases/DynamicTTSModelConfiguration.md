[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.86**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / DynamicTTSModelConfiguration

# Type Alias: DynamicTTSModelConfiguration

```ts
type DynamicTTSModelConfiguration = {
  providerType: SupportedProprietor;
  providerModelId: string;
  languageId: string;
  voiceId?: string;
};
```

Defined in: [src/core/service-configuration/base-agent-setup.ts:129](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/service-configuration/base-agent-setup.ts#L129)

Text-to-speech model configuration schema.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="providertype"></a> `providerType` | [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md) | [src/core/service-configuration/base-agent-setup.ts:61](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/service-configuration/base-agent-setup.ts#L61) |
| <a id="providermodelid"></a> `providerModelId` | `string` | [src/core/service-configuration/base-agent-setup.ts:62](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/service-configuration/base-agent-setup.ts#L62) |
| <a id="languageid"></a> `languageId` | `string` | [src/core/service-configuration/base-agent-setup.ts:87](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/service-configuration/base-agent-setup.ts#L87) |
| <a id="voiceid"></a> `voiceId?` | `string` | [src/core/service-configuration/base-agent-setup.ts:88](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/service-configuration/base-agent-setup.ts#L88) |
