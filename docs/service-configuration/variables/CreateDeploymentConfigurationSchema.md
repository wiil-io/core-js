[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / CreateDeploymentConfigurationSchema

# Variable: CreateDeploymentConfigurationSchema

```ts
const CreateDeploymentConfigurationSchema: ZodObject<CreateDeploymentConfiguration>;
```

Defined in: [src/core/service-configuration/deployment-config.schema.ts:132](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/deployment-config.schema.ts#L132)

Zod schema for creating a new deployment configuration.

Omits auto-generated fields, populated relations, read-only fields and the status/provisioning
fields set by the platform. New deployments start in the 'pending' status with 'direct'
provisioning.

## Example

```typescript
const newDeployment: CreateDeploymentConfiguration = {
  projectId: '456*',
  deploymentChannelId: 'abc*',
  deploymentName: 'Website Support',
  agentConfigurationId: 'def*',
  instructionConfigurationId: 'ghi*',
  isActive: true,
  supportDataCatalog: false
};
```
