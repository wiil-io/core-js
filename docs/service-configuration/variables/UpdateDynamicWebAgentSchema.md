[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / UpdateDynamicWebAgentSchema

# Variable: UpdateDynamicWebAgentSchema

```ts
const UpdateDynamicWebAgentSchema: ZodObject<UpdateDynamicWebAgent>;
```

Defined in: [src/core/service-configuration/dynamic\_setup/web-agent-setup.ts:67](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/dynamic_setup/web-agent-setup.ts#L67)

Schema for updating an existing web agent configuration.

All fields are optional except id and keep no defaults. STT/TTS configurations use the update
variants, whose languageId and isCustomVoice keep no defaults.
