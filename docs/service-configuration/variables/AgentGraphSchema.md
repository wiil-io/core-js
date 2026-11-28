[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / AgentGraphSchema

# Variable: AgentGraphSchema

```ts
const AgentGraphSchema: ZodObject<AgentGraph>;
```

Defined in: [src/core/service-configuration/agent-graph.schema.ts:42](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/agent-graph.schema.ts#L42)

Full read-only agent graph.

Root: AgentConfiguration
  ├── instruction: InstructionConfiguration
  │     └── knowledgeSources: KnowledgeSource[]
  └── deployments: AgentDeploymentNode[]
        └── channel: DeploymentChannel
