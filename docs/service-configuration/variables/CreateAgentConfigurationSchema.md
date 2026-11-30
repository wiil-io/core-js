[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / CreateAgentConfigurationSchema

# Variable: CreateAgentConfigurationSchema

```ts
const CreateAgentConfigurationSchema: ZodObject<CreateAgentConfiguration>;
```

Defined in: [src/core/service-configuration/agent-config.schema.ts:137](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/agent-config.schema.ts#L137)

Zod schema for creating a new agent configuration.

Omits auto-generated fields (id, timestamps, model) and the read-only
`call_transfer_config` wiring.

## Example

```typescript
const newAgent: CreateAgentConfiguration = {
  modelId: 'YUSI21217J1',
  name: 'James',
  defaultFunctionState: LLMType.MULTI_MODE,
  usesWiilSupportModel: true,
  instructionConfigurationId: '789*',
  assistantType: AssistantType.WEB,
  requiredModelConfig: {
    voiceId: 'rachel',
    languageId: 'en-US'
  },
  metadata: { team: 'sales' }
};
```
