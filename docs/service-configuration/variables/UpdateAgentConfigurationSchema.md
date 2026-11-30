[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / UpdateAgentConfigurationSchema

# Variable: UpdateAgentConfigurationSchema

```ts
const UpdateAgentConfigurationSchema: ZodObject<UpdateAgentConfiguration>;
```

Defined in: [src/core/service-configuration/agent-config.schema.ts:171](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/agent-config.schema.ts#L171)

Zod schema for updating an existing agent configuration.

All fields from CreateAgentConfigurationSchema are optional (partial) and keep no defaults,
with the id field required to identify the configuration to update. `assistantType` is fixed at
creation and cannot be updated.

## Example

```typescript
const updatePayload: UpdateAgentConfiguration = {
  id: '123*',
  name: 'Alex',
  metadata: { team: 'enterprise-sales' }
};
```
