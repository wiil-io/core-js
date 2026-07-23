[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.85**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / TransitionTranslationSession

# Type Alias: TransitionTranslationSession

```ts
type TransitionTranslationSession = {
  id: string;
  status: TranslationSessionStatus;
  timestamp: number;
  reason?: string | null;
  durationInSeconds?: number | null;
  metadata?: Record<string, unknown> | null;
};
```

Defined in: src/core/conversation/translation-conversation/translation-session.schema.ts:101

Command for changing a translation session's lifecycle status.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | src/core/conversation/translation-conversation/translation-session.schema.ts:89 |
| <a id="status"></a> `status` | [`TranslationSessionStatus`](../enumerations/TranslationSessionStatus.md) | src/core/conversation/translation-conversation/translation-session.schema.ts:90 |
| <a id="timestamp"></a> `timestamp` | `number` | src/core/conversation/translation-conversation/translation-session.schema.ts:91 |
| <a id="reason"></a> `reason?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-session.schema.ts:92 |
| <a id="durationinseconds"></a> `durationInSeconds?` | `number` \| `null` | src/core/conversation/translation-conversation/translation-session.schema.ts:93 |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `unknown`\> \| `null` | src/core/conversation/translation-conversation/translation-session.schema.ts:94 |
