[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / DeploymentConfigurationSchema

# Variable: DeploymentConfigurationSchema

```ts
const DeploymentConfigurationSchema: ZodObject<DeploymentConfiguration>;
```

Defined in: [src/core/service-configuration/deployment-config.schema.ts:87](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/deployment-config.schema.ts#L87)

Zod schema for deployment configuration validation.

The Deployment Configuration is the central composition entity that brings together agent behavior,
instructions, and organizational context to create a deployable unit. It serves as the primary
entity that operators interact with when setting up new agent deployments.

## Remarks

**Architecture Context:**
- **Central Entity**: Primary composition point for all deployment components
- **Uses**: Agent Configuration (N:1), Instruction Configuration (N:1)
- **Associated With**: Project (N:1 for organizational grouping), optionally a business location
- **Has**: Deployment Channel (1:1 - each deployment exposes through exactly one channel)
- **Pattern**: Multi-channel deployments require separate Deployment Configurations per channel

**Provisioning Types:**
- **direct**: Agent processes interactions directly without additional chains
- **chained**: Uses a provisioning chain (STT â†’ Agent â†’ TTS) for voice processing

**Deployment Lifecycle (`deploymentStatus`):**
- **pending**: Created but not yet activated
- **active**: Operational and accepting interactions
- **paused**: Temporarily paused
- **archived**: Retired

## Example

```typescript
const deployment: DeploymentConfiguration = {
  id: '123*',
  projectId: '456*',
  locationId: null,
  deploymentChannelId: 'abc*',
  deploymentName: 'Production Customer Support',
  agentConfigurationId: 'def*',
  instructionConfigurationId: 'ghi*',
  deploymentStatus: DeploymentStatus.ACTIVE,
  provisioningType: DeploymentProvisioningType.DIRECT,
  isActive: true,
  widgetFaqs: ['faq_hours', 'faq_booking'],
  supportDataCatalog: false,
  createdAt: Date.now(),
  updatedAt: Date.now()
};
```
