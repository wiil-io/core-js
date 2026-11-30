[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / CreateInstructionConfigurationSchema

# Variable: CreateInstructionConfigurationSchema

```ts
const CreateInstructionConfigurationSchema: ZodObject<CreateInstructionConfiguration>;
```

Defined in: [src/core/service-configuration/instruction-config.schema.ts:128](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/instruction-config.schema.ts#L128)

Zod schema for creating a new instruction configuration.

Omits auto-generated fields (id, timestamps) and the read-only fields (knowledgeSources,
activeDeployments, isSystemManaged) that are populated by the system.

## Example

```typescript
const newInstruction: CreateInstructionConfiguration = {
  instructionName: 'sales-agent',
  role: 'Sales Representative',
  introductionMessage: 'Hi! I can help you find the perfect solution.',
  instructions: 'You are a knowledgeable sales agent...',
  guardrails: 'Always be honest about product capabilities...',
  supportedServices: [BusinessSupportServices.PRODUCT_ORDER_MANAGEMENT],
  knowledgeSourceIds: ['123*'],
  isTemplate: false,
  isPrimary: false
};
```
