[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / UpdateDynamicSTTModelConfigurationSchema

# Variable: UpdateDynamicSTTModelConfigurationSchema

```ts
const UpdateDynamicSTTModelConfigurationSchema: ZodObject<UpdateDynamicSTTModelConfiguration>;
```

Defined in: [src/core/service-configuration/base-agent-setup.ts:102](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/base-agent-setup.ts#L102)

Speech-to-text model configuration accepted when updating a dynamic agent.

Same fields as [DynamicSTTModelConfigurationSchema](DynamicSTTModelConfigurationSchema.md) without defaults, so an omitted
languageId leaves the stored value unchanged.
