[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.86**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / SystemMessageSchema

# ~~Variable: SystemMessageSchema~~

```ts
const SystemMessageSchema: ZodObject<SystemMessage>;
```

Defined in: [src/core/conversation/conversation-message.schema.ts:194](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/conversation/conversation-message.schema.ts#L194)

System message schema.

Represents system-generated messages for tracking conversation events such as
handovers, agent joins/leaves, and transfers. Not directly visible to users
but recorded for audit trails and conversation state tracking.

## Deprecated

No longer supported; scheduled for removal in a future major version.
