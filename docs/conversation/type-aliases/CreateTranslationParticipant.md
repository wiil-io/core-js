[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.85**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / CreateTranslationParticipant

# Type Alias: CreateTranslationParticipant

```ts
type CreateTranslationParticipant = {
  translationSessionId: string;
  externalParticipantId?: string | null;
  displayName?: string | null;
  role: TranslationParticipantRole;
  language: string;
  metadata?: Record<string, unknown> | null;
};
```

Defined in: src/core/conversation/translation-conversation/translation-participant.schema.ts:53

Creation payload for a new translation participant.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="translationsessionid"></a> `translationSessionId` | `string` | src/core/conversation/translation-conversation/translation-participant.schema.ts:27 |
| <a id="externalparticipantid"></a> `externalParticipantId?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-participant.schema.ts:28 |
| <a id="displayname"></a> `displayName?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-participant.schema.ts:29 |
| <a id="role"></a> `role` | [`TranslationParticipantRole`](../enumerations/TranslationParticipantRole.md) | src/core/conversation/translation-conversation/translation-participant.schema.ts:30 |
| <a id="language"></a> `language` | `string` | src/core/conversation/translation-conversation/translation-participant.schema.ts:31 |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `unknown`\> \| `null` | src/core/conversation/translation-conversation/translation-participant.schema.ts:32 |
