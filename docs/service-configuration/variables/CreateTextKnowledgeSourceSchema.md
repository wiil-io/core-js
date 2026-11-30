[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / CreateTextKnowledgeSourceSchema

# Variable: CreateTextKnowledgeSourceSchema

```ts
const CreateTextKnowledgeSourceSchema: ZodObject<CreateTextKnowledgeSource>;
```

Defined in: [src/core/service-configuration/knowledge.schema.ts:141](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/knowledge.schema.ts#L141)

Zod schema for creating a knowledge source from raw text content.

Accepts only caller-supplied fields â€” the raw text and optional naming/metadata. All storage,
processing, tier, and tracking fields are assigned by the system during ingestion. Text knowledge
sources are ingested and stored as `CORPUS`-type knowledge sources.
