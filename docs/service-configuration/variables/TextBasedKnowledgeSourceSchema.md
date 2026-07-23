[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.85**](../../README.md)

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

Defined in: [src/core/service-configuration/base-agent-setup.ts:18](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/service-configuration/base-agent-setup.ts#L18)

## Deprecated

Use [CreateTextKnowledgeSourceSchema](CreateTextKnowledgeSourceSchema.md) from `knowledge.schema` instead.
Retained as an alias for backward compatibility.
