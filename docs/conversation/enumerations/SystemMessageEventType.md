[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.87**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / SystemMessageEventType

# ~~Enumeration: SystemMessageEventType~~

Defined in: [src/core/conversation/conversation-message.schema.ts:44](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-message.schema.ts#L44)

System message event type enum.

Identifies the type of system event that triggered a system message,
used for handover tracking, agent status, and conversation transfers.

## Deprecated

No longer supported; scheduled for removal in a future major version.

## Enumeration Members

| Enumeration Member | Value | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="handover_requested"></a> `HANDOVER_REQUESTED` | `"handover_requested"` | User or AI requested handover to human agent | [src/core/conversation/conversation-message.schema.ts:46](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-message.schema.ts#L46) |
| <a id="handover_accepted"></a> `HANDOVER_ACCEPTED` | `"handover_accepted"` | Human agent accepted the handover request | [src/core/conversation/conversation-message.schema.ts:48](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-message.schema.ts#L48) |
| <a id="handover_completed"></a> `HANDOVER_COMPLETED` | `"handover_completed"` | Handover to human agent completed successfully | [src/core/conversation/conversation-message.schema.ts:50](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-message.schema.ts#L50) |
| <a id="handover_failed"></a> `HANDOVER_FAILED` | `"handover_failed"` | Handover attempt failed | [src/core/conversation/conversation-message.schema.ts:52](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-message.schema.ts#L52) |
| <a id="agent_joined"></a> `AGENT_JOINED` | `"agent_joined"` | Human agent joined the conversation | [src/core/conversation/conversation-message.schema.ts:54](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-message.schema.ts#L54) |
| <a id="agent_left"></a> `AGENT_LEFT` | `"agent_left"` | Human agent left the conversation | [src/core/conversation/conversation-message.schema.ts:56](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-message.schema.ts#L56) |
| <a id="conversation_transferred"></a> `CONVERSATION_TRANSFERRED` | `"conversation_transferred"` | Conversation transferred to another agent or queue | [src/core/conversation/conversation-message.schema.ts:58](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-message.schema.ts#L58) |
