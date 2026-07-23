[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.85**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / TranslationSessionAccess

# Type Alias: TranslationSessionAccess

```ts
type TranslationSessionAccess = {
  translationSessionId: string;
  sdrtnId?: string | null;
  channelIdentifier: string;
  initiator: {
     participantId: string;
     accessId: string;
     token: string;
  };
  participant: {
     participantId: string;
     accessId: string;
     token: string;
  };
};
```

Defined in: src/core/conversation/translation-conversation/translation-request.schema.ts:65

Runtime access details returned after creating a translation session.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="translationsessionid"></a> `translationSessionId` | `string` | src/core/conversation/translation-conversation/translation-request.schema.ts:54 |
| <a id="sdrtnid"></a> `sdrtnId?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-request.schema.ts:55 |
| <a id="channelidentifier"></a> `channelIdentifier` | `string` | src/core/conversation/translation-conversation/translation-request.schema.ts:56 |
| <a id="initiator"></a> `initiator` | \{ `participantId`: `string`; `accessId`: `string`; `token`: `string`; \} | src/core/conversation/translation-conversation/translation-request.schema.ts:57 |
| `initiator.participantId` | `string` | src/core/conversation/translation-conversation/translation-request.schema.ts:45 |
| `initiator.accessId` | `string` | src/core/conversation/translation-conversation/translation-request.schema.ts:46 |
| `initiator.token` | `string` | src/core/conversation/translation-conversation/translation-request.schema.ts:47 |
| <a id="participant"></a> `participant` | \{ `participantId`: `string`; `accessId`: `string`; `token`: `string`; \} | src/core/conversation/translation-conversation/translation-request.schema.ts:58 |
| `participant.participantId` | `string` | src/core/conversation/translation-conversation/translation-request.schema.ts:45 |
| `participant.accessId` | `string` | src/core/conversation/translation-conversation/translation-request.schema.ts:46 |
| `participant.token` | `string` | src/core/conversation/translation-conversation/translation-request.schema.ts:47 |
