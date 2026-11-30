[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / AgentInfo

# Type Alias: AgentInfo

```ts
type AgentInfo = {
  id: string;
  name: string;
  modelId: string;
  textProcessingModelId?: string | null;
  defaultFunctionState: LLMType;
  createdAt?: number | null;
  instructionConfigurationId: string;
};
```

Defined in: [src/core/service-configuration/agent-config.schema.ts:200](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/agent-config.schema.ts#L200)

Type definition for the lightweight agent reference.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/service-configuration/agent-config.schema.ts:188](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/agent-config.schema.ts#L188) |
| <a id="name"></a> `name` | `string` | [src/core/service-configuration/agent-config.schema.ts:189](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/agent-config.schema.ts#L189) |
| <a id="modelid"></a> `modelId` | `string` | [src/core/service-configuration/agent-config.schema.ts:190](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/agent-config.schema.ts#L190) |
| <a id="textprocessingmodelid"></a> `textProcessingModelId?` | `string` \| `null` | [src/core/service-configuration/agent-config.schema.ts:191](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/agent-config.schema.ts#L191) |
| <a id="defaultfunctionstate"></a> `defaultFunctionState` | [`LLMType`](../../type-definitions/enumerations/LLMType.md) | [src/core/service-configuration/agent-config.schema.ts:192](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/agent-config.schema.ts#L192) |
| <a id="createdat"></a> `createdAt?` | `number` \| `null` | [src/core/service-configuration/agent-config.schema.ts:193](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/agent-config.schema.ts#L193) |
| <a id="instructionconfigurationid"></a> `instructionConfigurationId` | `string` | [src/core/service-configuration/agent-config.schema.ts:194](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/agent-config.schema.ts#L194) |
