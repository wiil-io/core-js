[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / SmsRequestFilters

# Interface: SmsRequestFilters

Defined in: [src/core/conversation/outbound-sms.schema.ts:105](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/conversation/outbound-sms.schema.ts#L105)

SMS request filter options.
 SmsRequestFilters

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="search"></a> `search?` | `string` | Text search across phone numbers and body | [src/core/conversation/outbound-sms.schema.ts:107](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/conversation/outbound-sms.schema.ts#L107) |
| <a id="phoneconfigurationid"></a> `phoneConfigurationId?` | `string` | Filter by phone configuration ID | [src/core/conversation/outbound-sms.schema.ts:109](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/conversation/outbound-sms.schema.ts#L109) |
| <a id="to"></a> `to?` | `string` | Filter by recipient phone number | [src/core/conversation/outbound-sms.schema.ts:111](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/conversation/outbound-sms.schema.ts#L111) |
| <a id="from"></a> `from?` | `string` | Filter by sender phone number | [src/core/conversation/outbound-sms.schema.ts:113](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/conversation/outbound-sms.schema.ts#L113) |
| <a id="templateid"></a> `templateId?` | `string` | Filter by template ID | [src/core/conversation/outbound-sms.schema.ts:115](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/conversation/outbound-sms.schema.ts#L115) |
| <a id="status"></a> `status?` | [`CallRequestStatus`](../../type-definitions/enumerations/CallRequestStatus.md) | Filter by request lifecycle status | [src/core/conversation/outbound-sms.schema.ts:117](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/conversation/outbound-sms.schema.ts#L117) |
| <a id="serviceconversationconfigid"></a> `serviceConversationConfigId?` | `string` | Filter by linked conversation ID | [src/core/conversation/outbound-sms.schema.ts:119](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/conversation/outbound-sms.schema.ts#L119) |
| <a id="scheduledatrange"></a> `scheduledAtRange?` | \{ `from?`: `number`; `to?`: `number`; \} | Filter by scheduled date range | [src/core/conversation/outbound-sms.schema.ts:121](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/conversation/outbound-sms.schema.ts#L121) |
| `scheduledAtRange.from?` | `number` | - | [src/core/conversation/outbound-sms.schema.ts:121](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/conversation/outbound-sms.schema.ts#L121) |
| `scheduledAtRange.to?` | `number` | - | [src/core/conversation/outbound-sms.schema.ts:121](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/conversation/outbound-sms.schema.ts#L121) |
