[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.85**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / CreateTranslationSession

# Type Alias: CreateTranslationSession

```ts
type CreateTranslationSession = {
  projectId?: string | null;
  externalInitiatorId: string;
  externalSessionId?: string | null;
  translationConfigId?: string | null;
  sdrtnId?: string | null;
  direction: TranslationDirection;
  metadata?: Record<string, unknown> | null;
};
```

Defined in: src/core/conversation/translation-conversation/translation-session.schema.ts:99

Creation payload for a new translation session.
Lifecycle and derived fields are set by the system, not the caller.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="projectid"></a> `projectId?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-session.schema.ts:43 |
| <a id="externalinitiatorid"></a> `externalInitiatorId` | `string` | src/core/conversation/translation-conversation/translation-session.schema.ts:44 |
| <a id="externalsessionid"></a> `externalSessionId?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-session.schema.ts:45 |
| <a id="translationconfigid"></a> `translationConfigId?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-session.schema.ts:46 |
| <a id="sdrtnid"></a> `sdrtnId?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-session.schema.ts:47 |
| <a id="direction"></a> `direction` | [`TranslationDirection`](../../type-definitions/enumerations/TranslationDirection.md) | src/core/conversation/translation-conversation/translation-session.schema.ts:48 |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `unknown`\> \| `null` | src/core/conversation/translation-conversation/translation-session.schema.ts:55 |
