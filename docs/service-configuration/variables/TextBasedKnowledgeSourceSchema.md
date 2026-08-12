[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.87**](../../README.md)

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

Defined in: [src/core/service-configuration/base-agent-setup.ts:18](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/service-configuration/base-agent-setup.ts#L18)

## Deprecated

Use [CreateTextKnowledgeSourceSchema](CreateTextKnowledgeSourceSchema.md) from `knowledge.schema` instead.
Retained as an alias for backward compatibility.
