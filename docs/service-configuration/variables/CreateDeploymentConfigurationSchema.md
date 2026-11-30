[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / CreateDeploymentConfigurationSchema

# Variable: CreateDeploymentConfigurationSchema

```ts
const CreateDeploymentConfigurationSchema: ZodObject<CreateDeploymentConfiguration>;
```

Defined in: [src/core/service-configuration/deployment-config.schema.ts:132](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/deployment-config.schema.ts#L132)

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
