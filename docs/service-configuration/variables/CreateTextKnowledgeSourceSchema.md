[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.86**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / CreateTextKnowledgeSourceSchema

# Variable: CreateTextKnowledgeSourceSchema

```ts
const CreateTextKnowledgeSourceSchema: ZodObject<CreateTextKnowledgeSource>;
```

Defined in: [src/core/service-configuration/knowledge.schema.ts:133](https://github.com/wiil-io/core-js/blob/30793649b5622aaac9a74cee0ec7a703cbadbd5d/src/core/service-configuration/knowledge.schema.ts#L133)

Zod schema for creating a knowledge source from raw text content.

Accepts only caller-supplied fields — the raw text and optional naming/metadata. All storage,
processing, tier, and tracking fields are assigned by the system during ingestion. Text knowledge
sources are ingested and stored as `CORPUS`-type knowledge sources.
