[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / UpdateDynamicSTTModelConfigurationSchema

# Variable: UpdateDynamicSTTModelConfigurationSchema

```ts
const UpdateDynamicSTTModelConfigurationSchema: ZodObject<UpdateDynamicSTTModelConfiguration>;
```

Defined in: [src/core/service-configuration/base-agent-setup.ts:102](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/base-agent-setup.ts#L102)

Speech-to-text model configuration accepted when updating a dynamic agent.

Same fields as [DynamicSTTModelConfigurationSchema](DynamicSTTModelConfigurationSchema.md) without defaults, so an omitted
languageId leaves the stored value unchanged.
