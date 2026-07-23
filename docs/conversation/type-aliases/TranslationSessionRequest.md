[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.85**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / TranslationSessionRequest

# Type Alias: TranslationSessionRequest

```ts
type TranslationSessionRequest = {
  projectId?: string | null;
  externalSessionId?: string | null;
  translationConfigId?: string | null;
  direction: TranslationDirection;
  initiator: {
     language: string;
     displayName?: string | null;
     externalParticipantId: string;
  };
  participant: {
     externalParticipantId?: string | null;
     language: string;
     displayName?: string | null;
  };
};
```

Defined in: src/core/conversation/translation-conversation/translation-request.schema.ts:63

Request to create a two-party translation session.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="projectid"></a> `projectId?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-request.schema.ts:33 |
| <a id="externalsessionid"></a> `externalSessionId?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-request.schema.ts:34 |
| <a id="translationconfigid"></a> `translationConfigId?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-request.schema.ts:35 |
| <a id="direction"></a> `direction` | [`TranslationDirection`](../../type-definitions/enumerations/TranslationDirection.md) | src/core/conversation/translation-conversation/translation-request.schema.ts:36 |
| <a id="initiator"></a> `initiator` | \{ `language`: `string`; `displayName?`: `string` \| `null`; `externalParticipantId`: `string`; \} | src/core/conversation/translation-conversation/translation-request.schema.ts:37 |
| `initiator.language` | `string` | src/core/conversation/translation-conversation/translation-request.schema.ts:18 |
| `initiator.displayName?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-request.schema.ts:19 |
| `initiator.externalParticipantId` | `string` | src/core/conversation/translation-conversation/translation-request.schema.ts:26 |
| <a id="participant"></a> `participant` | \{ `externalParticipantId?`: `string` \| `null`; `language`: `string`; `displayName?`: `string` \| `null`; \} | src/core/conversation/translation-conversation/translation-request.schema.ts:38 |
| `participant.externalParticipantId?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-request.schema.ts:17 |
| `participant.language` | `string` | src/core/conversation/translation-conversation/translation-request.schema.ts:18 |
| `participant.displayName?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-request.schema.ts:19 |
