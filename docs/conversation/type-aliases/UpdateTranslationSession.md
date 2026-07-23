[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.85**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / UpdateTranslationSession

# Type Alias: UpdateTranslationSession

```ts
type UpdateTranslationSession = {
  projectId?: string | null;
  sdrtnId?: string | null;
  summary?: string | null;
  metadata?: Record<string, unknown> | null;
  id: string;
};
```

Defined in: src/core/conversation/translation-conversation/translation-session.schema.ts:100

Mutable translation session fields; identity and lifecycle are changed through
dedicated operations (see [TransitionTranslationSessionSchema](../variables/TransitionTranslationSessionSchema.md)).

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="projectid"></a> `projectId?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-session.schema.ts:43 |
| <a id="sdrtnid"></a> `sdrtnId?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-session.schema.ts:47 |
| <a id="summary"></a> `summary?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-session.schema.ts:53 |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `unknown`\> \| `null` | src/core/conversation/translation-conversation/translation-session.schema.ts:55 |
| <a id="id"></a> `id` | `string` | src/core/conversation/translation-conversation/translation-session.schema.ts:82 |
