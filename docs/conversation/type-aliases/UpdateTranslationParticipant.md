[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.85**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / UpdateTranslationParticipant

# Type Alias: UpdateTranslationParticipant

```ts
type UpdateTranslationParticipant = {
  displayName?: string | null;
  language?: string;
  metadata?: Record<string, unknown> | null;
  id: string;
};
```

Defined in: src/core/conversation/translation-conversation/translation-participant.schema.ts:54

Mutable participant fields; session ownership, external identity, and role are immutable.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="displayname"></a> `displayName?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-participant.schema.ts:29 |
| <a id="language"></a> `language?` | `string` | src/core/conversation/translation-conversation/translation-participant.schema.ts:31 |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `unknown`\> \| `null` | src/core/conversation/translation-conversation/translation-participant.schema.ts:32 |
| <a id="id"></a> `id` | `string` | src/core/conversation/translation-conversation/translation-participant.schema.ts:49 |
