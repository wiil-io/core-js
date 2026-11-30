[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / UpdateDynamicWebAgentSchema

# Variable: UpdateDynamicWebAgentSchema

```ts
const UpdateDynamicWebAgentSchema: ZodObject<UpdateDynamicWebAgent>;
```

Defined in: [src/core/service-configuration/dynamic\_setup/web-agent-setup.ts:67](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/dynamic_setup/web-agent-setup.ts#L67)

Schema for updating an existing web agent configuration.

All fields are optional except id and keep no defaults. STT/TTS configurations use the update
variants, whose languageId and isCustomVoice keep no defaults.
