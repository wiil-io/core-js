[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / UpdateDynamicWebAgentSchema

# Variable: UpdateDynamicWebAgentSchema

```ts
const UpdateDynamicWebAgentSchema: ZodObject<UpdateDynamicWebAgent>;
```

Defined in: [src/core/service-configuration/dynamic\_setup/web-agent-setup.ts:67](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/dynamic_setup/web-agent-setup.ts#L67)

Schema for updating an existing web agent configuration.

All fields are optional except id and keep no defaults. STT/TTS configurations use the update
variants, whose languageId and isCustomVoice keep no defaults.
