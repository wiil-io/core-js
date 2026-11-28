[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / EmailRequestFilters

# Interface: EmailRequestFilters

Defined in: [src/core/conversation/outbound-email.schema.ts:176](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-email.schema.ts#L176)

Email request filter options.
 EmailRequestFilters

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="search"></a> `search?` | `string` | Text search across subject | [src/core/conversation/outbound-email.schema.ts:178](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-email.schema.ts#L178) |
| <a id="emailrecordtype"></a> `emailRecordType?` | [`EmailRecordType`](../enumerations/EmailRecordType.md) | Filter by business purpose of the email | [src/core/conversation/outbound-email.schema.ts:180](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-email.schema.ts#L180) |
| <a id="emailconfigurationid"></a> `emailConfigurationId?` | `string` | Filter by email configuration ID | [src/core/conversation/outbound-email.schema.ts:182](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-email.schema.ts#L182) |
| <a id="configuredemailaddress"></a> `configuredEmailAddress?` | `string` | Filter by configured email address | [src/core/conversation/outbound-email.schema.ts:184](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-email.schema.ts#L184) |
| <a id="templateid"></a> `templateId?` | `string` | Filter by template ID | [src/core/conversation/outbound-email.schema.ts:186](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-email.schema.ts#L186) |
| <a id="status"></a> `status?` | [`EmailStatus`](../../type-definitions/enumerations/EmailStatus.md) | Filter by delivery status | [src/core/conversation/outbound-email.schema.ts:188](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-email.schema.ts#L188) |
| <a id="serviceconversationconfigid"></a> `serviceConversationConfigId?` | `string` | Filter by linked conversation ID | [src/core/conversation/outbound-email.schema.ts:190](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-email.schema.ts#L190) |
| <a id="scheduledatrange"></a> `scheduledAtRange?` | \{ `from?`: `number`; `to?`: `number`; \} | Filter by scheduled date range | [src/core/conversation/outbound-email.schema.ts:192](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-email.schema.ts#L192) |
| `scheduledAtRange.from?` | `number` | - | [src/core/conversation/outbound-email.schema.ts:192](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-email.schema.ts#L192) |
| `scheduledAtRange.to?` | `number` | - | [src/core/conversation/outbound-email.schema.ts:192](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-email.schema.ts#L192) |
