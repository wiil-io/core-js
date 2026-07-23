[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.85**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / TranslationSessionInitiatorRequest

# Type Alias: TranslationSessionInitiatorRequest

```ts
type TranslationSessionInitiatorRequest = {
  language: string;
  displayName?: string | null;
  externalParticipantId: string;
};
```

Defined in: src/core/conversation/translation-conversation/translation-request.schema.ts:62

Initiating participant details supplied when requesting a translation session.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="language"></a> `language` | `string` | src/core/conversation/translation-conversation/translation-request.schema.ts:18 |
| <a id="displayname"></a> `displayName?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-request.schema.ts:19 |
| <a id="externalparticipantid"></a> `externalParticipantId` | `string` | src/core/conversation/translation-conversation/translation-request.schema.ts:26 |
