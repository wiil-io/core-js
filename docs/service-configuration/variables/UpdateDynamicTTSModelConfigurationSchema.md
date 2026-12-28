[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / UpdateDynamicTTSModelConfigurationSchema

# Variable: UpdateDynamicTTSModelConfigurationSchema

```ts
const UpdateDynamicTTSModelConfigurationSchema: ZodObject<UpdateDynamicTTSModelConfiguration>;
```

Defined in: [src/core/service-configuration/base-agent-setup.ts:110](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/service-configuration/base-agent-setup.ts#L110)

Text-to-speech model configuration accepted when updating a dynamic agent.

Same fields as [DynamicTTSModelConfigurationSchema](DynamicTTSModelConfigurationSchema.md) without defaults, so an omitted
languageId or isCustomVoice leaves the stored value unchanged.
