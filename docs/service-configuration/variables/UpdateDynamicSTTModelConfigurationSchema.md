[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / UpdateDynamicSTTModelConfigurationSchema

# Variable: UpdateDynamicSTTModelConfigurationSchema

```ts
const UpdateDynamicSTTModelConfigurationSchema: ZodObject<UpdateDynamicSTTModelConfiguration>;
```

Defined in: [src/core/service-configuration/base-agent-setup.ts:102](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/base-agent-setup.ts#L102)

Speech-to-text model configuration accepted when updating a dynamic agent.

Same fields as [DynamicSTTModelConfigurationSchema](DynamicSTTModelConfigurationSchema.md) without defaults, so an omitted
languageId leaves the stored value unchanged.
