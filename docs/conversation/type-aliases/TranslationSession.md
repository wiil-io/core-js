[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.85**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / TranslationSession

# Type Alias: TranslationSession

```ts
type TranslationSession = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  projectId?: string | null;
  externalInitiatorId: string;
  externalSessionId?: string | null;
  translationConfigId?: string | null;
  sdrtnId?: string | null;
  direction: TranslationDirection;
  status: TranslationSessionStatus;
  startedAt?: number | null;
  endedAt?: number | null;
  durationInSeconds?: number | null;
  summary?: string | null;
  stateHistory?:   | {
     status: TranslationSessionStatus;
     timestamp: number;
     reason?: string | null;
     metadata?: Record<string, unknown> | null;
   }[]
     | null;
  metadata?: Record<string, unknown> | null;
};
```

Defined in: src/core/conversation/translation-conversation/translation-session.schema.ts:98

Durable root for a participant-to-participant translation session.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/base.schema.ts#L10) |
| <a id="projectid"></a> `projectId?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-session.schema.ts:43 |
| <a id="externalinitiatorid"></a> `externalInitiatorId` | `string` | src/core/conversation/translation-conversation/translation-session.schema.ts:44 |
| <a id="externalsessionid"></a> `externalSessionId?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-session.schema.ts:45 |
| <a id="translationconfigid"></a> `translationConfigId?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-session.schema.ts:46 |
| <a id="sdrtnid"></a> `sdrtnId?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-session.schema.ts:47 |
| <a id="direction"></a> `direction` | [`TranslationDirection`](../../type-definitions/enumerations/TranslationDirection.md) | src/core/conversation/translation-conversation/translation-session.schema.ts:48 |
| <a id="status"></a> `status` | [`TranslationSessionStatus`](../enumerations/TranslationSessionStatus.md) | src/core/conversation/translation-conversation/translation-session.schema.ts:49 |
| <a id="startedat"></a> `startedAt?` | `number` \| `null` | src/core/conversation/translation-conversation/translation-session.schema.ts:50 |
| <a id="endedat"></a> `endedAt?` | `number` \| `null` | src/core/conversation/translation-conversation/translation-session.schema.ts:51 |
| <a id="durationinseconds"></a> `durationInSeconds?` | `number` \| `null` | src/core/conversation/translation-conversation/translation-session.schema.ts:52 |
| <a id="summary"></a> `summary?` | `string` \| `null` | src/core/conversation/translation-conversation/translation-session.schema.ts:53 |
| <a id="statehistory"></a> `stateHistory?` | \| \{ `status`: [`TranslationSessionStatus`](../enumerations/TranslationSessionStatus.md); `timestamp`: `number`; `reason?`: `string` \| `null`; `metadata?`: `Record`\<`string`, `unknown`\> \| `null`; \}[] \| `null` | src/core/conversation/translation-conversation/translation-session.schema.ts:54 |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `unknown`\> \| `null` | src/core/conversation/translation-conversation/translation-session.schema.ts:55 |
