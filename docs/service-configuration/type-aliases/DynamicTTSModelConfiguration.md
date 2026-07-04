[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.82**](../../README.md)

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

Defined in: [src/core/service-configuration/base-agent-setup.ts:130](https://github.com/wiil-io/core-js/blob/bd0438e448b90642f1094f636002cc284d0a5bd6/src/core/service-configuration/base-agent-setup.ts#L130)

Text-to-speech model configuration schema.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="providertype"></a> `providerType` | [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md) | [src/core/service-configuration/base-agent-setup.ts:62](https://github.com/wiil-io/core-js/blob/bd0438e448b90642f1094f636002cc284d0a5bd6/src/core/service-configuration/base-agent-setup.ts#L62) |
| <a id="providermodelid"></a> `providerModelId` | `string` | [src/core/service-configuration/base-agent-setup.ts:63](https://github.com/wiil-io/core-js/blob/bd0438e448b90642f1094f636002cc284d0a5bd6/src/core/service-configuration/base-agent-setup.ts#L63) |
| <a id="languageid"></a> `languageId` | `string` | [src/core/service-configuration/base-agent-setup.ts:88](https://github.com/wiil-io/core-js/blob/bd0438e448b90642f1094f636002cc284d0a5bd6/src/core/service-configuration/base-agent-setup.ts#L88) |
| <a id="voiceid"></a> `voiceId?` | `string` | [src/core/service-configuration/base-agent-setup.ts:89](https://github.com/wiil-io/core-js/blob/bd0438e448b90642f1094f636002cc284d0a5bd6/src/core/service-configuration/base-agent-setup.ts#L89) |
