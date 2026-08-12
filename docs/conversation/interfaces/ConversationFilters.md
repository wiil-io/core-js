[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.87**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / ConversationFilters

# ~~Interface: ConversationFilters~~

Defined in: [src/core/conversation/conversation-config.schema.ts:312](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-config.schema.ts#L312)

Conversation filter options.
 ConversationFilters

## Deprecated

No longer supported; scheduled for removal in a future major version.

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="search"></a> ~~`search?`~~ | `string` | Text search across conversation content | [src/core/conversation/conversation-config.schema.ts:314](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-config.schema.ts#L314) |
| <a id="conversationtype"></a> ~~`conversationType?`~~ | [`ServiceConversationType`](../../type-definitions/enumerations/ServiceConversationType.md)[] | Filter by conversation type(s) | [src/core/conversation/conversation-config.schema.ts:316](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-config.schema.ts#L316) |
| <a id="channelid"></a> ~~`channelId?`~~ | `string` | Filter by channel ID | [src/core/conversation/conversation-config.schema.ts:318](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-config.schema.ts#L318) |
| <a id="locationid"></a> ~~`locationId?`~~ | `string` | Filter by location ID | [src/core/conversation/conversation-config.schema.ts:320](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-config.schema.ts#L320) |
| <a id="customerid"></a> ~~`customerId?`~~ | `string` | Filter by customer ID | [src/core/conversation/conversation-config.schema.ts:322](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-config.schema.ts#L322) |
| <a id="hasmessages"></a> ~~`hasMessages?`~~ | `boolean` | Filter by presence of messages | [src/core/conversation/conversation-config.schema.ts:324](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-config.schema.ts#L324) |
| <a id="daterange"></a> ~~`dateRange?`~~ | \{ `start?`: `Date`; `end?`: `Date`; \} | Filter by date range | [src/core/conversation/conversation-config.schema.ts:326](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-config.schema.ts#L326) |
| `dateRange.start?` | `Date` | - | [src/core/conversation/conversation-config.schema.ts:327](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-config.schema.ts#L327) |
| `dateRange.end?` | `Date` | - | [src/core/conversation/conversation-config.schema.ts:328](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-config.schema.ts#L328) |
