[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.85**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / TranslationParticipant

# Type Alias: TranslationParticipant

```ts
type TranslationParticipant = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  translationSessionId: string;
  externalParticipantId?: string | null;
  displayName?: string | null;
  role: TranslationParticipantRole;
  language: string;
  metadata?: Record<string, unknown> | null;
};
```

Defined in: src/core/conversation/translation-conversation/translation-participant.schema.ts:52

A participant in a translation session.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/base.schema.ts#L10) |
| <a id="translationsessionid"></a> `translationSessionId` | `string` | src/core/conversation/translation-conversation/translation-participant.schema.ts:27 |
| <a id="externalparticipantid"></a> `externalParticipantId?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-participant.schema.ts:28 |
| <a id="displayname"></a> `displayName?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-participant.schema.ts:29 |
| <a id="role"></a> `role` | [`TranslationParticipantRole`](../enumerations/TranslationParticipantRole.md) | src/core/conversation/translation-conversation/translation-participant.schema.ts:30 |
| <a id="language"></a> `language` | `string` | src/core/conversation/translation-conversation/translation-participant.schema.ts:31 |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `unknown`\> \| `null` | src/core/conversation/translation-conversation/translation-participant.schema.ts:32 |
