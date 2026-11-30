[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / BusinessCallRequestSchema

# Variable: BusinessCallRequestSchema

```ts
const BusinessCallRequestSchema: ZodObject<BusinessCallRequest>;
```

Defined in: [src/core/conversation/outbound-call.schema.ts:76](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/conversation/outbound-call.schema.ts#L76)

Business call request schema.

## Remarks

A call needs a caller source. When creating a call request, provide at least one of
`phoneConfigurationId`, `from`, or `agentConfigurationId` (an agent configuration with an
associated phone configuration). `CreateCallRequestSchema` enforces this rule.
