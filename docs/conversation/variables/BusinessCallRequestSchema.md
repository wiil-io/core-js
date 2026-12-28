[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / BusinessCallRequestSchema

# Variable: BusinessCallRequestSchema

```ts
const BusinessCallRequestSchema: ZodObject<BusinessCallRequest>;
```

Defined in: [src/core/conversation/outbound-call.schema.ts:76](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/conversation/outbound-call.schema.ts#L76)

Business call request schema.

## Remarks

A call needs a caller source. When creating a call request, provide at least one of
`phoneConfigurationId`, `from`, or `agentConfigurationId` (an agent configuration with an
associated phone configuration). `CreateCallRequestSchema` enforces this rule.
