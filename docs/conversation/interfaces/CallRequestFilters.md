[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / CallRequestFilters

# Interface: CallRequestFilters

Defined in: [src/core/conversation/outbound-call.schema.ts:158](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-call.schema.ts#L158)

Call request filter options.
 CallRequestFilters

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="search"></a> `search?` | `string` | Text search across phone numbers | [src/core/conversation/outbound-call.schema.ts:160](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-call.schema.ts#L160) |
| <a id="phoneconfigurationid"></a> `phoneConfigurationId?` | `string` | Filter by phone configuration ID | [src/core/conversation/outbound-call.schema.ts:162](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-call.schema.ts#L162) |
| <a id="to"></a> `to?` | `string` | Filter by destination phone number | [src/core/conversation/outbound-call.schema.ts:164](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-call.schema.ts#L164) |
| <a id="from"></a> `from?` | `string` | Filter by caller ID phone number | [src/core/conversation/outbound-call.schema.ts:166](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-call.schema.ts#L166) |
| <a id="status"></a> `status?` | [`CallRequestStatus`](../../type-definitions/enumerations/CallRequestStatus.md) | Filter by call status | [src/core/conversation/outbound-call.schema.ts:168](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-call.schema.ts#L168) |
| <a id="scheduletype"></a> `scheduleType?` | [`ScheduleType`](../../type-definitions/enumerations/ScheduleType.md) | Filter by schedule type | [src/core/conversation/outbound-call.schema.ts:170](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-call.schema.ts#L170) |
| <a id="agentconfigurationid"></a> `agentConfigurationId?` | `string` | Filter by agent configuration ID | [src/core/conversation/outbound-call.schema.ts:172](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-call.schema.ts#L172) |
| <a id="instructionconfigurationid"></a> `instructionConfigurationId?` | `string` | Filter by instruction configuration ID | [src/core/conversation/outbound-call.schema.ts:174](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-call.schema.ts#L174) |
| <a id="serviceconversationconfigid"></a> `serviceConversationConfigId?` | `string` | Filter by linked conversation ID | [src/core/conversation/outbound-call.schema.ts:176](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-call.schema.ts#L176) |
| <a id="daterange"></a> `dateRange?` | \{ `start?`: `Date`; `end?`: `Date`; \} | Filter by date range (scheduledAt) | [src/core/conversation/outbound-call.schema.ts:178](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-call.schema.ts#L178) |
| `dateRange.start?` | `Date` | - | [src/core/conversation/outbound-call.schema.ts:179](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-call.schema.ts#L179) |
| `dateRange.end?` | `Date` | - | [src/core/conversation/outbound-call.schema.ts:180](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-call.schema.ts#L180) |
