[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / AgentConfigurationSchema

# Variable: AgentConfigurationSchema

```ts
const AgentConfigurationSchema: ZodObject<AgentConfiguration>;
```

Defined in: [src/core/service-configuration/agent-config.schema.ts:82](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/agent-config.schema.ts#L82)

Zod schema for Agent Configuration validation.

Agent Configurations define the core behavior, capabilities, and personality of AI agents in the
Service Configuration architecture. They are designed to be reusable across multiple deployments,
with each agent governed by an Instruction Configuration (1:N relationship). Multiple Agent
Configurations can share the same Instruction Configuration for consistent behavioral guidelines.

## Remarks

**Architecture Context:**
- **Managed By**: Service Configuration (lifecycle management)
- **Used By**: Deployment Configurations (N:1 - multiple deployments can use the same agent)
- **Associated With**: Instruction Configuration (1:N - one instruction set can govern multiple agents)
- **References**: Wiil Support Model Registry (via modelId)
- **Reusability**: Designed to be reused across multiple deployments with different channels

**Call transfer:** `call_transfer_config` is read-only. It lists the handover destinations the
agent is wired to, resolved from the agent's handover policy assignments, and is never accepted
on create or update.

## Example

```typescript
const agentConfig: AgentConfiguration = {
  id: '123*',
  modelId: 'YUSI21217J1',
  name: 'Sarah',
  defaultFunctionState: LLMType.MULTI_MODE,
  usesWiilSupportModel: true,
  isDefault: false,
  useCustomModel: false,
  instructionConfigurationId: '456*',
  assistantType: AssistantType.PHONE,
  enableAutomaticLanguageSwitch: true,
  supportLanguages: ['en-US', 'es-US'],
  call_transfer_config: [
    { bridgeId: 'bridge_sales_desk', destinationType: HandoverDestinationType.HUMAN_UNIT }
  ],
  metadata: { department: 'support' },
  createdAt: Date.now(),
  updatedAt: Date.now()
};
```
