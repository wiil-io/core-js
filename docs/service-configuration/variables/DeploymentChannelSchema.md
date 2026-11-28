[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / DeploymentChannelSchema

# Variable: DeploymentChannelSchema

```ts
const DeploymentChannelSchema: ZodIntersection<DeploymentChannelType>;
```

Defined in: [src/core/service-configuration/interaction-channels.schema.ts:387](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/interaction-channels.schema.ts#L387)

Zod schema for a deployment channel.

Common channel fields intersected with a union discriminated by `deploymentType`, so each
channel carries the identifier format and configuration of its own type.

## Remarks

**Architecture Context:**
- **Relationship**: 1:1 with Deployment Configuration (each deployment has exactly one channel)
- **Pattern**: Multi-channel deployments require separate Deployment Configurations per channel
