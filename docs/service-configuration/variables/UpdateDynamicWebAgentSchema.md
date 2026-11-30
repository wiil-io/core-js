[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / UpdateDynamicWebAgentSchema

# Variable: UpdateDynamicWebAgentSchema

```ts
const UpdateDynamicWebAgentSchema: ZodObject<UpdateDynamicWebAgent>;
```

Defined in: [src/core/service-configuration/dynamic\_setup/web-agent-setup.ts:67](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/dynamic_setup/web-agent-setup.ts#L67)

Schema for updating an existing web agent configuration.

All fields are optional except id and keep no defaults. STT/TTS configurations use the update
variants, whose languageId and isCustomVoice keep no defaults.
