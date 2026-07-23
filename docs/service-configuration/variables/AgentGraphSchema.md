[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.85**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / AgentGraphSchema

# Variable: AgentGraphSchema

```ts
const AgentGraphSchema: ZodObject<AgentGraph>;
```

Defined in: [src/core/service-configuration/agent-graph.schema.ts:42](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/agent-graph.schema.ts#L42)

Full read-only agent graph.

Root: AgentConfiguration
  ├── instruction: InstructionConfiguration
  │     └── knowledgeSources: KnowledgeSource[]
  └── deployments: AgentDeploymentNode[]
        └── channel: DeploymentChannel
