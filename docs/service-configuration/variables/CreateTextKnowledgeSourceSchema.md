[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.87**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / CreateTextKnowledgeSourceSchema

# Variable: CreateTextKnowledgeSourceSchema

```ts
const CreateTextKnowledgeSourceSchema: ZodObject<CreateTextKnowledgeSource>;
```

Defined in: [src/core/service-configuration/knowledge.schema.ts:133](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/service-configuration/knowledge.schema.ts#L133)

Zod schema for creating a knowledge source from raw text content.

Accepts only caller-supplied fields — the raw text and optional naming/metadata. All storage,
processing, tier, and tracking fields are assigned by the system during ingestion. Text knowledge
sources are ingested and stored as `CORPUS`-type knowledge sources.
