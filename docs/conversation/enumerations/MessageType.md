[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.87**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / MessageType

# ~~Enumeration: MessageType~~

Defined in: [src/core/conversation/conversation-message.schema.ts:25](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-message.schema.ts#L25)

Message type enum for distinguishing message senders.

Identifies who sent a message in a conversation to enable proper message
routing, formatting, and context tracking.

## Deprecated

No longer supported; scheduled for removal in a future major version.

## Enumeration Members

| Enumeration Member | Value | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="user"></a> `USER` | `"user"` | Message sent by end user/customer | [src/core/conversation/conversation-message.schema.ts:27](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-message.schema.ts#L27) |
| <a id="agent"></a> `AGENT` | `"assistant"` | Message sent by AI agent | [src/core/conversation/conversation-message.schema.ts:29](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-message.schema.ts#L29) |
| <a id="human_agent"></a> `HUMAN_AGENT` | `"human_agent"` | Message sent by human agent (live support) | [src/core/conversation/conversation-message.schema.ts:31](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-message.schema.ts#L31) |
| <a id="system"></a> `SYSTEM` | `"system"` | System-generated message (events, notifications) | [src/core/conversation/conversation-message.schema.ts:33](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-message.schema.ts#L33) |
