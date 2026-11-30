[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / CreateCallRequestSchema

# Variable: CreateCallRequestSchema

```ts
const CreateCallRequestSchema: ZodObject<CreateCallRequest>;
```

Defined in: [src/core/conversation/outbound-call.schema.ts:124](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/conversation/outbound-call.schema.ts#L124)

Schema for creating a new call request.

Omits auto-generated fields and the system-managed retry counter, and requires at
least one caller source: `phoneConfigurationId`, `from`, or `agentConfigurationId`.
