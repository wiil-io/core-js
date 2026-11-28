[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [type-definitions](../README.md) / CallRequestStatus

# Enumeration: CallRequestStatus

Defined in: [src/core/type-definitions/conversation.type.definition.ts:27](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/conversation.type.definition.ts#L27)

Call request status for outbound call lifecycle tracking.

Tracks the progression of an outbound call request from creation
through execution and completion.

## Remarks

**Status Lifecycle:**
```
PENDING → SCHEDULED → IN_PROGRESS → COMPLETED
                   ↘ FAILED
       ↘ CANCELLED
```

## See

BusinessCallRequestSchema - Uses this for call tracking

## Enumeration Members

| Enumeration Member | Value | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="pending"></a> `PENDING` | `"pending"` | Call request created, awaiting processing or scheduled time | [src/core/type-definitions/conversation.type.definition.ts:29](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/conversation.type.definition.ts#L29) |
| <a id="scheduled"></a> `SCHEDULED` | `"scheduled"` | Call scheduled for future execution within calling hours | [src/core/type-definitions/conversation.type.definition.ts:31](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/conversation.type.definition.ts#L31) |
| <a id="in_progress"></a> `IN_PROGRESS` | `"in_progress"` | Call currently active with AI agent engaged | [src/core/type-definitions/conversation.type.definition.ts:33](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/conversation.type.definition.ts#L33) |
| <a id="completed"></a> `COMPLETED` | `"completed"` | Call successfully completed with conversation recorded | [src/core/type-definitions/conversation.type.definition.ts:35](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/conversation.type.definition.ts#L35) |
| <a id="failed"></a> `FAILED` | `"failed"` | Call failed due to technical error, no answer, or busy signal | [src/core/type-definitions/conversation.type.definition.ts:37](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/conversation.type.definition.ts#L37) |
| <a id="cancelled"></a> `CANCELLED` | `"cancelled"` | Call cancelled before execution by user or system | [src/core/type-definitions/conversation.type.definition.ts:39](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/conversation.type.definition.ts#L39) |
