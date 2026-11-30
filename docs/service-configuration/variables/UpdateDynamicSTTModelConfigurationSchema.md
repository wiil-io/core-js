[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / UpdateDynamicSTTModelConfigurationSchema

# Variable: UpdateDynamicSTTModelConfigurationSchema

```ts
const UpdateDynamicSTTModelConfigurationSchema: ZodObject<UpdateDynamicSTTModelConfiguration>;
```

Defined in: [src/core/service-configuration/base-agent-setup.ts:102](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/base-agent-setup.ts#L102)

Speech-to-text model configuration accepted when updating a dynamic agent.

Same fields as [DynamicSTTModelConfigurationSchema](DynamicSTTModelConfigurationSchema.md) without defaults, so an omitted
languageId leaves the stored value unchanged.
