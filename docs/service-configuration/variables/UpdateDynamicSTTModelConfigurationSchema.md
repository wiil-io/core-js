[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / UpdateDynamicSTTModelConfigurationSchema

# Variable: UpdateDynamicSTTModelConfigurationSchema

```ts
const UpdateDynamicSTTModelConfigurationSchema: ZodObject<UpdateDynamicSTTModelConfiguration>;
```

Defined in: [src/core/service-configuration/base-agent-setup.ts:102](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/base-agent-setup.ts#L102)

Speech-to-text model configuration accepted when updating a dynamic agent.

Same fields as [DynamicSTTModelConfigurationSchema](DynamicSTTModelConfigurationSchema.md) without defaults, so an omitted
languageId leaves the stored value unchanged.
