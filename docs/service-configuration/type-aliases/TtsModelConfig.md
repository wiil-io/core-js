[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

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

Defined in: [src/core/service-configuration/provisioning-config.ts:90](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/provisioning-config.ts#L90)

Type definition for TTS model configuration.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="modelid"></a> `modelId` | `string` | [src/core/service-configuration/provisioning-config.ts:80](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/provisioning-config.ts#L80) |
| <a id="voiceid"></a> `voiceId` | `string` | [src/core/service-configuration/provisioning-config.ts:81](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/provisioning-config.ts#L81) |
| <a id="iscustomvoice"></a> `isCustomVoice` | `boolean` | [src/core/service-configuration/provisioning-config.ts:82](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/provisioning-config.ts#L82) |
| <a id="defaultlanguage"></a> `defaultLanguage` | `string` | [src/core/service-configuration/provisioning-config.ts:83](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/provisioning-config.ts#L83) |
| <a id="voicesettings"></a> `voiceSettings?` | `Record`\<`string`, `any`\> | [src/core/service-configuration/provisioning-config.ts:84](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/provisioning-config.ts#L84) |
