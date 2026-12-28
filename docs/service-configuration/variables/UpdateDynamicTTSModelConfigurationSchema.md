[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / UpdateDynamicTTSModelConfigurationSchema

# Variable: UpdateDynamicTTSModelConfigurationSchema

```ts
const UpdateDynamicTTSModelConfigurationSchema: ZodObject<UpdateDynamicTTSModelConfiguration>;
```

Defined in: [src/core/service-configuration/base-agent-setup.ts:110](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/base-agent-setup.ts#L110)

Text-to-speech model configuration accepted when updating a dynamic agent.

Same fields as [DynamicTTSModelConfigurationSchema](DynamicTTSModelConfigurationSchema.md) without defaults, so an omitted
languageId or isCustomVoice leaves the stored value unchanged.
