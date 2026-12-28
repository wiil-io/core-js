[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / CreateTextKnowledgeSourceSchema

# Variable: CreateTextKnowledgeSourceSchema

```ts
const CreateTextKnowledgeSourceSchema: ZodObject<CreateTextKnowledgeSource>;
```

Defined in: [src/core/service-configuration/knowledge.schema.ts:141](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/knowledge.schema.ts#L141)

Zod schema for creating a knowledge source from raw text content.

Accepts only caller-supplied fields â€” the raw text and optional naming/metadata. All storage,
processing, tier, and tracking fields are assigned by the system during ingestion. Text knowledge
sources are ingested and stored as `CORPUS`-type knowledge sources.
