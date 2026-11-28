[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [type-definitions](../README.md) / EmailStatus

# Enumeration: EmailStatus

Defined in: [src/core/type-definitions/conversation.type.definition.ts:78](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/conversation.type.definition.ts#L78)

Email delivery status for tracking email lifecycle.

Tracks the progression of an outbound email from queue through
delivery or failure, updated by provider webhooks.

## Remarks

**Status Lifecycle:**
```
PENDING → SCHEDULED → IN_PROGRESS → QUEUED → SENT → DELIVERED → OPENED → CLICKED
                                                 ↘ BOUNCED
                                                 ↘ COMPLAINED
                                         ↘ FAILED
        ↘ CANCELLED
```
RECEIVED marks an inbound email.

## See

EmailRequestSchema - Uses this for delivery tracking

## Enumeration Members

| Enumeration Member | Value | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="pending"></a> `PENDING` | `"pending"` | Email request created, awaiting processing | [src/core/type-definitions/conversation.type.definition.ts:80](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/conversation.type.definition.ts#L80) |
| <a id="scheduled"></a> `SCHEDULED` | `"scheduled"` | Email scheduled for a future send time | [src/core/type-definitions/conversation.type.definition.ts:82](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/conversation.type.definition.ts#L82) |
| <a id="in_progress"></a> `IN_PROGRESS` | `"in_progress"` | Email currently being processed for sending | [src/core/type-definitions/conversation.type.definition.ts:84](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/conversation.type.definition.ts#L84) |
| <a id="queued"></a> `QUEUED` | `"queued"` | Email queued with the mail provider | [src/core/type-definitions/conversation.type.definition.ts:86](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/conversation.type.definition.ts#L86) |
| <a id="sent"></a> `SENT` | `"sent"` | Email successfully submitted to mail provider | [src/core/type-definitions/conversation.type.definition.ts:88](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/conversation.type.definition.ts#L88) |
| <a id="received"></a> `RECEIVED` | `"received"` | Inbound email received | [src/core/type-definitions/conversation.type.definition.ts:90](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/conversation.type.definition.ts#L90) |
| <a id="delivered"></a> `DELIVERED` | `"delivered"` | Email confirmed delivered to recipient inbox | [src/core/type-definitions/conversation.type.definition.ts:92](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/conversation.type.definition.ts#L92) |
| <a id="opened"></a> `OPENED` | `"opened"` | Recipient opened the email | [src/core/type-definitions/conversation.type.definition.ts:94](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/conversation.type.definition.ts#L94) |
| <a id="clicked"></a> `CLICKED` | `"clicked"` | Recipient clicked a link in the email | [src/core/type-definitions/conversation.type.definition.ts:96](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/conversation.type.definition.ts#L96) |
| <a id="bounced"></a> `BOUNCED` | `"bounced"` | Email bounced (hard or soft bounce from recipient server) | [src/core/type-definitions/conversation.type.definition.ts:98](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/conversation.type.definition.ts#L98) |
| <a id="failed"></a> `FAILED` | `"failed"` | Email failed to send due to technical error | [src/core/type-definitions/conversation.type.definition.ts:100](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/conversation.type.definition.ts#L100) |
| <a id="complained"></a> `COMPLAINED` | `"complained"` | Recipient marked email as spam (complaint received) | [src/core/type-definitions/conversation.type.definition.ts:102](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/conversation.type.definition.ts#L102) |
| <a id="cancelled"></a> `CANCELLED` | `"cancelled"` | Email cancelled before sending | [src/core/type-definitions/conversation.type.definition.ts:104](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/conversation.type.definition.ts#L104) |
