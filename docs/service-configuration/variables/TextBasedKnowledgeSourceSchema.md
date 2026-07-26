[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.86**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / TextBasedKnowledgeSourceSchema

# ~~Variable: TextBasedKnowledgeSourceSchema~~

```ts
const TextBasedKnowledgeSourceSchema: ZodObject<{
  name: ZodOptional<ZodNullable<ZodString>>;
  content: ZodString;
  metadata: ZodOptional<ZodRecord<ZodString, ZodAny>>;
}, $strip> = CreateTextKnowledgeSourceSchema;
```

Defined in: [src/core/service-configuration/base-agent-setup.ts:18](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/service-configuration/base-agent-setup.ts#L18)

## Deprecated

Use [CreateTextKnowledgeSourceSchema](CreateTextKnowledgeSourceSchema.md) from `knowledge.schema` instead.
Retained as an alias for backward compatibility.
