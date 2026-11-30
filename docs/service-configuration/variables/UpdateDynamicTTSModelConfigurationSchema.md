[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / UpdateDynamicTTSModelConfigurationSchema

# Variable: UpdateDynamicTTSModelConfigurationSchema

```ts
const UpdateDynamicTTSModelConfigurationSchema: ZodObject<UpdateDynamicTTSModelConfiguration>;
```

Defined in: [src/core/service-configuration/base-agent-setup.ts:110](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/base-agent-setup.ts#L110)

Text-to-speech model configuration accepted when updating a dynamic agent.

Same fields as [DynamicTTSModelConfigurationSchema](DynamicTTSModelConfigurationSchema.md) without defaults, so an omitted
languageId or isCustomVoice leaves the stored value unchanged.
