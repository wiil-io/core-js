[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / UpdateDynamicSTTModelConfiguration

# Type Alias: UpdateDynamicSTTModelConfiguration

```ts
type UpdateDynamicSTTModelConfiguration = {
  providerType: SupportedProprietor;
  providerModelId: string;
  languageId?: string;
};
```

Defined in: [src/core/service-configuration/base-agent-setup.ts:151](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/base-agent-setup.ts#L151)

Speech-to-text model configuration accepted when updating a dynamic agent.

Same fields as [DynamicSTTModelConfigurationSchema](../variables/DynamicSTTModelConfigurationSchema.md) without defaults, so an omitted
languageId leaves the stored value unchanged.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="providertype"></a> `providerType` | [`SupportedProprietor`](../../type-definitions/enumerations/SupportedProprietor.md) | [src/core/service-configuration/base-agent-setup.ts:62](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/base-agent-setup.ts#L62) |
| <a id="providermodelid"></a> `providerModelId` | `string` | [src/core/service-configuration/base-agent-setup.ts:63](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/base-agent-setup.ts#L63) |
| <a id="languageid"></a> `languageId?` | `string` | [src/core/service-configuration/base-agent-setup.ts:75](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/base-agent-setup.ts#L75) |
