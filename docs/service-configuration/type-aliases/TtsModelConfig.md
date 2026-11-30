[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / TtsModelConfig

# Type Alias: TtsModelConfig

```ts
type TtsModelConfig = {
  modelId: string;
  voiceId: string;
  isCustomVoice: boolean;
  defaultLanguage: string;
  voiceSettings?: Record<string, any>;
};
```

Defined in: [src/core/service-configuration/provisioning-config.ts:90](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/provisioning-config.ts#L90)

Type definition for TTS model configuration.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="modelid"></a> `modelId` | `string` | [src/core/service-configuration/provisioning-config.ts:80](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/provisioning-config.ts#L80) |
| <a id="voiceid"></a> `voiceId` | `string` | [src/core/service-configuration/provisioning-config.ts:81](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/provisioning-config.ts#L81) |
| <a id="iscustomvoice"></a> `isCustomVoice` | `boolean` | [src/core/service-configuration/provisioning-config.ts:82](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/provisioning-config.ts#L82) |
| <a id="defaultlanguage"></a> `defaultLanguage` | `string` | [src/core/service-configuration/provisioning-config.ts:83](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/provisioning-config.ts#L83) |
| <a id="voicesettings"></a> `voiceSettings?` | `Record`\<`string`, `any`\> | [src/core/service-configuration/provisioning-config.ts:84](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/provisioning-config.ts#L84) |
