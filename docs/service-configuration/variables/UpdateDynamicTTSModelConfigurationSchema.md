[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / UpdateDynamicTTSModelConfigurationSchema

# Variable: UpdateDynamicTTSModelConfigurationSchema

```ts
const UpdateDynamicTTSModelConfigurationSchema: ZodObject<UpdateDynamicTTSModelConfiguration>;
```

Defined in: [src/core/service-configuration/base-agent-setup.ts:110](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/base-agent-setup.ts#L110)

Text-to-speech model configuration accepted when updating a dynamic agent.

Same fields as [DynamicTTSModelConfigurationSchema](DynamicTTSModelConfigurationSchema.md) without defaults, so an omitted
languageId or isCustomVoice leaves the stored value unchanged.
