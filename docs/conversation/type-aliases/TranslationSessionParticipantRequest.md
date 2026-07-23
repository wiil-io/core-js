[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.85**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / TranslationSessionParticipantRequest

# Type Alias: TranslationSessionParticipantRequest

```ts
type TranslationSessionParticipantRequest = {
  externalParticipantId?: string | null;
  language: string;
  displayName?: string | null;
};
```

Defined in: src/core/conversation/translation-conversation/translation-request.schema.ts:61

Participant details supplied when requesting a translation session.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="externalparticipantid"></a> `externalParticipantId?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-request.schema.ts:17 |
| <a id="language"></a> `language` | `string` | src/core/conversation/translation-conversation/translation-request.schema.ts:18 |
| <a id="displayname"></a> `displayName?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-request.schema.ts:19 |
