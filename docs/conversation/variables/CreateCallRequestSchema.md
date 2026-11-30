[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / CreateCallRequestSchema

# Variable: CreateCallRequestSchema

```ts
const CreateCallRequestSchema: ZodObject<CreateCallRequest>;
```

Defined in: [src/core/conversation/outbound-call.schema.ts:124](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/conversation/outbound-call.schema.ts#L124)

Schema for creating a new call request.

Omits auto-generated fields and the system-managed retry counter, and requires at
least one caller source: `phoneConfigurationId`, `from`, or `agentConfigurationId`.
