[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.85**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / TranslationSessionStateHistory

# Type Alias: TranslationSessionStateHistory

```ts
type TranslationSessionStateHistory = {
  status: TranslationSessionStatus;
  timestamp: number;
  reason?: string | null;
  metadata?: Record<string, unknown> | null;
};
```

Defined in: src/core/conversation/translation-conversation/translation-session.schema.ts:97

A single lifecycle transition entry in a session's ordered state history.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="status"></a> `status` | [`TranslationSessionStatus`](../enumerations/TranslationSessionStatus.md) | src/core/conversation/translation-conversation/translation-session.schema.ts:33 |
| <a id="timestamp"></a> `timestamp` | `number` | src/core/conversation/translation-conversation/translation-session.schema.ts:34 |
| <a id="reason"></a> `reason?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-session.schema.ts:35 |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `unknown`\> \| `null` | src/core/conversation/translation-conversation/translation-session.schema.ts:36 |
