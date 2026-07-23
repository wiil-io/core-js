[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.85**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / CreateTranslationTranscriptEntry

# Type Alias: CreateTranslationTranscriptEntry

```ts
type CreateTranslationTranscriptEntry = {
  translationSessionId: string;
  sequenceNumber: number;
  speakerParticipantId: string;
  targetParticipantId: string;
  sourceText: string;
  translatedText: string;
  sourceLanguage: string;
  targetLanguage: string;
  provisioningConfigId: string;
  timestamp: number;
  metadata?: Record<string, unknown> | null;
};
```

Defined in: src/core/conversation/translation-conversation/translation-transcript-entry.schema.ts:37

Creation payload for a new translation transcript entry.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="translationsessionid"></a> `translationSessionId` | `string` | src/core/conversation/translation-conversation/translation-transcript-entry.schema.ts:17 |
| <a id="sequencenumber"></a> `sequenceNumber` | `number` | src/core/conversation/translation-conversation/translation-transcript-entry.schema.ts:18 |
| <a id="speakerparticipantid"></a> `speakerParticipantId` | `string` | src/core/conversation/translation-conversation/translation-transcript-entry.schema.ts:19 |
| <a id="targetparticipantid"></a> `targetParticipantId` | `string` | src/core/conversation/translation-conversation/translation-transcript-entry.schema.ts:20 |
| <a id="sourcetext"></a> `sourceText` | `string` | src/core/conversation/translation-conversation/translation-transcript-entry.schema.ts:21 |
| <a id="translatedtext"></a> `translatedText` | `string` | src/core/conversation/translation-conversation/translation-transcript-entry.schema.ts:22 |
| <a id="sourcelanguage"></a> `sourceLanguage` | `string` | src/core/conversation/translation-conversation/translation-transcript-entry.schema.ts:23 |
| <a id="targetlanguage"></a> `targetLanguage` | `string` | src/core/conversation/translation-conversation/translation-transcript-entry.schema.ts:24 |
| <a id="provisioningconfigid"></a> `provisioningConfigId` | `string` | src/core/conversation/translation-conversation/translation-transcript-entry.schema.ts:25 |
| <a id="timestamp"></a> `timestamp` | `number` | src/core/conversation/translation-conversation/translation-transcript-entry.schema.ts:26 |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `unknown`\> \| `null` | src/core/conversation/translation-conversation/translation-transcript-entry.schema.ts:27 |
