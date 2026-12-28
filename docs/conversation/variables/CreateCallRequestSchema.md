[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / CreateCallRequestSchema

# Variable: CreateCallRequestSchema

```ts
const CreateCallRequestSchema: ZodObject<CreateCallRequest>;
```

Defined in: [src/core/conversation/outbound-call.schema.ts:124](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/conversation/outbound-call.schema.ts#L124)

Schema for creating a new call request.

Omits auto-generated fields and the system-managed retry counter, and requires at
least one caller source: `phoneConfigurationId`, `from`, or `agentConfigurationId`.
